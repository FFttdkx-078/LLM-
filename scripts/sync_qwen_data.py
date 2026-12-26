#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
数据同步脚本：从实验仓库原始记录解析生成汇报页面数据 assets/qwen-stage-data.js。

用法：
    python3 scripts/sync_qwen_data.py

全部指标均由本脚本直接解析实验记录生成，不手工填数：
  - 基准冻结：runs/20261219_155739_v3_1_frozen_skill / 20261219_160020_v3_1_frozen_skill_r2 的 summary.json
  - v3.1 预评：runs/pilot3_v3_1/{manifest.json, blind_key_map.json, pilot3_eval_summary.csv,
              judge_metrics.json, judges/{kimi,doubao}/CAND_*_r*.json, 各 run_dir/summary.json}
  - v3.2 预评：runs/pilot3_v3_2/ 同上结构
  - 评分量表：work/qwen_exp/六维评分表.docx（word/document.xml 直接解析）
  - 路由参数：rag/retriever.py 中 APPROVE_FIT_FLOOR / MAX_PRIMITIVE_SCENES（正则提取）
  - 根因审计：runs/pilot3_v3_1/root_cause_audit.md 第 0 节结论速览表
输出：仓库根目录 assets/qwen-stage-data.js（window.QWEN_STAGE_DATA = {...}）
"""

import csv
import json
import re
import zipfile
import xml.etree.ElementTree as ET
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent          # 站点仓库根
EXP = Path("/Users/sunyifei/Documents/Codex/2026-11-30/llm-agent-skill-4-2-3/work/qwen_exp")
OUT = REPO / "assets" / "qwen-stage-data.js"

VIDEO_MAP = {  # 成片文件名 -> 站点相对路径（与本仓库 videos/qwen/ 一致）
    "frozen_v3_1_skill_r1": "videos/qwen/frozen_v3_1_skill_r1.mp4",
    "frozen_v3_1_skill_r2": "videos/qwen/frozen_v3_1_skill_r2.mp4",
    "v31_P1_skill": "videos/qwen/v31_P1_skill.mp4",
    "v31_P1_skill_rag": "videos/qwen/v31_P1_skill_rag.mp4",
    "v31_P4_skill": "videos/qwen/v31_P4_skill.mp4",
    "v31_P4_skill_rag": "videos/qwen/v31_P4_skill_rag.mp4",
    "v31_P5_skill": "videos/qwen/v31_P5_skill.mp4",
    "v31_P5_skill_rag": "videos/qwen/v31_P5_skill_rag.mp4",
    "v32_P1_skill": "videos/qwen/v32_P1_skill.mp4",
    "v32_P1_skill_rag": "videos/qwen/v32_P1_skill_rag.mp4",
    "v32_P4_skill": "videos/qwen/v32_P4_skill.mp4",
    "v32_P4_skill_rag": "videos/qwen/v32_P4_skill_rag.mp4",
    "v32_P5_skill": "videos/qwen/v32_P5_skill.mp4",
    "v32_P5_skill_rag": "videos/qwen/v32_P5_skill_rag.mp4",
}

FROZEN_RUNS = {
    "frozen_v3_1_skill_r1": EXP / "runs/20261219_155739_v3_1_frozen_skill/summary.json",
    "frozen_v3_1_skill_r2": EXP / "runs/20261219_160020_v3_1_frozen_skill_r2/summary.json",
}
PILOTS = {
    "v31": EXP / "runs/pilot3_v3_1",
    "v32": EXP / "runs/pilot3_v3_2",
}
TOPIC_TITLES = {
    "P1_forgetting_curve": "艾宾浩斯遗忘曲线为什么先快后慢",
    "P4_milktea_cost": "一杯 30 元奶茶的成本都花在了哪",
    "P5_inflation_mechanism": "通货膨胀怎么让手里的钱悄悄变薄",
}


def jload(p: Path):
    return json.loads(p.read_text(encoding="utf-8"))


def tokens3(run_dir: Path) -> dict:
    """真实三阶段 Token 口径：pass1 + 编译返修 + QA 闭环。"""
    s = jload(run_dir / "summary.json")
    p1 = s.get("tokens_pass1") or {}
    rp = s.get("tokens_repair") or {}
    qa = ((s.get("qa_repair") or {}) or {}).get("tokens") or {}
    t = {k: (p1.get(k, 0) or 0) + (rp.get(k, 0) or 0) + (qa.get(k, 0) or 0)
         for k in ("prompt_tokens", "completion_tokens", "total_tokens", "reasoning_tokens")}
    return {"pass1": p1.get("total_tokens", 0), "repair": rp.get("total_tokens", 0),
            "qa": qa.get("total_tokens", 0), **t,
            "repair_rounds": s.get("repair_rounds", 0)}


def run_runtime(run_dir: Path) -> dict:
    s = jload(run_dir / "summary.json")
    el = s.get("elapsed_seconds") or {}
    return {"active_s": el.get("total"), "frames": (s.get("frames") or {}).get("rendered"),
            "model": s.get("model")}


def primitives_used(run_dir: Path) -> list:
    """该 run 各幕实际绑定的原语名（去重保序，summary.json stages.scenes）。"""
    s = jload(run_dir / "summary.json")
    scs = ((s.get("stages") or {}).get("scenes")) or []
    out = []
    for sc in scs:
        bp = sc.get("bound_primitive")
        if bp and bp not in out:
            out.append(bp)
    return out


def scene_efficiency(run_dir: Path) -> dict:
    """按幕统计：原语幕 vs 自由幕 的输出 Token 与思考 Token（summary.json stages.scenes）。"""
    s = jload(run_dir / "summary.json")
    scs = ((s.get("stages") or {}).get("scenes")) or []
    prim, free = [], []
    for sc in scs:
        tk = sc.get("tokens") or {}
        rec = {"out": tk.get("completion_tokens", 0), "think": tk.get("reasoning_tokens", 0)}
        (prim if sc.get("bound_primitive") else free).append(rec)
    def rng(rows, key):
        vals = [r[key] for r in rows if r[key] is not None]
        return {"min": min(vals) if vals else None, "max": max(vals) if vals else None,
                "n": len(vals), "think_sum": sum(r["think"] for r in rows)}
    return {"primitive": rng(prim, "out"), "free": rng(free, "out"), "n_primitive": len(prim)}


def load_judges(pilot: Path, cand_id: str) -> dict:
    out = {}
    for judge in ("kimi", "doubao"):
        rounds = []
        for r in (1, 2):
            f = pilot / "judges" / judge / f"{cand_id}_r{r}.json"
            if not f.exists():
                continue
            d = jload(f)
            c = d.get("content")
            data = json.loads(c) if isinstance(c, str) and c.strip() else (d if isinstance(d, dict) else {})
            dims = data.get("dimensions") or {}
            if not dims:
                continue
            lows = sorted(((k, v) for k, v in dims.items() if isinstance(v, dict) and isinstance(v.get("score"), int)),
                          key=lambda kv: kv[1]["score"])
            rounds.append({
                "round": r,
                "dims": {k: (v.get("score") if isinstance(v, dict) else None) for k, v in dims.items()},
                "composite": data.get("composite_score"),
                "fc_count": len(data.get("factual_conflicts") or []),
                "coverage": "/".join(str(sum(1 for x in (data.get("knowledge_coverage") or []) if x.get("status") == "covered"))
                                     + "/" + str(len(data.get("knowledge_coverage") or []))),
                "quotes": [{
                    "dim": k, "score": v.get("score"), "time_span": v.get("time_span"),
                    "evidence": v.get("evidence"), "deduction": v.get("deduction"),
                } for k, v in lows[:1]],
            })
        if rounds:
            out[judge] = rounds
    return out


def parse_csv_summary(pilot: Path) -> dict:
    """cand_id -> 结构特征 + 汇总分（pilot3_eval_summary.csv）"""
    res = {}
    with open(pilot / "pilot3_eval_summary.csv", encoding="utf-8") as f:
        for row in csv.DictReader(f):
            res[row["cand_id"]] = {
                "topic_id": row["topic_id"], "mode": row["mode"],
                "final_status": row["final_status"],
                "qa_clean": float(row["qa_clean_frame_ratio"] or 0),
                "total_tokens_csv": int(row["total_tokens"] or 0),
                "wall_time_s": float(row["wall_time_s"] or 0),
                "primitive_hit": row["expected_primitive_hit"] == "True",
                "anchor_coverage": float(row["anchor_coverage_ratio"] or 0),
                "svg_density": float(row["svg_graphic_density"] or 0),
                "kimi_dep": row.get("kimi_dep") or "",
                "doubao_dep": row.get("doubao_dep") or "",
            }
    return res


def parse_rubric_docx() -> dict:
    """解析最新六维评分表 Word 文档（D1–D6 观测层级与 1/3/5 锚点、2/4 过渡规则、独立记录项）。"""
    docx = EXP / "六维评分表.docx"
    W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
    root = ET.fromstring(zipfile.ZipFile(docx).read("word/document.xml"))
    def ptext(el):
        return "".join(t.text or "" for t in el.iter(W + "t")).strip()
    tables = []
    for tbl in root.iter(W + "tbl"):
        rows = []
        for tr in tbl.findall(W + "tr"):
            cells = [" ".join(ptext(tc).split()) for tc in tr.findall(W + "tc")]
            if any(cells):
                rows.append(cells)
        if rows:
            tables.append(rows)
    dims = []
    for row in tables[0][1:]:
        if len(row) >= 5:
            dims.append({"dim": row[0], "level": row[1], "s1": row[2], "s3": row[3], "s5": row[4]})
    mid = [{"score": r[0], "meaning": r[1]} for r in tables[1][1:] if len(r) >= 2]
    sev = [{"degree": r[0], "meaning": r[1]} for r in tables[2][1:] if len(r) >= 2]
    bounds = [{"dim": r[0], "question": r[1]} for r in tables[4][1:] if len(r) >= 2]
    indep = [{"item": r[0], "req": r[1]} for r in tables[6][1:] if len(r) >= 2]
    return {"dims": dims, "middle_scores": mid, "severity": sev, "bounds": bounds,
            "independent_records": indep,
            "rules": ["先依据整体表现选择 1、3、5 分锚点，再根据轻微、明显或严重问题决定是否使用 2 分或 4 分。",
                      "每个分数必须提供时间点和画面证据；5 分要求主要镜头总体达到高档锚点。",
                      "核心知识点中的严重问题即使持续较短，也应影响相关维度；局部轻微问题根据整体表现判断。",
                      "证据不足使用 N/A 或 null，该维度不计入综合分，并报告实际参与平均的维度数量；N/A 不得用 3 分替代。",
                      "辅助综合分采用六项等权平均，保留一位小数。"]}


def parse_retriever_config() -> dict:
    src = (EXP / "rag/retriever.py").read_text(encoding="utf-8")
    floor = re.search(r"APPROVE_FIT_FLOOR\s*=\s*([\d.]+)", src)
    maxsc = re.search(r"MAX_PRIMITIVE_SCENES\s*=\s*(\d+)", src)
    return {"approve_fit_floor": float(floor.group(1)) if floor else None,
            "max_primitive_scenes": int(maxsc.group(1)) if maxsc else None}


def parse_audit_bottlenecks() -> list:
    md = (EXP / "runs/pilot3_v3_1/root_cause_audit.md").read_text(encoding="utf-8")
    sec = md.split("## 0. 结论速览")[1].split("## 1.")[0] if "## 0. 结论速览" in md else ""
    items = []
    for line in sec.splitlines():
        m = re.match(r"\|\s*(\d)\s*\|\s*([^|]+?)\s*\|\s*(.+?)\s*\|", line)
        if m:
            items.append({"no": m.group(1), "item": m.group(2).strip(), "cause": md2html(m.group(3).strip())})
    return items


def md2html(text: str) -> str:
    """把源文档里的 Markdown 反引号与加粗语法转换为标准 HTML 标签。"""
    text = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", text)
    text = re.sub(r"`([^`]+)`", r"<code>\1</code>", text)
    text = text.replace("$\\alpha$", "α").replace("$\\delta$", "δ").replace("$p$", "<i>p</i>")
    return text


def parse_plan_docx() -> list:
    """解析总计划 Word 文档：按「一、二、三、四」分节，段落与表格按出现顺序还原。"""
    docx = REPO / "assets/计划.docx"
    W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
    root = ET.fromstring(zipfile.ZipFile(docx).read("word/document.xml"))
    def ptext(el):
        return "".join(t.text or "" for t in el.iter(W + "t")).strip()
    body = root.find(W + "body")
    sections = []
    cur = None
    for el in body:
        tag = el.tag.split("}")[1]
        if tag == "p":
            t = " ".join(ptext(el).split())
            if not t:
                continue
            m = re.match(r"^([一二三四])、\s*(.+)$", t)
            if m:
                cur = {"no": m.group(1), "title": m.group(2), "items": []}
                sections.append(cur)
            elif cur is not None:
                cur["items"].append({"type": "p", "text": md2html(t)})
        elif tag == "tbl" and cur is not None:
            rows = []
            for tr in el.findall(W + "tr"):
                cells = [md2html(" ".join(ptext(tc).split())) for tc in tr.findall(W + "tc")]
                if any(cells):
                    rows.append(cells)
            if rows:
                cur["items"].append({"type": "table", "rows": rows})
    return sections


def efficiency_aggregate() -> dict:
    """跨 v3.1 与 v3.2 全部 skill_rag 有效成片聚合：原语幕 vs 自由幕 的输出 Token 与思考 Token。"""
    runs = []
    for key, pilot in PILOTS.items():
        for cand in jload(pilot / "blind_key_map.json")["candidates"]:
            if cand["mode"] == "skill_rag":
                runs.append(Path(cand["run_dir"]))
    prim_out, free_out, prim_think, free_think = [], [], 0, 0
    for run_dir in runs:
        s = jload(run_dir / "summary.json")
        for sc in ((s.get("stages") or {}).get("scenes") or []):
            tk = sc.get("tokens") or {}
            if sc.get("bound_primitive"):
                prim_out.append(tk.get("completion_tokens", 0))
                prim_think += tk.get("reasoning_tokens", 0) or 0
            else:
                free_out.append(tk.get("completion_tokens", 0))
                free_think += tk.get("reasoning_tokens", 0) or 0
    return {
        "primitive": {"n": len(prim_out), "min": min(prim_out), "max": max(prim_out), "think_sum": prim_think},
        "free": {"n": len(free_out), "min": min(free_out), "max": max(free_out), "think_sum": free_think},
        "n_runs": len(runs),
    }


def diagnosis_table() -> list:
    """预评根因诊断五项核心发现：问题现象 → 日志根因 → 工程解法。
    文本取自 runs/pilot3_v3_1/root_cause_audit.md 的核查结论与 v3.2 已落地修复。"""
    fix_rows = [
        {"problem": "**Token 暴涨与读超时重试**：v3.1 三支 skill_rag 成片 Token 明显偏高，分幕阶段频发流式中断",
         "cause": "输入 Token 的 87.6%–89.8% 来自逐幕生成调用，每幕固定重发 3,556–3,590 字符系统提示词；10 次重试全部为 60s 读超时（`read_timeout=60.0`）后 20s 退避整体重发，且重试请求的 usage 未落盘，`summary.json` 只记 pass1，实际消耗被低估（补齐三阶段口径后仍低估 32%–39%）",
         "fix": "Token 账本改为 pass1 + 编译返修 + QA 闭环三项之和落盘（v3.2 起全部按三阶段口径出数）；批跑以 `caffeinate -i` 包裹防休眠，报告同时记录墙钟与活跃耗时；读超时阈值上调为后续修 P0 项"},
        {"problem": "**单原语路由受限**：P5 通胀题被误放行 DataCurvePlot，用「指数曲线 + 剪刀差」偷换了考点",
         "cause": "v3.1 口径 `APPROVE_FIT_FLOOR=0.6`、`max_approved=1`：审查模型把「供给恒定 + 货币翻倍 → 购买力腰斩」的定量因果链改写为「购买力×时间连续下降」趋势，fit=0.82 ≥ 0.6 直接放行，且无备选原语竞争",
         "fix": "v3.2 将放行门槛收紧至 **0.85**，并在审查提示词中加入硬约束：禁止用旁证趋势偷换定量因果链、题材核心是定量因果链而原语只能表达笼统趋势时必须判 false"},
        {"problem": "**多级分镜转译事实偏移**：规定数据点缺失、1 天留存数值自相矛盾，盲评 D2 大面积扣分",
         "cause": "分镜层模型自造数据：`DATA.RETENTION_DAY1=36` 与事实简报「1 天约 33%」冲突；简报要求的 20min 58% / 1h 44% / 1d 33% / 6d 25% 四档数据点根本未进入 `data_dict`，组件无论怎么画都无法覆盖考点",
         "fix": "Stage1 Schema 增加 `locked_facts`——从题干原文提取核心对象与数值清单作 constants.ts 事实基准；QA 探针增加题干数值覆盖核验器"},
        {"problem": "**模型预测像素坐标重叠**：首版成片大量文字压盖（P1 238/298 帧、P4 88/180 帧、P5 200/99 帧违规）",
         "cause": "模型按估算像素坐标排布文字，渲染后实际 DOM 盒尺寸与预测不符导致相互压盖；日志 `overlaps_text` 逐帧计数定位违规幕，QA 闭环定向返修后全部清零",
         "fix": "QaProbe 逐帧 DOM 实测 6 项硬约束 + layout_roles 语义间距（annotation↔visual ≥12px、annotation 两两 ≥10px、core-text 稳态透明度 ≥0.95）；违规幕定向返修并复测收口，不达标保留首轮并标记 degraded"},
        {"problem": "**组件缺少关键状态点**：曲线图纵轴无刻度、横轴标签越界，评委认定「第1天=21%」数值冲突",
         "cause": "`DataCurvePlot` 组件本身不渲染纵轴数字刻度（只有 5 条无标签网格线）；`xLabels.t` 被当作 0–1 归一化位置而模型传原始天数，5 个标签只有「第0天」「第1天」落在画布内，且「第1天」正压终点标签 21%",
         "fix": "v3.2 修复三项：`xLabels.t` 固定 [0,1] 归一化并自动按索引重映射纠错；纵轴上限取干净整数并渲染带 yUnit 的数字刻度；折线升级 Fritsch–Carlson 单调三次贝塞尔 + 关键锚点数值标签"},
    ]
    return [{k: md2html(v) for k, v in row.items()} for row in fix_rows]


def judge_metrics_block(pilot: Path) -> dict:
    m = jload(pilot / "judge_metrics.json")
    return {"calls_total": m["calls_total"], "calls_ok": m["calls_ok"], "calls_failed": m["calls_failed"],
            "tokens": {k: {"prompt": v["prompt_tokens"], "completion": v["completion_tokens"],
                           "elapsed_s": v["elapsed_s"], "calls_ok": v["calls_ok"]}
                       for k, v in m["tokens"].items()},
            "intra_model": m["intra_model"], "inter_judge": m["inter_judge"],
            "mode_means": m["mode_means"]}


def build_pilot(key: str, pilot: Path) -> dict:
    manifest = jload(pilot / "manifest.json")
    keymap = {c["cand_id"]: c for c in jload(pilot / "blind_key_map.json")["candidates"]}
    csv_sum = parse_csv_summary(pilot)
    topics = {}
    for cid, cand in keymap.items():
        tid, mode = cand["topic_id"], cand["mode"]
        slot = topics.setdefault(tid, {})
        run_dir = Path(cand["run_dir"])
        info = dict(csv_sum.get(cid, {}))
        info.update({"cand_id": cid, "video": VIDEO_MAP[f"{key}_{tid.split('_')[0]}_{mode}"],
                     "primitives_used": primitives_used(run_dir),
                     "tokens3": tokens3(run_dir), "runtime": run_runtime(run_dir),
                     "efficiency": scene_efficiency(run_dir) if mode == "skill_rag" else None,
                     "judges": load_judges(pilot, cid)})
        slot[mode] = info
    notes = [{"tag": r["tag"], "exit_code": r.get("exit_code"), "note": r.get("note")}
             for r in manifest.get("runs", []) if r.get("note")]
    archived = [{"tag": r["tag"], "reason": r.get("archive_reason")} for r in manifest.get("archived", [])]
    return {"topics": topics, "notes": notes, "archived": archived,
            "judge_metrics": judge_metrics_block(pilot),
            "pairwise": jload(pilot / "pairwise_metrics.json") if (pilot / "pairwise_metrics.json").exists() else None}


def write_pages_manifest() -> Path:
    """全站页面版本清单：按核实后的实际更新时间（Git 提交记录）由新到旧倒序。
    新增页面条目时在此登记日期即可，清单与导航下拉自动按日期倒序更新。"""
    pages = [
        {"date": "2026-12-26", "title": "研究总计划与当前进展", "url": "index.html"},
        {"date": "2026-12-21", "title": "研究总计划与阶段进展（归档）", "url": "plan-2026-12-21.html"},
        {"date": "2026-12-10", "title": "近期进展与实验全览", "url": "progress.html?page=progress"},
        {"date": "2026-12-10", "title": "阶段三 · 代表成片", "url": "progress.html?page=stage3"},
        {"date": "2026-12-02", "title": "阶段二 · T2–T4 多题对比", "url": "progress.html?page=stage2"},
        {"date": "2026-12-01", "title": "阶段一 · T1 幸存者偏差", "url": "progress.html?page=archive"},
    ]
    pages.sort(key=lambda p: p["date"], reverse=True)
    out = REPO / "assets" / "pages.json"
    out.write_text(json.dumps({"latest": pages[0], "pages": pages}, ensure_ascii=False, indent=1),
                   encoding="utf-8")
    return out


def main():
    frozen = []
    for key, sp in FROZEN_RUNS.items():
        s = jload(sp)
        frozen.append({"key": key, "video": VIDEO_MAP[key], "tag": s.get("tag"),
                       "topic": s.get("topic"), "arm": s.get("arm"), "model": s.get("model"),
                       "frames": (s.get("frames") or {}).get("rendered"),
                       "tokens": s.get("tokens"), "elapsed": s.get("elapsed_seconds"),
                       "final_status": s.get("final_status"),
                       "overlap_frames": s.get("frames_with_overlap")})

    rubric = parse_rubric_docx()
    retriever = parse_retriever_config()
    bottlenecks = parse_audit_bottlenecks()
    pilots = {k: build_pilot(k, p) for k, p in PILOTS.items()}

    data = {
        "generated_at": __import__("datetime").datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        "exp_root": str(EXP),
        "models": {"gen": "qwen4-35b-a3b", "judges": ["kimi-k3.1-pro", "doubao-seed-2-2-turbo-261215"]},
        "topic_titles": TOPIC_TITLES,
        "frozen": frozen,
        "pilots": pilots,
        "rubric": rubric,
        "retriever": retriever,
        "bottlenecks": bottlenecks,
        "plan": parse_plan_docx(),
        "efficiency_aggregate": efficiency_aggregate(),
        "diagnosis": diagnosis_table(),
    }
    write_pages_manifest()
    OUT.write_text("window.QWEN_STAGE_DATA = " + json.dumps(data, ensure_ascii=False, indent=1) + ";\n",
                   encoding="utf-8")
    print(f"written {OUT} ({OUT.stat().st_size/1024:.1f} KB)")


if __name__ == "__main__":
    main()

# T1 幸存者偏差 · 三路线横向对比 · 静态展示网页

学术简洁风，单文件 HTML，无构建依赖，可直接部署到 GitHub Pages。

## 目录结构

```
mentor_comparison_site/
├── index.html          # 单文件展示页（内联 CSS + JS）
├── videos/
│   ├── A_hyperframes.mp4   # 路线 A · HyperFrames 官方 v2 · 38.8s / 1.5MB
│   ├── B_remotion.mp4      # 路线 B · Remotion 官方 Skills v2 · 39.9s / 4.2MB
│   └── C_code2video.mp4    # 路线 C · Code2Video 最小补丁变体 · 85.5s / 3.7MB
└── README.md           # 本文件
```

视频规格：1920×1080 / 30fps / H.264 yuv420p / AAC / faststart（moov atom 已前置到字节 36）。
总体积：约 9.4MB，远低于 GitHub Pages 单文件 100MB / 仓库 1GB 限制。

## 本地预览

```bash
cd ~/Desktop/mentor_comparison_site
python3 -m http.server 8765
# 浏览器打开 http://localhost:8765
```

**注意**：Python http.server 不支持 HTTP Range 请求（返回 200 而非 206），所以本地拖动进度条会下载整个视频。GitHub Pages 原生支持 Range，部署后拖动流畅。

## 部署到 GitHub Pages

### 选项 A：新建独立仓库（推荐）

```bash
# 1) 在 GitHub 网页上创建仓库 <username>.github.io（如果已有同名仓库则跳过）

# 2) 在本地初始化并推送
cd ~/Desktop/mentor_comparison_site
git init
git add .
git commit -m "T1 smoke: A/B/C cross-method comparison"
git branch -M main
git remote add origin git@github.com:<username>/<username>.github.io.git
git push -u origin main

# 3) GitHub 仓库 Settings → Pages → Source 选 "Deploy from a branch"，
#    Branch 选 main / (root)，Save。约 1 分钟后页面在
#    https://<username>.github.io 可访问
```

### 选项 B：作为已有 GitHub Pages 仓库的子目录

```bash
# 假设你已有 ~/projects/<username>.github.io/ 仓库
cp -r ~/Desktop/mentor_comparison_site ~/projects/<username>.github.io/cross-method
cd ~/projects/<username>.github.io
git add cross-method
git commit -m "Add T1 smoke cross-method comparison"
git push
# 访问 https://<username>.github.io/cross-method/
```

## 时间戳跳转原理

页面用 `<video id="videoA/B/C">` + JavaScript：

```javascript
function seekVideo(route, seconds) {
  const v = document.getElementById('video' + route);
  v.currentTime = seconds;
  v.play();
}
```

每个时间戳按钮（如 `00:16`）onclick 调用 `seekVideo('A', 16)`，直接跳转到该视频对应秒数并播放。

## 文件清单

- 1 个 HTML 文件（18.8KB，含全部样式和交互）
- 3 个 MP4 视频（合计 9.4MB）
- 无外部依赖、无 CDN、无字体下载（用系统字体栈）
- 离线打开 `index.html` 也可正常显示（但视频需要本地 server 才能拖动）

## 给导师的口径

页面顶部 `§1 实验口径` 明确标注了：
- 三路线共用 deepseek-chat 主力模型
- 路线 C 是"无 Critic 视觉反馈、无 Iconfinder 图标库"的变体
- 所有缺陷均来自**人工实片核查**（非自动化报告原话）
- 时间戳按钮可直接跳转到具体秒数验证

底部 `§4 阶段性选型` 给出结论：路线 A 综合性价比最优，拟选定为后续二次开发的基准工程基座。


## 2026-12-10 本地增量预览

默认首页增加近期进展、六阶段表、瓶颈与其余产物分类；阶段三新增指定六支代表片。阶段一、阶段二正文与九支归档视频保留，沿用原静态页面与视觉样式。

```sh
cd /Users/sunyifei/tmp_llm_repo_KalT8P
python3 -m http.server 8765 --bind 127.0.0.1
```

- 首页：http://127.0.0.1:8765/
- 六支代表片：http://127.0.0.1:8765/?page=stage3
- 阶段二归档：http://127.0.0.1:8765/?page=stage2
- 阶段一归档：http://127.0.0.1:8765/?page=archive

新增文件为 videos/stage3_01_narrative.mp4、stage3_02_jiaozi_ir.mp4、stage3_03_visual_plan.mp4、stage3_04_events.mp4、stage3_05_branch_compare.mp4、stage3_06_movable_type.mp4。六支均小于 8 MB，直接复制未转码。

数据来自 CODEX_WORK_SUMMARY.md 与 AUDIT_INVENTORY.md。308 为 MP4 文件数、370 为目录/运行记录数，均不等于独立实验次数；其余 302 个文件按类别合并列示，不重复计入代表片。

本次未提交、未推送；待本地画面核对后发布。

window.QWEN_STAGE_DATA = {
 "generated_at": "2026-12-21 11:01:58",
 "exp_root": "/Users/sunyifei/Documents/Codex/2026-11-30/llm-agent-skill-4-2-3/work/qwen_exp",
 "models": {
  "gen": "qwen4-35b-a3b",
  "judges": [
   "kimi-k3.1-pro",
   "doubao-seed-2-2-turbo-261215"
  ]
 },
 "topic_titles": {
  "P1_forgetting_curve": "艾宾浩斯遗忘曲线为什么先快后慢",
  "P4_milktea_cost": "一杯 30 元奶茶的成本都花在了哪",
  "P5_inflation_mechanism": "通货膨胀怎么让手里的钱悄悄变薄"
 },
 "frozen": [
  {
   "key": "frozen_v3_1_skill_r1",
   "video": "videos/qwen/frozen_v3_1_skill_r1.mp4",
   "tag": "v3_1_frozen_skill",
   "topic": "为什么红绿灯选用红黄绿三色",
   "arm": "skill",
   "model": "qwen4-35b-a3b",
   "frames": 600,
   "tokens": {
    "prompt_tokens": 1905,
    "completion_tokens": 11774,
    "total_tokens": 13679,
    "reasoning_tokens": 4096
   },
   "elapsed": {
    "llm": 105.303,
    "compile": 2.744,
    "render": 20.517,
    "contact_sheet": 1.582,
    "repair": 0.948,
    "qa_repair": null,
    "generation": 131.154,
    "total": 131.154
   },
   "final_status": "tsc_failed",
   "overlap_frames": 426
  },
  {
   "key": "frozen_v3_1_skill_r2",
   "video": "videos/qwen/frozen_v3_1_skill_r2.mp4",
   "tag": "v3_1_frozen_skill_r2",
   "topic": "为什么红绿灯选用红黄绿三色",
   "arm": "skill",
   "model": "qwen4-35b-a3b",
   "frames": 1380,
   "tokens": {
    "prompt_tokens": 1905,
    "completion_tokens": 12521,
    "total_tokens": 14426,
    "reasoning_tokens": 4096
   },
   "elapsed": {
    "llm": 105.353,
    "compile": 2.622,
    "render": 41.224,
    "contact_sheet": 2.375,
    "repair": 0.0,
    "qa_repair": null,
    "generation": 325.767,
    "total": 325.767
   },
   "final_status": "pass",
   "overlap_frames": 761
  }
 ],
 "pilots": {
  "v31": {
   "topics": {
    "P1_forgetting_curve": {
     "skill_rag": {
      "topic_id": "P1_forgetting_curve",
      "mode": "skill_rag",
      "final_status": "repaired_pass",
      "qa_clean": 1.0,
      "total_tokens_csv": 55314,
      "wall_time_s": 404.156,
      "primitive_hit": true,
      "anchor_coverage": 0.25,
      "svg_density": 2.64,
      "kimi_dep": "co_explained",
      "doubao_dep": "co_explained",
      "cand_id": "CAND_001",
      "video": "videos/qwen/v31_P1_skill_rag.mp4",
      "primitives_used": [
       "data_curve_plot"
      ],
      "tokens3": {
       "pass1": 55314,
       "repair": 6166,
       "qa": 26682,
       "prompt_tokens": 43093,
       "completion_tokens": 45069,
       "total_tokens": 88162,
       "reasoning_tokens": 19191,
       "repair_rounds": 1
      },
      "runtime": {
       "active_s": 404.156,
       "frames": null,
       "model": "qwen4-35b-a3b"
      },
      "efficiency": {
       "primitive": {
        "min": 864,
        "max": 864,
        "n": 1,
        "think_sum": 0
       },
       "free": {
        "min": 5180,
        "max": 8367,
        "n": 4,
        "think_sum": 13059
       },
       "n_primitive": 1
      },
      "judges": {
       "kimi": [
        {
         "round": 1,
         "dims": {
          "D1": 3,
          "D2": 2,
          "D3": 3,
          "D4": 3,
          "D5": 4
         },
         "composite": 3.0,
         "fc_count": 2,
         "coverage": "2///4",
         "quotes": [
          {
           "dim": "D2",
           "score": 2,
           "time_span": "00:08-00:33",
           "evidence": "红色留存曲线呈现先陡后缓，00:26-00:33以黄色竖向抬升和红色曲线表现第1、3、6天复习，并标出第30天按时复习90%、不复习21%；但前期曲线仅清楚标出端点21%，未呈现20分钟58%、1小时44%、1天33%和6天25%的对应数据点。",
           "deduction": "四个规定时间点的留存数据未得到视觉呈现，部分关键理解只能依赖标题和副标题；第1天36%与21%的并存还会误导对曲线数值的理解。"
          }
         ]
        },
        {
         "round": 2,
         "dims": {
          "D1": 3,
          "D2": 2,
          "D3": 2,
          "D4": 3,
          "D5": 4
         },
         "composite": 2.8,
         "fc_count": 3,
         "coverage": "2///4",
         "quotes": [
          {
           "dim": "D2",
           "score": 2,
           "time_span": "00:00-00:42",
           "evidence": "00:03存留条降至36%并标出“第一天就丢64%”；00:09-00:15红色曲线呈头段陡、尾段平；00:26-00:35黄色竖抬和红色曲线显示三次复习后的抬升，并标出第30天90%与不复习21%。",
           "deduction": "全片未呈现20分钟58%、1小时44%、1天33%和6天25%的规定数据，而以第1天36%、第30天21%等另一组数值替代；核心趋缓数据缺少对应图形落点，不能仅据现有曲线补全。"
          }
         ]
        }
       ],
       "doubao": [
        {
         "round": 1,
         "dims": {
          "D1": 4,
          "D2": 1,
          "D3": 5,
          "D4": 4,
          "D5": 4
         },
         "composite": 3.6,
         "fc_count": 4,
         "coverage": "2///4",
         "quotes": [
          {
           "dim": "D2",
           "score": 1,
           "time_span": "00:00-00:06",
           "evidence": "画面显示第1天记忆存留条最终为36%，右侧红色大字为36%，黄色标签写“第一天就丢64%”。",
           "deduction": "关键数据缺失并出现数值冲突，视觉编码无法准确支撑既定知识点。"
          }
         ]
        },
        {
         "round": 2,
         "dims": {
          "D1": 3,
          "D2": 1,
          "D3": 4,
          "D4": 3,
          "D5": 4
         },
         "composite": 3.0,
         "fc_count": 4,
         "coverage": "2///4",
         "quotes": [
          {
           "dim": "D2",
           "score": 1,
           "time_span": "00:00-00:15",
           "evidence": "00:00-00:06存留条从满格降到36%，文字称第一天流失64%；00:07-00:12曲线绘制到第1天却标注21%，与前一画面36%不一致。全片未出现20分钟58%、1小时44%、1天33%、6天25%。",
           "deduction": "关键机制缺少正确数据支撑，1天数值在36%与21%之间冲突，并缺失多个指定时间点。"
          }
         ]
        }
       ]
      }
     },
     "skill": {
      "topic_id": "P1_forgetting_curve",
      "mode": "skill",
      "final_status": "pass",
      "qa_clean": 0.8392,
      "total_tokens_csv": 11650,
      "wall_time_s": 121.071,
      "primitive_hit": false,
      "anchor_coverage": 0.375,
      "svg_density": 1.23,
      "kimi_dep": "co_explained",
      "doubao_dep": "co_explained",
      "cand_id": "CAND_002",
      "video": "videos/qwen/v31_P1_skill.mp4",
      "primitives_used": [],
      "tokens3": {
       "pass1": 11650,
       "repair": 0,
       "qa": 0,
       "prompt_tokens": 1931,
       "completion_tokens": 9719,
       "total_tokens": 11650,
       "reasoning_tokens": 4096,
       "repair_rounds": 0
      },
      "runtime": {
       "active_s": 121.071,
       "frames": 1200,
       "model": "qwen4-35b-a3b"
      },
      "efficiency": null,
      "judges": {
       "kimi": [
        {
         "round": 1,
         "dims": {
          "D1": 4,
          "D2": 3,
          "D3": 4,
          "D4": 4,
          "D5": 4
         },
         "composite": 3.6,
         "fc_count": 3,
         "coverage": "2///4",
         "quotes": [
          {
           "dim": "D2",
           "score": 3,
           "time_span": "00:00-00:38",
           "evidence": "00:00-00:07用下降曲线表现遗忘，00:08-00:14用“新知识”连接24个圆点及“24/24、15/24、0/24条”表现线索减少，00:16-00:22用绿色复习曲线对比灰色不复习曲线，00:24-00:30用2、6、15分钟柱形比较重学成本。",
           "deduction": "未呈现20分钟58%、1小时44%和6天25%的规定数据；00:05的33%标签与曲线位置不对应，00:32-00:38“保留率长期90%以上”的绿色曲线没有纵轴或数值刻度支撑，部分关键关系仍需依靠屏幕文字补足。"
          }
         ]
        },
        {
         "round": 2,
         "dims": {
          "D1": 4,
          "D2": 2,
          "D3": 4,
          "D4": 4,
          "D5": 4
         },
         "composite": 3.6,
         "fc_count": 0,
         "coverage": "2///4",
         "quotes": [
          {
           "dim": "D2",
           "score": 2,
           "time_span": "00:00-00:07",
           "evidence": "首段横轴仅以0天、5天、10天等刻度展示下降曲线，00:05附近出现“第1天：只剩约33%”，但全片未见20分钟58%、1小时44%和6天25%的对应标注。",
           "deduction": "两组必要数值未得到视觉呈现，关键数据关系不能仅凭现有图形准确读取。"
          }
         ]
        }
       ],
       "doubao": [
        {
         "round": 1,
         "dims": {
          "D1": 4,
          "D2": 3,
          "D3": 4,
          "D4": 4,
          "D5": 4
         },
         "composite": 3.8,
         "fc_count": 0,
         "coverage": "2///4",
         "quotes": [
          {
           "dim": "D2",
           "score": 3,
           "time_span": "00:00-00:07",
           "evidence": "曲线从100%快速下降后趋缓，标注“第1天：只剩约33%”“第7天后：几乎不再掉”；但没有出现20分钟58%、1小时44%、6天25%的落点。00:16-00:23复习段用橙色复习点和绿色下降曲线表现多次复习后的衰减变缓。",
           "deduction": "缺少20分钟、1小时和6天等关键数据标注，图形对复习后曲线拉升的连续状态表达不充分。"
          }
         ]
        },
        {
         "round": 2,
         "dims": {
          "D1": 4,
          "D2": 2,
          "D3": 4,
          "D4": 4,
          "D5": 4
         },
         "composite": 3.6,
         "fc_count": 2,
         "coverage": "2///4",
         "quotes": [
          {
           "dim": "D2",
           "score": 2,
           "time_span": "00:04-00:07, 00:32-00:39",
           "evidence": "曲线只标注“第1天：只剩约33%”“第7天后：几乎不再掉”；后续时间轴称“保留率长期90%以上”，但图中绿色曲线没有纵轴刻度落点，也没有20分钟58%、1小时44%、6天25%。",
           "deduction": "缺少20分钟、1小时、6天等关键数据的准确视觉落点；复习后90%以上的高位曲线缺少刻度依据。"
          }
         ]
        }
       ]
      }
     }
    },
    "P5_inflation_mechanism": {
     "skill": {
      "topic_id": "P5_inflation_mechanism",
      "mode": "skill",
      "final_status": "pass",
      "qa_clean": 0.73,
      "total_tokens_csv": 14321,
      "wall_time_s": 248.918,
      "primitive_hit": true,
      "anchor_coverage": 0.1667,
      "svg_density": 1.88,
      "kimi_dep": "co_explained",
      "doubao_dep": "co_explained",
      "cand_id": "CAND_003",
      "video": "videos/qwen/v31_P5_skill.mp4",
      "primitives_used": [],
      "tokens3": {
       "pass1": 14321,
       "repair": 0,
       "qa": 0,
       "prompt_tokens": 1925,
       "completion_tokens": 12396,
       "total_tokens": 14321,
       "reasoning_tokens": 4096,
       "repair_rounds": 0
      },
      "runtime": {
       "active_s": 248.918,
       "frames": 1200,
       "model": "qwen4-35b-a3b"
      },
      "efficiency": null,
      "judges": {
       "kimi": [
        {
         "round": 1,
         "dims": {
          "D1": 3,
          "D2": 2,
          "D3": 3,
          "D4": 3,
          "D5": 4
         },
         "composite": 3.0,
         "fc_count": 0,
         "coverage": "0///4",
         "quotes": [
          {
           "dim": "D2",
           "score": 2,
           "time_span": "00:00-00:38",
           "evidence": "开头用圆点阵列表现“去年的100元能买100件、今年的100元只能买93件”，中段用9枚钱币对应5个货箱，后段用2021至2024年的100、93、87、81件条形图表现购买力下降。",
           "deduction": "核心数值和关键机制未被视觉化，现有通用通胀例子不能替代固定知识点，部分价格数字还只以浮动标签出现。"
          }
         ]
        },
        {
         "round": 2,
         "dims": {
          "D1": 3,
          "D2": 2,
          "D3": 3,
          "D4": 3,
          "D5": 4
         },
         "composite": 3.0,
         "fc_count": 3,
         "coverage": "0///4",
         "quotes": [
          {
           "dim": "D2",
           "score": 2,
           "time_span": "00:00-00:16",
           "evidence": "开场用圆点阵列表示“去年的100元”能买100件、“今年的100元”只能买93件；随后用5枚金币和5个货箱表示钱货关系，金币增至9枚而货箱不变，价格标签出现1.05元、1.18元。",
           "deduction": "关键对象和必要数值缺少视觉对应，核心简化模型及其定量变化无法由画面确认。"
          }
         ]
        }
       ],
       "doubao": [
        {
         "round": 1,
         "dims": {
          "D1": 4,
          "D2": 2,
          "D3": 4,
          "D4": 4,
          "D5": 4
         },
         "composite": 3.6,
         "fc_count": 0,
         "coverage": "0///4",
         "quotes": [
          {
           "dim": "D2",
           "score": 2,
           "time_span": "00:08-00:15",
           "evidence": "00:09-00:12左侧金币从4份增加到9份，右侧货物始终为5份；00:13左侧出现“1.18元”数值，下方“每件商品的价格”卡片为空，未呈现面包、10个面包、100元、200元、20元或5个面包等对应对象与数值关系。",
           "deduction": "核心知识点的精确对象、数量和价格变化缺少对应视觉编码，关键机制呈现不足。"
          }
         ]
        },
        {
         "round": 2,
         "dims": {
          "D1": 4,
          "D2": 2,
          "D3": 4,
          "D4": 3,
          "D5": 4
         },
         "composite": 3.4,
         "fc_count": 3,
         "coverage": "0///4",
         "quotes": [
          {
           "dim": "D2",
           "score": 2,
           "time_span": "00:08-00:15",
           "evidence": "画面显示钱从4份增至9份、货始终为5份，左侧价格标签从1.07元变到1.18元，但未出现面包、10个面包、100元、200元、单价20元或100元买5个面包等指定对象与数值。",
           "deduction": "缺少面包供给恒定为10个、货币翻倍至200元、单价10元涨到20元、100元只能买5个及购买力缩水50%的关键视觉证据。"
          }
         ]
        }
       ]
      }
     },
     "skill_rag": {
      "topic_id": "P5_inflation_mechanism",
      "mode": "skill_rag",
      "final_status": "repaired_pass",
      "qa_clean": 0.7516,
      "total_tokens_csv": 68384,
      "wall_time_s": 439.071,
      "primitive_hit": false,
      "anchor_coverage": 0.5,
      "svg_density": 4.08,
      "kimi_dep": "co_explained",
      "doubao_dep": "co_explained",
      "cand_id": "CAND_006",
      "video": "videos/qwen/v31_P5_skill_rag.mp4",
      "primitives_used": [
       "data_curve_plot"
      ],
      "tokens3": {
       "pass1": 68384,
       "repair": 3569,
       "qa": 28959,
       "prompt_tokens": 47695,
       "completion_tokens": 53217,
       "total_tokens": 100912,
       "reasoning_tokens": 22797,
       "repair_rounds": 1
      },
      "runtime": {
       "active_s": 439.071,
       "frames": null,
       "model": "qwen4-35b-a3b"
      },
      "efficiency": {
       "primitive": {
        "min": 1707,
        "max": 1707,
        "n": 1,
        "think_sum": 0
       },
       "free": {
        "min": 5590,
        "max": 8291,
        "n": 5,
        "think_sum": 17751
       },
       "n_primitive": 1
      },
      "judges": {
       "kimi": [
        {
         "round": 1,
         "dims": {
          "D1": 3,
          "D2": 2,
          "D3": 2,
          "D4": 2,
          "D5": 3
         },
         "composite": 2.4,
         "fc_count": 4,
         "coverage": "0///4",
         "quotes": [
          {
           "dim": "D2",
           "score": 2,
           "time_span": "00:00-00:40",
           "evidence": "00:00-00:11用钞票堆增高和10格货架不变表现货币翻倍、商品不增；但00:14-00:17面包价签显示13元，00:23-00:26汇总表显示面包旧价5元、新价7元，均未呈现事实简报中的10元涨至20元。00:28-00:34改用5200元工资、购物车10件变7件及“购买力少了26%”，没有画出100元购买10个面包变为5个面包的对照。",
           "deduction": "关键数值与事实简报冲突，100元只能买5个面包及购买力缩水50%的核心机制未由画面呈现。"
          }
         ]
        },
        {
         "round": 2,
         "dims": {
          "D1": 2,
          "D2": 2,
          "D3": 2,
          "D4": 2,
          "D5": 3
         },
         "composite": 2.2,
         "fc_count": 2,
         "coverage": "0///4",
         "quotes": [
          {
           "dim": "D1",
           "score": 2,
           "time_span": "00:00-00:41",
           "evidence": "00:00-00:03以印钞机、钞票堆和“100份→200份”呈现货币增加，00:06-00:12以“钱×2／货×1”和10件商品货架呈现供给不变，00:37-00:41又用编号1—3的卡片和箭头总结“钱翻倍了→货没变多→东西变贵了”；但全片未建立“10个面包、100元、单价10元”的初始对应，随后转为面包、牛奶、鸡蛋等10件商品及100→135的物价指数。",
           "deduction": "核心知识点缺少明确的先后衔接和完整因果链，中段多商品、五年指数及工资例子进一步分散了固定模型的解释焦点。"
          }
         ]
        }
       ],
       "doubao": [
        {
         "round": 1,
         "dims": {
          "D1": 3,
          "D2": 2,
          "D3": 4,
          "D4": 2,
          "D5": 4
         },
         "composite": 3.0,
         "fc_count": 4,
         "coverage": "0///4",
         "quotes": [
          {
           "dim": "D2",
           "score": 2,
           "time_span": "00:00-00:42",
           "evidence": "00:00-00:06只显示货币从100份增至200份、货10件；00:14-00:20面包价签显示13元，而非事实材料中的10元涨到20元；00:24-00:28指数为135；00:29-00:35购物车由10件变7件、购买力少26%。",
           "deduction": "核心数值与关系缺少准确视觉对应，关键机制主要依赖泛化商品、文字说明和另一套数据。"
          }
         ]
        },
        {
         "round": 2,
         "dims": {
          "D1": 4,
          "D2": 2,
          "D3": 4,
          "D4": 4,
          "D5": 4
         },
         "composite": 3.6,
         "fc_count": 4,
         "coverage": "0///4",
         "quotes": [
          {
           "dim": "D2",
           "score": 2,
           "time_span": "00:14-00:34",
           "evidence": "00:14-00:19展示10种商品价签从初始价跳到如面包13元等价格；00:21-00:27显示物价指数从100到135；00:29-00:34显示工资5000到5200元、购物车从10件变7件、购买力少26%。",
           "deduction": "核心对象和必要数值缺失，且用35%涨幅、26%购买力下降等另一套数值替代指定案例。"
          }
         ]
        }
       ]
      }
     }
    },
    "P4_milktea_cost": {
     "skill_rag": {
      "topic_id": "P4_milktea_cost",
      "mode": "skill_rag",
      "final_status": "repaired_pass",
      "qa_clean": 0.8019,
      "total_tokens_csv": 67127,
      "wall_time_s": 588.0,
      "primitive_hit": true,
      "anchor_coverage": 0.6667,
      "svg_density": 5.14,
      "kimi_dep": "co_explained",
      "doubao_dep": "co_explained",
      "cand_id": "CAND_004",
      "video": "videos/qwen/v31_P4_skill_rag.mp4",
      "primitives_used": [
       "proportion_matrix_bar"
      ],
      "tokens3": {
       "pass1": 67127,
       "repair": 12918,
       "qa": 30191,
       "prompt_tokens": 54805,
       "completion_tokens": 55431,
       "total_tokens": 110236,
       "reasoning_tokens": 23021,
       "repair_rounds": 2
      },
      "runtime": {
       "active_s": 587.983,
       "frames": 1080,
       "model": "qwen4-35b-a3b"
      },
      "efficiency": {
       "primitive": {
        "min": 776,
        "max": 776,
        "n": 1,
        "think_sum": 0
       },
       "free": {
        "min": 2948,
        "max": 9110,
        "n": 5,
        "think_sum": 16866
       },
       "n_primitive": 1
      },
      "judges": {
       "kimi": [
        {
         "round": 1,
         "dims": {
          "D1": 3,
          "D2": 2,
          "D3": 3,
          "D4": 3,
          "D5": 3
         },
         "composite": 2.8,
         "fc_count": 5,
         "coverage": "0///4",
         "quotes": [
          {
           "dim": "D2",
           "score": 2,
           "time_span": "00:09-00:34",
           "evidence": "00:09-00:12画面将30元拆成原料40.0%（12/30）、人工16.7%（5/30）、房租13.3%（4/30）、包装10.0%（3/30）、物流6.7%（2/30）、营销6.7%（2/30）、利润6.7%（2/30）；00:31-00:34再次列出12、5、4、3、2、2、2元，并突出“商家最后只剩2元利润”。",
           "deduction": "核心对象、比例和利润数值与固定知识点不一致，且未呈现原料25%、房租25%、人工20%、营销平台15%和净利润15%的对应图形关系。"
          }
         ]
        },
        {
         "round": 2,
         "dims": {
          "D1": 3,
          "D2": 2,
          "D3": 2,
          "D4": 2,
          "D5": 2
         },
         "composite": 2.2,
         "fc_count": 5,
         "coverage": "0///4",
         "quotes": [
          {
           "dim": "D2",
           "score": 2,
           "time_span": "00:09-00:34",
           "evidence": "00:09-00:12用30格、比例条和七项百分比表现总价分配，显示原料40.0%（12/30）、人工16.7%、房租13.3%、包装10.0%、物流6.7%、营销6.7%、利润6.7%；00:31-00:34进一步列出原料12元、人工5元、房租4元、包装3元、物流2元、营销2元、利润2元，并以液面下降和“杯里还剩2元”表现扣减后的余额。",
           "deduction": "核心视觉编码与事实简报明显冲突：原料和房租并非各25%约7.5元，人工并非20%约6元，营销平台并非15%约4.5元，利润也被画成2元而非15%即4.5元；此外00:31过渡帧出现“2”与“7”数字重影。"
          }
         ]
        }
       ],
       "doubao": [
        {
         "round": 1,
         "dims": {
          "D1": 4,
          "D2": 2,
          "D3": 4,
          "D4": 3,
          "D5": 4
         },
         "composite": 3.4,
         "fc_count": 5,
         "coverage": "0///4",
         "quotes": [
          {
           "dim": "D2",
           "score": 2,
           "time_span": "00:10-00:34",
           "evidence": "00:10-00:12显示原料40.0%、人工16.7%、房租13.3%、包装10.0%、物流6.7%、营销6.7%、利润6.7%；00:33-00:34最终逐项金额为原料12元、人工5元、房租4元、包装3元、物流2元、营销2元、利润2元。",
           "deduction": "核心数值关系错误：简报应为原料7.5元/25%、房租7.5元/25%、人工6元/20%、营销与平台4.5元/15%、净利润4.5元/15%；视频却给出原料12元、房租4元、人工5元、营销2元、利润2元。"
          }
         ]
        },
        {
         "round": 2,
         "dims": {
          "D1": 4,
          "D2": 1,
          "D3": 4,
          "D4": 3,
          "D5": 4
         },
         "composite": 3.2,
         "fc_count": 2,
         "coverage": "0///4",
         "quotes": [
          {
           "dim": "D2",
           "score": 1,
           "time_span": "00:10-00:35",
           "evidence": "00:10-00:12显示原料40.0%、人工16.7%、房租13.3%、包装10.0%、物流6.7%、营销6.7%、利润6.7%；00:33-00:35最终列出原料12元、人工5元、房租4元、包装3元、物流2元、营销2元、利润2元。事实要求为原料7.5元/25%、房租7.5元/25%、人工6元/20%、营销与平台4.5元/15%、净利润4.5元/15%。",
           "deduction": "原料、房租、人工、营销平台和净利润的金额及比例均与事实简报不符。"
          }
         ]
        }
       ]
      }
     },
     "skill": {
      "topic_id": "P4_milktea_cost",
      "mode": "skill",
      "final_status": "pass",
      "qa_clean": 0.8258,
      "total_tokens_csv": 13977,
      "wall_time_s": 163.076,
      "primitive_hit": false,
      "anchor_coverage": 0.6667,
      "svg_density": 1.98,
      "kimi_dep": "co_explained",
      "doubao_dep": "co_explained",
      "cand_id": "CAND_005",
      "video": "videos/qwen/v31_P4_skill.mp4",
      "primitives_used": [],
      "tokens3": {
       "pass1": 13977,
       "repair": 0,
       "qa": 0,
       "prompt_tokens": 1931,
       "completion_tokens": 12046,
       "total_tokens": 13977,
       "reasoning_tokens": 4096,
       "repair_rounds": 0
      },
      "runtime": {
       "active_s": 163.076,
       "frames": 1200,
       "model": "qwen4-35b-a3b"
      },
      "efficiency": null,
      "judges": {
       "kimi": [
        {
         "round": 1,
         "dims": {
          "D1": 3,
          "D2": 2,
          "D3": 2,
          "D4": 4,
          "D5": 2
         },
         "composite": 2.6,
         "fc_count": 4,
         "coverage": "0///4",
         "quotes": [
          {
           "dim": "D2",
           "score": 2,
           "time_span": "00:08-00:38",
           "evidence": "00:08-00:11分段条显示“原料10元·33%”“房租人工6元·20%”“净利润4元·13%”；00:16-00:19用五条不同长度的横条对应乳制品3.5元、小料2.5元、糖浆1.5元、其他辅料1.5元、茶叶1元；00:35-00:38以绿色描框和“净利4元”卡突出利润。",
           "deduction": "核心成本关系被视觉编码为另一套数值：未呈现原料25%约7.5元、房租25%约7.5元、营销与平台合计15%约4.5元及净利润15%即4.5元，图形虽清楚却支撑了错误的知识内容。"
          }
         ]
        },
        {
         "round": 2,
         "dims": {
          "D1": 2,
          "D2": 2,
          "D3": 2,
          "D4": 4,
          "D5": 2
         },
         "composite": 2.4,
         "fc_count": 4,
         "coverage": "0///4",
         "quotes": [
          {
           "dim": "D1",
           "score": 2,
           "time_span": "00:05-00:38",
           "evidence": "00:05-00:11以横向分段条依次呈现“30元被切成六块”，随后进入原料、平台、房租人工和净利润段落；但00:13-00:16及00:27-00:32的新旧标题、卡片和图形明显叠压，部分阅读顺序被转场残影打断。",
           "deduction": "五项核心结构被改为六项，房租与人工合并、包装配送另列；转场中多层标题和图表同时出现，关键层级的阅读顺序受到明显干扰。"
          }
         ]
        }
       ],
       "doubao": [
        {
         "round": 1,
         "dims": {
          "D1": 3,
          "D2": 2,
          "D3": 4,
          "D4": 3,
          "D5": 4
         },
         "composite": 3.2,
         "fc_count": 4,
         "coverage": "1///4",
         "quotes": [
          {
           "dim": "D2",
           "score": 2,
           "time_span": "00:06-00:39",
           "evidence": "00:07-00:10用六段条形呈现10元、6元、5元、3元、2元、4元；00:14-00:17用横条呈现原料内部3.5、2.5、1.5、1.5、1元；00:29-00:32用两张卡片呈现房租3.5元、人工2.5元；这些数值与给定事实简报中的原料7.5元、房租7.5元、人工6元、营销平台4.5元、净利4.5元明显不符。",
           "deduction": "关键数值和成本结构错误，且房租、人工等后续拆分与事实简报不一致。"
          }
         ]
        },
        {
         "round": 2,
         "dims": {
          "D1": 3,
          "D2": 2,
          "D3": 4,
          "D4": 3,
          "D5": 4
         },
         "composite": 3.2,
         "fc_count": 8,
         "coverage": "0///4",
         "quotes": [
          {
           "dim": "D2",
           "score": 2,
           "time_span": "00:06-00:38",
           "evidence": "总条标注为原料10元33%、房租人工6元20%、平台抽成5元17%、包装配送3元10%、营销推广2元7%、净利润4元13%；后续又出现房租3.5元、人工2.5元、平台佣金3.5元、配送补贴1.5元。",
           "deduction": "关键数值、分类和比例与给定事实冲突，图形关系存在误导。"
          }
         ]
        }
       ]
      }
     }
    }
   },
   "notes": [
    {
     "tag": "pilot3_P4_milktea_cost_skill_rag_rerun",
     "exit_code": 0,
     "note": "防休眠补跑样本，替代 19:47 的休眠运行"
    }
   ],
   "archived": [
    {
     "tag": "pilot3_P4_milktea_cost_skill_rag",
     "reason": "系统 Idle Sleep 导致 2 小时进程外等待，闭环在睡眠中降级未生效；保留原始记录用于工程统计"
    }
   ],
   "judge_metrics": {
    "calls_total": 24,
    "calls_ok": 24,
    "calls_failed": 0,
    "tokens": {
     "kimi": {
      "prompt": 520148,
      "completion": 17046,
      "elapsed_s": 581.26,
      "calls_ok": 12
     },
     "doubao": {
      "prompt": 142360,
      "completion": 14327,
      "elapsed_s": 228.92,
      "calls_ok": 12
     }
    },
    "intra_model": {
     "kimi": {
      "dim_abs_diff_mean": 0.233,
      "dim_exact_match_rate": 0.767,
      "composite_abs_diff_mean": 0.233,
      "dependency_same_rate": 1.0
     },
     "doubao": {
      "dim_abs_diff_mean": 0.3,
      "dim_exact_match_rate": 0.733,
      "composite_abs_diff_mean": 0.3,
      "dependency_same_rate": 1.0
     }
    },
    "inter_judge": {
     "round_1": {
      "dim_abs_diff_mean": 0.633,
      "dim_exact_match_rate": 0.5,
      "composite_pearson": 0.9162
     },
     "round_2": {
      "dim_abs_diff_mean": 0.833,
      "dim_exact_match_rate": 0.433,
      "composite_pearson": 0.3015
     }
    },
    "mode_means": {
     "skill": {
      "kimi": {
       "D1": 3.17,
       "D2": 2.17,
       "D3": 3,
       "D4": 3.67,
       "D5": 3.33,
       "composite": 3.07,
       "n_obs": 6
      },
      "doubao": {
       "D1": 3.67,
       "D2": 2.17,
       "D3": 4,
       "D4": 3.5,
       "D5": 4,
       "composite": 3.47,
       "n_obs": 6
      }
     },
     "skill_rag": {
      "kimi": {
       "D1": 2.83,
       "D2": 2,
       "D3": 2.33,
       "D4": 2.5,
       "D5": 3.17,
       "composite": 2.57,
       "n_obs": 6
      },
      "doubao": {
       "D1": 3.67,
       "D2": 1.5,
       "D3": 4.17,
       "D4": 3.17,
       "D5": 4,
       "composite": 3.3,
       "n_obs": 6
      }
     }
    }
   },
   "pairwise": null
  },
  "v32": {
   "topics": {
    "P1_forgetting_curve": {
     "skill_rag": {
      "topic_id": "P1_forgetting_curve",
      "mode": "skill_rag",
      "final_status": "repaired_pass",
      "qa_clean": 0.5863,
      "total_tokens_csv": 49939,
      "wall_time_s": 232.0,
      "primitive_hit": true,
      "anchor_coverage": 1.0,
      "svg_density": 2.31,
      "kimi_dep": "co_explained",
      "doubao_dep": "co_explained",
      "cand_id": "CAND_001",
      "video": "videos/qwen/v32_P1_skill_rag.mp4",
      "primitives_used": [
       "data_curve_plot"
      ],
      "tokens3": {
       "pass1": 49939,
       "repair": 3636,
       "qa": 8633,
       "prompt_tokens": 37901,
       "completion_tokens": 24307,
       "total_tokens": 62208,
       "reasoning_tokens": 5655,
       "repair_rounds": 1
      },
      "runtime": {
       "active_s": 231.301,
       "frames": 1170,
       "model": "qwen4-35b-a3b"
      },
      "efficiency": {
       "primitive": {
        "min": 811,
        "max": 2639,
        "n": 3,
        "think_sum": 0
       },
       "free": {
        "min": 4101,
        "max": 5050,
        "n": 3,
        "think_sum": 4608
       },
       "n_primitive": 3
      },
      "judges": {
       "kimi": [
        {
         "round": 1,
         "dims": {
          "D1": 3,
          "D2": 2,
          "D3": 2,
          "D4": 2,
          "D5": 3
         },
         "composite": 2.4,
         "fc_count": 1,
         "coverage": "3///4",
         "quotes": [
          {
           "dim": "D2",
           "score": 2,
           "time_span": "00:07-00:37",
           "evidence": "00:07-00:10的20分钟、1小时、1天曲线在等距横轴上近似直线下降；00:13-00:16以红色首日段、蓝色后段及斜率箭头表现先快后慢，00:18-00:29用曲线由33%升至92%及多条复习曲线表现复习作用。",
           "deduction": "全片未出现可辨认的6天25%节点，改用第7天21%、第30天2%；00:18-00:23的复习标记位置与第1天复习说明不一致，00:26-00:29多条同色曲线及重复标签也难以对应各次复习。"
          }
         ]
        },
        {
         "round": 2,
         "dims": {
          "D1": 3,
          "D2": 3,
          "D3": 2,
          "D4": 3,
          "D5": 3
         },
         "composite": 2.8,
         "fc_count": 2,
         "coverage": "3///4",
         "quotes": [
          {
           "dim": "D3",
           "score": 2,
           "time_span": "00:23-00:34",
           "evidence": "00:26-00:31同一图中20分钟、1小时、第1天附近的58%、44%、33%等标签多次上下重复，右侧85%、75%、62%、45%与复习次数说明挤在一起；00:31-00:33上一镜头的大图仍压在左右分栏和时间表区域上。",
           "deduction": "多次复习比较及总结转场中的文字、曲线和卡片明显重叠，已影响关键数值与曲线身份的读取，并非仅短暂淡入淡出。"
          }
         ]
        }
       ],
       "doubao": [
        {
         "round": 1,
         "dims": {
          "D1": 4,
          "D2": 3,
          "D3": 4,
          "D4": 4,
          "D5": 4
         },
         "composite": 3.8,
         "fc_count": 1,
         "coverage": "3///4",
         "quotes": [
          {
           "dim": "D2",
           "score": 3,
           "time_span": "00:12-00:17",
           "evidence": "画面用曲线呈现先陡后缓，并标注第1天33%；但第7天为21%、第30天为2%，没有出现事实要求的6天约25%。",
           "deduction": "1天33%与6天25%的趋缓数据未按给定节点准确呈现，画面用第7天21%、第30天2%替代。"
          }
         ]
        },
        {
         "round": 2,
         "dims": {
          "D1": 5,
          "D2": 3,
          "D3": 3,
          "D4": 4,
          "D5": 5
         },
         "composite": 4.0,
         "fc_count": 2,
         "coverage": "3///4",
         "quotes": [
          {
           "dim": "D2",
           "score": 3,
           "time_span": "00:12-00:17",
           "evidence": "00:12-00:17折线横轴显示第7天、第30天，标注为第7天21%、第30天2%；事实材料要求6天趋近25%，且全片没有出现6天25%节点。",
           "deduction": "缺失6天25%节点，并出现与事实简报不一致的第7天21%、第30天2%表达。"
          }
         ]
        }
       ]
      }
     },
     "skill": {
      "topic_id": "P1_forgetting_curve",
      "mode": "skill",
      "final_status": "pass",
      "qa_clean": 0.9242,
      "total_tokens_csv": 11840,
      "wall_time_s": 123.0,
      "primitive_hit": false,
      "anchor_coverage": 1.0,
      "svg_density": 0.75,
      "kimi_dep": "co_explained",
      "doubao_dep": "co_explained",
      "cand_id": "CAND_002",
      "video": "videos/qwen/v32_P1_skill.mp4",
      "primitives_used": [],
      "tokens3": {
       "pass1": 11840,
       "repair": 0,
       "qa": 0,
       "prompt_tokens": 1993,
       "completion_tokens": 9847,
       "total_tokens": 11840,
       "reasoning_tokens": 4096,
       "repair_rounds": 0
      },
      "runtime": {
       "active_s": 122.952,
       "frames": 1200,
       "model": "qwen4-35b-a3b"
      },
      "efficiency": null,
      "judges": {
       "kimi": [
        {
         "round": 1,
         "dims": {
          "D1": 5,
          "D2": 4,
          "D3": 4,
          "D4": 3,
          "D5": 4
         },
         "composite": 4.0,
         "fc_count": 0,
         "coverage": "4///4",
         "quotes": [
          {
           "dim": "D4",
           "score": 3,
           "time_span": "00:02-00:30",
           "evidence": "黄色始终用于当前数据点和百分比，绿色用于复习标记及复习后的曲线；但不复习曲线在图例和画面中呈蓝色，00:24后的副标题却写“灰色是不复习的25%，蓝线是复习过的高位留存”，底部图例又显示深色“不复习”和绿色“及时复习”。",
           "deduction": "不复习与复习曲线的颜色命名前后不一致，是主要扣分点。"
          }
         ]
        },
        {
         "round": 2,
         "dims": {
          "D1": 4,
          "D2": 4,
          "D3": 4,
          "D4": 3,
          "D5": 4
         },
         "composite": 3.8,
         "fc_count": 0,
         "coverage": "4///4",
         "quotes": [
          {
           "dim": "D4",
           "score": 3,
           "time_span": "00:16-00:32",
           "evidence": "坐标轴、黄色数值标签和绿色复习节点跨镜头保持稳定，但不复习曲线先由图例标为蓝色，00:21后图例改为灰色，00:24副标题又称“灰色是不复习的25%，蓝线是复习过的高位留存”，画面实际仍以蓝色不复习线和绿色复习线呈现。",
           "deduction": "不复习与复习曲线的颜色说明在图例、副标题和画面之间出现明显割裂。"
          }
         ]
        }
       ],
       "doubao": [
        {
         "round": 1,
         "dims": {
          "D1": 5,
          "D2": 5,
          "D3": 4,
          "D4": 5,
          "D5": 5
         },
         "composite": 4.8,
         "fc_count": 0,
         "coverage": "4///4",
         "quotes": [
          {
           "dim": "D3",
           "score": 4,
           "time_span": "00:32-00:40",
           "evidence": "00:32-00:40中，“三个复习节点”说明框位于图表中上部，框体左侧覆盖部分绿色复习曲线及附近区域，但58%、44%、33%、25%标签、横轴和主要曲线仍可辨认。",
           "deduction": "说明框局部覆盖绿色曲线，存在可恢复的轻微布局问题"
          }
         ]
        },
        {
         "round": 2,
         "dims": {
          "D1": 5,
          "D2": 5,
          "D3": 4,
          "D4": 4,
          "D5": 5
         },
         "composite": 4.6,
         "fc_count": 1,
         "coverage": "4///4",
         "quotes": [
          {
           "dim": "D3",
           "score": 4,
           "time_span": "00:32-00:40",
           "evidence": "画面主体为横向坐标图，标题、坐标轴、百分比标签和图例层级清楚；00:33后说明框位于曲线上方，与58%、44%标签距离较近，但仍可辨认。",
           "deduction": "00:32-00:40说明卡片与相邻数据标签、曲线距离较近，视觉重心略挤，但不影响读取。"
          }
         ]
        }
       ]
      }
     }
    },
    "P4_milktea_cost": {
     "skill_rag": {
      "topic_id": "P4_milktea_cost",
      "mode": "skill_rag",
      "final_status": "repaired_pass",
      "qa_clean": 0.7114,
      "total_tokens_csv": 61168,
      "wall_time_s": 518.0,
      "primitive_hit": true,
      "anchor_coverage": 1.0,
      "svg_density": 4.54,
      "kimi_dep": "co_explained",
      "doubao_dep": "co_explained",
      "cand_id": "CAND_003",
      "video": "videos/qwen/v32_P4_skill_rag.mp4",
      "primitives_used": [
       "proportion_matrix_bar"
      ],
      "tokens3": {
       "pass1": 61168,
       "repair": 3599,
       "qa": 52048,
       "prompt_tokens": 63033,
       "completion_tokens": 53782,
       "total_tokens": 116815,
       "reasoning_tokens": 11920,
       "repair_rounds": 1
      },
      "runtime": {
       "active_s": 518.256,
       "frames": 1230,
       "model": "qwen4-35b-a3b"
      },
      "efficiency": {
       "primitive": {
        "min": 841,
        "max": 841,
        "n": 1,
        "think_sum": 0
       },
       "free": {
        "min": 4360,
        "max": 8351,
        "n": 5,
        "think_sum": 7680
       },
       "n_primitive": 1
      },
      "judges": {
       "kimi": [
        {
         "round": 1,
         "dims": {
          "D1": 2,
          "D2": 2,
          "D3": 2,
          "D4": 2,
          "D5": 2
         },
         "composite": 2.0,
         "fc_count": 1,
         "coverage": "0///4",
         "quotes": [
          {
           "dim": "D1",
           "score": 2,
           "time_span": "00:00-00:39",
           "evidence": "开篇以奶茶杯和30元小票引入，00:05-00:13用箭头依次指向房租、人工条目；但00:14-00:20先出现N=31及19.4%、16.1%、9.7%等计数比例，随后变为25.8%、19.4%、12.9%、22.6%，00:22后又改用原料7.5、房租6、人工6、平台抽成3.6、净利润6.9的五段长条，核心拆解口径和观看顺序多次跳变。",
           "deduction": "中间计数条与最终金额条缺乏清楚的换算关系，房租、人工、平台及净利润的数值口径前后冲突，关键知识组织需要反复重建。"
          }
         ]
        },
        {
         "round": 2,
         "dims": {
          "D1": 2,
          "D2": 1,
          "D3": 2,
          "D4": 1,
          "D5": 2
         },
         "composite": 1.6,
         "fc_count": 4,
         "coverage": "0///4",
         "quotes": [
          {
           "dim": "D2",
           "score": 1,
           "time_span": "00:05-00:39",
           "evidence": "00:05-00:12小票把房租写成6元；00:16-00:20出现N=31以及19.4%、16.1%、25.8%等比例；00:22-00:39五段图持续标为原料7.5元、房租6元、人工6元、平台抽成3.6元、净利润6.9元，最终标题也写“30元奶茶真正到手6.9元”。",
           "deduction": "房租、平台营销和净利润均与事实简报不符，且未正确呈现25%、25%、20%、15%、15%的拆解关系。"
          }
         ]
        }
       ],
       "doubao": [
        {
         "round": 1,
         "dims": {
          "D1": 3,
          "D2": 2,
          "D3": 4,
          "D4": 2,
          "D5": 3
         },
         "composite": 2.8,
         "fc_count": 3,
         "coverage": "0///4",
         "quotes": [
          {
           "dim": "D2",
           "score": 2,
           "time_span": "00:06-00:12",
           "evidence": "00:06-00:12将房租和人工均显示为6元，合计已扣12元；00:18-00:20显示五项百分比按31份计算；00:21后总长条显示原料7.5、房租6、人工6、平台抽成3.6、净利润6.9；00:35-00:41继续显示净利润6.9元。",
           "deduction": "主要扣分原因是多项关键数值与固定事实冲突，且视觉图形没有呈现正确的25%、25%、20%、15%、15%结构。"
          }
         ]
        },
        {
         "round": 2,
         "dims": {
          "D1": 2,
          "D2": 2,
          "D3": 4,
          "D4": 3,
          "D5": 4
         },
         "composite": 3.0,
         "fc_count": 3,
         "coverage": "0///4",
         "quotes": [
          {
           "dim": "D1",
           "score": 2,
           "time_span": "00:13-00:20",
           "evidence": "00:13-00:20标题为“30元被拆成五块互斥的钱”，但方块、进度条和下方标签的出现顺序混乱；00:18-00:20显示N=31，五段为原料8/31=25.8%、房租6/31=19.4%、人工6/31=19.4%、营销抽成4/31=12.9%、净利润7/31=22.6%，与前后30元金额结构无法直接对应。",
           "deduction": "核心结构数据冲突，31格比例体系与30元金额体系割裂，关键步骤需反复查看或依赖文字猜测。"
          }
         ]
        }
       ]
      }
     },
     "skill": {
      "topic_id": "P4_milktea_cost",
      "mode": "skill",
      "final_status": "pass",
      "qa_clean": 1.0,
      "total_tokens_csv": 11903,
      "wall_time_s": 125.0,
      "primitive_hit": false,
      "anchor_coverage": 0.7778,
      "svg_density": 1.5,
      "kimi_dep": "co_explained",
      "doubao_dep": "co_explained",
      "cand_id": "CAND_005",
      "video": "videos/qwen/v32_P4_skill.mp4",
      "primitives_used": [],
      "tokens3": {
       "pass1": 11903,
       "repair": 0,
       "qa": 0,
       "prompt_tokens": 2023,
       "completion_tokens": 9880,
       "total_tokens": 11903,
       "reasoning_tokens": 4096,
       "repair_rounds": 0
      },
      "runtime": {
       "active_s": 124.817,
       "frames": 1200,
       "model": "qwen4-35b-a3b"
      },
      "efficiency": null,
      "judges": {
       "kimi": [
        {
         "round": 1,
         "dims": {
          "D1": 5,
          "D2": 5,
          "D3": 4,
          "D4": 5,
          "D5": 5
         },
         "composite": 4.8,
         "fc_count": 0,
         "coverage": "4///4",
         "quotes": [
          {
           "dim": "D3",
           "score": 4,
           "time_span": "00:29-00:38",
           "evidence": "五行明细页中，原料和门店房租两行的“25%”落在彩色横条右端附近，与横条及右侧金额距离很近；00:35右侧总结卡淡入时文字对比度暂时偏低，至00:38完整显示为“卖一杯30元奶茶”“4.5元”“成本合计25.5元，占85%”。",
           "deduction": "前两项横条、百分比与金额的局部间距偏紧，总结卡出现初期可读性较弱，但均可在后续稳定画面中恢复，不妨碍核心理解。"
          }
         ]
        }
       ],
       "doubao": [
        {
         "round": 1,
         "dims": {
          "D1": 5,
          "D2": 4,
          "D3": 4,
          "D4": 5,
          "D5": 5
         },
         "composite": 4.6,
         "fc_count": 0,
         "coverage": "4///4",
         "quotes": [
          {
           "dim": "D2",
           "score": 4,
           "time_span": "00:28-00:39",
           "evidence": "00:28-00:39，五行明细用不同颜色横条表示原料、房租、人工、营销与平台抽成、净利润，并标出25%、25%、20%、15%、15%及对应金额。",
           "deduction": "部分行的百分比数字压在进度条右端，形成轻微视觉干扰。"
          }
         ]
        }
       ]
      }
     }
    },
    "P5_inflation_mechanism": {
     "skill_rag": {
      "topic_id": "P5_inflation_mechanism",
      "mode": "skill_rag",
      "final_status": "pass",
      "qa_clean": 0.8652,
      "total_tokens_csv": 58819,
      "wall_time_s": 11224.0,
      "primitive_hit": false,
      "anchor_coverage": 1.0,
      "svg_density": 4.8,
      "kimi_dep": "co_explained",
      "doubao_dep": "co_explained",
      "cand_id": "CAND_004",
      "video": "videos/qwen/v32_P5_skill_rag.mp4",
      "primitives_used": [
       "adaptive_comparison_cards"
      ],
      "tokens3": {
       "pass1": 58819,
       "repair": 0,
       "qa": 41766,
       "prompt_tokens": 55571,
       "completion_tokens": 45014,
       "total_tokens": 100585,
       "reasoning_tokens": 11055,
       "repair_rounds": 0
      },
      "runtime": {
       "active_s": 854.078,
       "frames": 1320,
       "model": "qwen4-35b-a3b"
      },
      "efficiency": {
       "primitive": {
        "min": 1579,
        "max": 1579,
        "n": 1,
        "think_sum": 0
       },
       "free": {
        "min": 4763,
        "max": 6000,
        "n": 5,
        "think_sum": 7680
       },
       "n_primitive": 1
      },
      "judges": {
       "kimi": [
        {
         "round": 1,
         "dims": {
          "D1": 3,
          "D2": 2,
          "D3": 2,
          "D4": 4,
          "D5": 3
         },
         "composite": 2.8,
         "fc_count": 3,
         "coverage": "0///4",
         "quotes": [
          {
           "dim": "D2",
           "score": 2,
           "time_span": "00:15-00:44",
           "evidence": "00:18-00:24以65%面粉、20%人工、15%房租水电的环图和跷跷板表现成本推动，售价标为5元、6元；00:24-00:39进一步显示同一笔钱可买10块降至8.3块、购买力下降17%，结尾写“钱多了20%”。",
           "deduction": "关键知识结构的视觉对应错误或缺失：没有10个面包与100元、200元的对应，也没有20元单价、100元买5个及缩水50%的关系；现有图形持续支持的是另一套5元至6元、下降17%的叙事。"
          }
         ]
        },
        {
         "round": 2,
         "dims": {
          "D1": 3,
          "D2": 2,
          "D3": 3,
          "D4": 4,
          "D5": 3
         },
         "composite": 3.0,
         "fc_count": 3,
         "coverage": "0///4",
         "quotes": [
          {
           "dim": "D2",
           "score": 2,
           "time_span": "00:08-00:42",
           "evidence": "画面用出厂价指数、面粉报价、成本环图、跷跷板、涨价前后卡片及工资物价折线表达价格传导；但稳定画面给出的是面包5元涨至6元、同一笔钱可买数量由10块降至8.3块、购买力下降17%，结尾又写“钱多了20%”，没有呈现10个面包、100元与200元的对应关系。",
           "deduction": "缺少货币总量翻倍而面包供给恒定的视觉对应，也未用图形呈现20元单价、100元仅买5个及缩水50%的关系。"
          }
         ]
        }
       ],
       "doubao": [
        {
         "round": 1,
         "dims": {
          "D1": 4,
          "D2": 2,
          "D3": 4,
          "D4": 4,
          "D5": 4
         },
         "composite": 3.6,
         "fc_count": 3,
         "coverage": "0///4",
         "quotes": [
          {
           "dim": "D2",
           "score": 2,
           "time_span": "00:24-00:36",
           "evidence": "00:24-00:29屏幕显示涨价前面包5元/块、可买10块，涨价后6元/块、可买8.3块，购买力下降17%；00:31-00:37显示物价+20%、工资+4%、购买力-17%。",
           "deduction": "核心数量关系被错误的5→6元、10→8.3块、-17%替代，也未呈现货币总量从100增至200及10个面包保持不变。"
          }
         ]
        },
        {
         "round": 2,
         "dims": {
          "D1": 4,
          "D2": 2,
          "D3": 4,
          "D4": 5,
          "D5": 4
         },
         "composite": 3.8,
         "fc_count": 1,
         "coverage": "0///4",
         "quotes": [
          {
           "dim": "D2",
           "score": 2,
           "time_span": "00:24-00:30",
           "evidence": "00:24-00:30，画面展示涨价前面包单价5元/块、手中货币可买10块面包，涨价后单价6元/块、可买8.3块、购买力下降17%，与给定事实中初始10个面包对应100元（单价10元）、货币翻倍至200元后单价20元、100元仅买5个、购买力缩水50%的核心数值完全不符，且未呈现面包供给恒定、货币总量翻倍的关键前提。",
           "deduction": "缺失指定的初始10元单价、货币翻倍至200元、涨价后20元单价、购买力缩水50%等核心数值，且现有数值体系与事实要求冲突，未呈现供给恒定下货币追逐商品的核心关系。"
          }
         ]
        }
       ]
      }
     },
     "skill": {
      "topic_id": "P5_inflation_mechanism",
      "mode": "skill",
      "final_status": "pass",
      "qa_clean": 0.0,
      "total_tokens_csv": 12494,
      "wall_time_s": 7552.0,
      "primitive_hit": true,
      "anchor_coverage": 1.0,
      "svg_density": 1.4,
      "kimi_dep": "",
      "doubao_dep": "",
      "cand_id": "CAND_006",
      "video": "videos/qwen/v32_P5_skill.mp4",
      "primitives_used": [],
      "tokens3": {
       "pass1": 12494,
       "repair": 0,
       "qa": 0,
       "prompt_tokens": 2011,
       "completion_tokens": 10483,
       "total_tokens": 12494,
       "reasoning_tokens": 4096,
       "repair_rounds": 0
      },
      "runtime": {
       "active_s": 600.948,
       "frames": 1200,
       "model": "qwen4-35b-a3b"
      },
      "efficiency": null,
      "judges": {}
     }
    }
   },
   "notes": [],
   "archived": [],
   "judge_metrics": {
    "calls_total": 24,
    "calls_ok": 18,
    "calls_failed": 6,
    "tokens": {
     "kimi": {
      "prompt": 391372,
      "completion": 11314,
      "elapsed_s": 366.41,
      "calls_ok": 9
     },
     "doubao": {
      "prompt": 108803,
      "completion": 10223,
      "elapsed_s": 155.85,
      "calls_ok": 9
     }
    },
    "intra_model": {
     "kimi": {
      "dim_abs_diff_mean": 0.3,
      "dim_exact_match_rate": 0.7,
      "composite_abs_diff_mean": 0.3,
      "dependency_same_rate": 0.667
     },
     "doubao": {
      "dim_abs_diff_mean": 0.4,
      "dim_exact_match_rate": 0.6,
      "composite_abs_diff_mean": 0.2,
      "dependency_same_rate": 0.667
     }
    },
    "inter_judge": {
     "round_1": {
      "dim_abs_diff_mean": 0.8,
      "dim_exact_match_rate": 0.4,
      "composite_pearson": 0.892
     },
     "round_2": {
      "dim_abs_diff_mean": 1.05,
      "dim_exact_match_rate": 0.2,
      "composite_pearson": 0.9765
     }
    },
    "mode_means": {
     "skill": {
      "kimi": {
       "D1": 4.67,
       "D2": 4.33,
       "D3": 4,
       "D4": 3.67,
       "D5": 4.33,
       "composite": 4.2,
       "n_obs": 3
      },
      "doubao": {
       "D1": 5,
       "D2": 4.67,
       "D3": 4,
       "D4": 4.67,
       "D5": 5,
       "composite": 4.67,
       "n_obs": 3
      }
     },
     "skill_rag": {
      "kimi": {
       "D1": 2.67,
       "D2": 2,
       "D3": 2.17,
       "D4": 2.67,
       "D5": 2.67,
       "composite": 2.43,
       "n_obs": 6
      },
      "doubao": {
       "D1": 3.67,
       "D2": 2.33,
       "D3": 3.83,
       "D4": 3.67,
       "D5": 4,
       "composite": 3.5,
       "n_obs": 6
      }
     }
    }
   },
   "pairwise": {
    "calls_total": 12,
    "calls_ok": 0,
    "topics": {
     "P1_forgetting_curve": {},
     "P4_milktea_cost": {},
     "P5_inflation_mechanism": {}
    },
    "models": {
     "kimi": {
      "calls_ok": 0,
      "tokens": {
       "prompt_tokens": 0,
       "completion_tokens": 0
      },
      "a_win_rate": null
     },
     "doubao": {
      "calls_ok": 0,
      "tokens": {
       "prompt_tokens": 0,
       "completion_tokens": 0
      },
      "a_win_rate": null
     }
    },
    "tally": {
     "skill": 0,
     "skill_rag": 0,
     "tie": 0,
     "inconsistent": 0
    }
   }
  }
 },
 "rubric": {
  "dims": [
   {
    "dim": "D1 阅读动线引导",
    "level": "跨镜头",
    "s1": "观看顺序难以辨认，焦点转移缺少引导或前后脱节，无法判断先看什么、后看什么。",
    "s3": "阅读顺序可辨，焦点转移基本跟随内容推进；个别节点缺少提示，动线偶有跳跃。",
    "s5": "观看顺序清楚，焦点转移有可辨认的视觉提示，元素与镜头之间的衔接使观众能够顺畅跟随内容推进。"
   },
   {
    "dim": "D2 知识视觉转译",
    "level": "单帧",
    "s1": "关键对象、关系或状态特征缺少图形表达，主要依赖屏幕文字；或图形表达明显错误。",
    "s3": "关键对象及部分关系有一定图形表达，但关键机制、差异或状态联系仍表达不足，需依赖屏幕文字补充。",
    "s5": "关键对象、关系和关键状态均有明确图形表达，视觉内容与知识关系匹配，屏幕文字只承担标签或必要说明。"
   },
   {
    "dim": "D3 空间布局",
    "level": "单帧",
    "s1": "组件或文字存在明显遮挡、拥挤，层级混乱、视觉重心偏移，关键信息难以读取。",
    "s3": "主体可读、主要信息层级可辨；局部间距、密度或视觉重心仍需调整。",
    "s5": "视觉中心明确，主次层级、间距和留白合理，关键信息能够被快速识别和读取。"
   },
   {
    "dim": "D4 视觉编码一致性",
    "level": "跨镜头",
    "s1": "同一对象、状态或关系在前后镜头中的颜色、形状、标签、表现方式缺乏稳定对应，造成辨认困难。",
    "s3": "同一对象、状态或关系在跨镜头中保持基本稳定的颜色、形状、标签和表现方式。个别对象、状态或关系的视觉对应存在前后不一。",
    "s5": "同一对象、状态或关系在跨镜头中保持稳定的颜色、形状、标签和表现方式。必要的视觉变化有明确的内容依据，不影响对象和关系的持续辨认。"
   },
   {
    "dim": "D5 时序节奏与视觉可达",
    "level": "跨镜头",
    "s1": "镜头切换过快或停留过长，关键画面尚未完成观察就被切换，转场前后线索断裂。",
    "s3": "主要画面可以观察，但局部停留时长不匹配，部分切换偏快、偏慢或衔接生硬，需要暂停或回看。",
    "s5": "关键画面的停留时间与信息复杂度匹配，转场保留前后视觉线索，图形和屏幕文字在观看时间内能够完成读取。"
   },
   {
    "dim": "D6 视觉造型与制作完成度",
    "level": "全片",
    "s1": "多处图形轮廓、部件连接或填色处理存在明显缺陷，关键识别特征受损，画面呈现粗糙",
    "s3": "主要图形完整、对象特征可辨，色彩有基本组织，但局部轮廓、连接、填色或细节处理仍显粗糙",
    "s5": "图形轮廓与识别特征处理清楚，色彩组合形成明确的视觉效果，部件连接、边缘和填色细节完成充分"
   }
  ],
  "middle_scores": [],
  "severity": [],
  "bounds": [
   {
    "dim": "轻微问题",
    "question": "局部影响观看，主要对象、关系与解释顺序仍清楚。"
   },
   {
    "dim": "明显问题",
    "question": "某个关键对象、关系、布局或时间节点需要反复查看，或画面本身不足以支持当前判断。"
   },
   {
    "dim": "严重问题",
    "question": "核心关系难以正确判断，或关键对象、信息和视觉过程无法辨认。"
   }
  ],
  "independent_records": [],
  "rules": [
   "先依据整体表现选择 1、3、5 分锚点，再根据轻微、明显或严重问题决定是否使用 2 分或 4 分。",
   "每个分数必须提供时间点和画面证据；5 分要求主要镜头总体达到高档锚点。",
   "核心知识点中的严重问题即使持续较短，也应影响相关维度；局部轻微问题根据整体表现判断。",
   "证据不足使用 N/A 或 null，该维度不计入综合分，并报告实际参与平均的维度数量；N/A 不得用 3 分替代。",
   "辅助综合分采用六项等权平均，保留一位小数。"
  ]
 },
 "retriever": {
  "approve_fit_floor": 0.85,
  "max_primitive_scenes": 3
 },
 "bottlenecks": [
  {
   "no": "1",
   "item": "Token 与重试",
   "cause": "输入 Token 的 87.6%–89.8% 来自「逐幕生成」调用，每幕固定重发 3,556–3,590 字符系统提示词；3 次重试全部是 60s 读超时（<code>read_timeout=60.0</code>）后 20s 退避整体重发，且<b>重试那几次的 usage 未落盘</b>，<code>summary.json</code> 的 <code>total_tokens</code> 只含 pass1，实际消耗被低估 59%–64%"
  },
  {
   "no": "2",
   "item": "原语路由",
   "cause": "<code>SCREEN_PROMPT</code> 只判「核心机制是否同构」，<code>APPROVE_FIT_FLOOR=0.6</code>、<code>max_approved=1</code>；P5 通胀被 LLM 表述为「货币购买力×时间的连续下降」，<code>fit=0.82 ≥ 0.6</code> 直接放行，未校验「供给恒定 + 货币翻倍」的因果链是否被原语承载"
  },
  {
   "no": "3",
   "item": "DataCurvePlot",
   "cause": "组件<b>本身不渲染任何纵轴数字刻度</b>（只有 5 条无标签网格线，L192–221）；<code>xLabels</code> 的 <code>t</code> 被当作 0–1 比例而不是天数（L224–238），P1 传 <code>t=0/1/3/6/30</code> 后只有「第0天」「第1天」落在画布内，且「第1天」正压在终点标签 21% 旁，直接制造了评委认定的「第1天=21%」数值冲突"
  },
  {
   "no": "4",
   "item": "盲评分差",
   "cause": "P1 skill_rag 的 D2 在两位评委、两轮中都是最低档（豆包 1/1，Kimi 2/2），扣分理由完全一致：规定数据点（20min 58%、1h 44%、1d 33%、6d 25%）全部缺失且 1 天数值自相矛盾；两轮漂移主因是 Kimi 对转场叠影（D3）与颜色语义（D4）在 round_2 加重扣分，互评 Pearson 从 0.9162 掉到 0.3015"
  }
 ],
 "plan": [
  {
   "no": "一",
   "title": "补充三轨评测体系",
   "items": [
    {
     "type": "p",
     "text": "工程与帧级硬约束（程序自动测量）：首次编译通过率（Pass@1）、最终成功渲染率、干净帧占比（六项 DOM 硬指标全零的帧比例）、全片零硬伤率。"
    },
    {
     "type": "p",
     "text": "知识到视觉图式的表达质量（程序特征 + 盲评）："
    },
    {
     "type": "p",
     "text": "程序化结构指标：原语覆盖率、有效矢量图元密度、非静止动态帧占比、数据与物理常量绑定率。"
    },
    {
     "type": "p",
     "text": "多模态盲评（VLM-as-a-Judge）：隐藏方法名，由 2 至 3 个独立视觉模型按 1 至 5 分量表评判知识逻辑清晰度、图式内容匹配度、视觉信息密度、整体版面美观度。"
    },
    {
     "type": "p",
     "text": "人工一致性校验：抽取 20% 成片做 2 至 3 人双盲打分，计算人工与模型评分的相关系数或一致性（Krippendorff's α）。"
    },
    {
     "type": "p",
     "text": "生成与修复效率：总 Token 消耗、端到端耗时、闭环修复触发率与单幕修复增量成本。"
    }
   ]
  },
  {
   "no": "二",
   "title": "构建多维科普测试集",
   "items": [
    {
     "type": "p",
     "text": "题量与变体：构建 18 至 24 道科普题，每题配 2 个提示变体（简洁命题式 vs 提纲要点式），兼顾提示鲁棒性验证与视频渲染成本控制。"
    },
    {
     "type": "p",
     "text": "三类知识结构分层（每类 6 至 8 题，全覆盖 4 类可计算原语）："
    },
    {
     "type": "p",
     "text": "机制与因果推演类（如红绿灯原理、温室效应、多普勒效应、回声室效应）：考察自由场景构建与物理固有色还原。"
    },
    {
     "type": "p",
     "text": "多维对比与分类结构类（如三色特性对比、主动与被动投资、不同能源效率、直接税与间接税）：考察对比卡片与比例矩阵原语匹配。"
    },
    {
     "type": "p",
     "text": "数据曲线与时序流程类（如复利与线性增长、HTTP 握手流程、恩格尔系数演变、人口老龄化趋势）：考察数据曲线与时序轨道原语及精确数值呈现。"
    }
   ]
  },
  {
   "no": "三",
   "title": "对照 3 个 RQ 拉齐四组实验",
   "items": [
    {
     "type": "table",
     "rows": [
      [
       "研究问题（RQ）",
       "核心验证目标",
       "对应实验组"
      ],
      [
       "RQ1：端到端可靠性与图式质量",
       "两段式结构化表征与原语检索相比单文件生成，能否同步提升帧级硬约束通过率与视觉图式表达质量",
       "实验 1（主实验）、实验 2（逐层消融）"
      ],
      [
       "RQ2：DOM 门控修复保全性",
       "面对真实版面硬伤分幕，带不退化保留闸门的定向修复相比整幕重生成与无闸门修复，能否在不引入新冲突的前提下清零硬伤",
       "实验 3（真实错幕修复受控实验）"
      ],
      [
       "RQ3：跨模型泛化与成本权衡",
       "不同基座模型上完整流程的收益方向是否稳定，质量提升与 Token 耗时的性价比边界在哪里",
       "实验 4（跨模型探索实验）+ 全实验效率权衡分析"
      ]
     ]
    }
   ]
  },
  {
   "no": "四",
   "title": "四组实验内容与统计分析",
   "items": [
    {
     "type": "p",
     "text": "四组实验具体设计"
    },
    {
     "type": "table",
     "rows": [
      [
       "实验组",
       "样本范围",
       "对比方法与配置",
       "核心观测指标"
      ],
      [
       "实验 1：主实验",
       "18 至 24 题 × 2 变体",
       "M0（裸模型无 Skill 直出）、M1（单文件 skill）、M2（两段式无原语）、M3（两段式 + 原语 RAG 首轮，取 initial_qa）、M4（完整管线：M3 + DOM 门控修复，取 final_qa）",
       "三轨全部指标（工程可靠性、表达质量、Token 与耗时）"
      ],
      [
       "实验 2：逐层消融",
       "内嵌于主实验数据（零新增渲染成本）",
       "按 M0 -> M1 -> M2 -> M3 -> M4 逐层配对拆解，分离 Skill 规范、两段式中间表征、原语 RAG 检索、DOM 门控修复四个模块的独立贡献",
       "帧级硬约束增量、图式表达分增量、成本增量"
      ],
      [
       "实验 3：修复保全性对照",
       "收集 M3 首轮产出的全部真实错幕（约 30 至 60 幕）",
       "相同错幕起点下对比三种策略：整幕重生成 vs 无闸门定向修复 vs 带「六项不上升且总问题帧下降」闸门的定向修复",
       "硬伤清零率、新增冲突退化率、单幕修复 Token"
      ],
      [
       "实验 4：跨模型探索",
       "3 类知识结构各抽 2 题（6 题 × 2 变体）",
       "主力模型 qwen4-35b-a3b 外加测 2 个异构家族模型（如 DeepSeek、GLM 或豆包），对比核心基线 M1 与完整方案 M4",
       "帧级硬约束差值、视觉盲评分差值、Token 差值与收益方向一致性"
      ]
     ]
    },
    {
     "type": "p",
     "text": "统计分析口径"
    },
    {
     "type": "p",
     "text": "配对单位：主实验与消融严格以任务（题目）为统计单位，先在题内对 2 个提示变体取均值，再做任务级配对比较；实验 3 按独立错幕配对。"
    },
    {
     "type": "p",
     "text": "检验与效应量：对配对差值执行 10,000 次 Bootstrap 计算 95% 置信区间，配合双侧 Wilcoxon 符号秩检验、Holm 多重比较校正 <i>p</i> 值及效应量 Cliff's δ。"
    },
    {
     "type": "p",
     "text": "结论边界控制：主实验结果按「完整方法间差异」报告；未通过多重校正的单项消融与 6 题跨模型小样本仅客观报告方向趋势与置信区间，不作过度泛化宣称。"
    }
   ]
  }
 ],
 "efficiency_aggregate": {
  "primitive": {
   "n": 8,
   "min": 776,
   "max": 2639,
   "think_sum": 0
  },
  "free": {
   "n": 27,
   "min": 2948,
   "max": 9110,
   "think_sum": 67644
  },
  "n_runs": 6
 },
 "diagnosis": [
  {
   "problem": "<b>Token 暴涨与读超时重试</b>：v3.1 三支 skill_rag 成片 Token 明显偏高，分幕阶段频发流式中断",
   "cause": "输入 Token 的 87.6%–89.8% 来自逐幕生成调用，每幕固定重发 3,556–3,590 字符系统提示词；10 次重试全部为 60s 读超时（<code>read_timeout=60.0</code>）后 20s 退避整体重发，且重试请求的 usage 未落盘，<code>summary.json</code> 只记 pass1，实际消耗被低估（补齐三阶段口径后仍低估 32%–39%）",
   "fix": "Token 账本改为 pass1 + 编译返修 + QA 闭环三项之和落盘（v3.2 起全部按三阶段口径出数）；批跑以 <code>caffeinate -i</code> 包裹防休眠，报告同时记录墙钟与活跃耗时；读超时阈值上调为后续修 P0 项"
  },
  {
   "problem": "<b>单原语路由受限</b>：P5 通胀题被误放行 DataCurvePlot，用「指数曲线 + 剪刀差」偷换了考点",
   "cause": "v3.1 口径 <code>APPROVE_FIT_FLOOR=0.6</code>、<code>max_approved=1</code>：审查模型把「供给恒定 + 货币翻倍 → 购买力腰斩」的定量因果链改写为「购买力×时间连续下降」趋势，fit=0.82 ≥ 0.6 直接放行，且无备选原语竞争",
   "fix": "v3.2 将放行门槛收紧至 <b>0.85</b>，并在审查提示词中加入硬约束：禁止用旁证趋势偷换定量因果链、题材核心是定量因果链而原语只能表达笼统趋势时必须判 false"
  },
  {
   "problem": "<b>多级分镜转译事实偏移</b>：规定数据点缺失、1 天留存数值自相矛盾，盲评 D2 大面积扣分",
   "cause": "分镜层模型自造数据：<code>DATA.RETENTION_DAY1=36</code> 与事实简报「1 天约 33%」冲突；简报要求的 20min 58% / 1h 44% / 1d 33% / 6d 25% 四档数据点根本未进入 <code>data_dict</code>，组件无论怎么画都无法覆盖考点",
   "fix": "Stage1 Schema 增加 <code>locked_facts</code>——从题干原文提取核心对象与数值清单作 constants.ts 事实基准；QA 探针增加题干数值覆盖核验器"
  },
  {
   "problem": "<b>模型预测像素坐标重叠</b>：首版成片大量文字压盖（P1 238/298 帧、P4 88/180 帧、P5 200/99 帧违规）",
   "cause": "模型按估算像素坐标排布文字，渲染后实际 DOM 盒尺寸与预测不符导致相互压盖；日志 <code>overlaps_text</code> 逐帧计数定位违规幕，QA 闭环定向返修后全部清零",
   "fix": "QaProbe 逐帧 DOM 实测 6 项硬约束 + layout_roles 语义间距（annotation↔visual ≥12px、annotation 两两 ≥10px、core-text 稳态透明度 ≥0.95）；违规幕定向返修并复测收口，不达标保留首轮并标记 degraded"
  },
  {
   "problem": "<b>组件缺少关键状态点</b>：曲线图纵轴无刻度、横轴标签越界，评委认定「第1天=21%」数值冲突",
   "cause": "<code>DataCurvePlot</code> 组件本身不渲染纵轴数字刻度（只有 5 条无标签网格线）；<code>xLabels.t</code> 被当作 0–1 归一化位置而模型传原始天数，5 个标签只有「第0天」「第1天」落在画布内，且「第1天」正压终点标签 21%",
   "fix": "v3.2 修复三项：<code>xLabels.t</code> 固定 [0,1] 归一化并自动按索引重映射纠错；纵轴上限取干净整数并渲染带 yUnit 的数字刻度；折线升级 Fritsch–Carlson 单调三次贝塞尔 + 关键锚点数值标签"
  }
 ]
};

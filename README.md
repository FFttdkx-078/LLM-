# LLM 驱动的视频生成方法对比实验

T1「幸存者偏差」主题下，三种代码驱动视频生成方法的横向对比展示页：

- 路线 A · HyperFrames 官方（HTML / CSS / SVG）
- 路线 B · Remotion 官方 Skills（React / TSX）
- 路线 C · Code2Video（Planner / Coder / Critic）

页面内容包含三路线简介、统一实验口径、核心指标（时长、体积、场景数、阶段耗时、文本与视觉 Token 分列）、三支成片、ffmpeg 静音检测与已落盘的视觉审稿记录。

## 在线访问

https://ffttdkx-078.github.io/LLM-/

## 目录

- `index.html` — 对比展示页
- `videos/` — 三支成片（A/B/C 各一支，1920×1080 / 30fps / H.264 yuv420p / AAC / faststart）

## 说明

- 数据来自 2026-12-01 的同一次运行记录，未做 Token 折算或补零。
- 视觉审稿中接口未返回 `reasoning_tokens` 字段，页面如实标注。
- 页面不包含任何推测性的底座选型结论。

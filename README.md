# 世界杯观赛看板

World Cup Match Dashboard

看懂赛程，追踪焦点，记录每一场高光时刻。

本项目是一个面向普通球迷、内容创作者、体育爱好者的世界杯赛事看板 Demo，用于展示赛事日程、比分观察、球队信息、小组积分、淘汰赛对阵、观赛笔记和内容素材管理。

> 本项目仅用于世界杯赛事日程展示、比分观察、球队信息整理、观赛笔记和内容素材管理，不涉及博彩，不提供投注建议，不预测比赛结果，不连接任何博彩或交易平台。

## 核心功能

- 首页总览 Dashboard：今日比赛、直播状态、焦点战、热门球队、观赛提醒和内容素材建议
- 赛程看板：日期、开球时间、阶段、球队、比分、状态、场馆、观看渠道、关注度和备注
- 今日比赛：当前时间、今日赛程、下一场倒计时、正在直播、已结束比分和社媒话题
- 球队信息：小组、世界排名、核心球员、教练、近期状态、历史成绩和关注理由
- 小组积分榜：支持切换小组，展示场次、胜平负、进失球、净胜球、积分和排名
- 淘汰赛对阵图：16强、8强、半决赛、决赛和冠军路径
- 比赛详情页：进球、红黄牌、关键事件、近期状态、赛前看点、赛后摘要和内容角度
- 内容素材库：热点标题、热点类型、适合平台、内容角度、推荐开头和配图建议
- 我的观赛笔记：记录观察、高光、复盘点、内容转化点和次日关注
- 学习中心：面向普通人的世界杯基础知识和内容创作方法

## 技术栈

- React
- TypeScript
- Vite
- Tailwind CSS-ready configuration
- Custom global stylesheet for the赛事中心视觉层
- lucide-react icons
- Mock Data first architecture

## 本地启动

先进入项目目录：

```bash
cd /Users/apple/Documents/Codex/2026-06-17/github-world-cup-match-dashboard-github
```

然后安装并启动：

```bash
npm install
npm run dev
```

构建：

```bash
npm run build
```

## 数据源说明

第一版默认使用 Mock 数据，所有数据放在 `src/data/`，并预留 `source` 字段，方便后续替换为真实 API。

Mock 数据文件：

- `src/data/matches.ts`
- `src/data/teams.ts`
- `src/data/standings.ts`
- `src/data/bracket.ts`
- `src/data/contentIdeas.ts`
- `src/data/notes.ts`
- `src/data/learning.ts`

后续 API 模式建议：

- 足球赛程 API：如 API-Football、SportMonks、SportsData.io 等
- 官方或授权来源：FIFA 官方数据、ESPN 数据、赛事授权数据
- 所有真实数据必须保留 `source`、更新时间和供应商说明
- 如需 API Key，应放入 `.env.local`，不要提交到 GitHub
- 不建议硬爬不稳定网页，不绕过网站协议

## Mock 数据说明

当前数据是为了跑通产品体验的示例数据，不代表真实赛果或真实球队信息。适合公开展示 UI、交互、数据结构和后续真实数据接入方式。

## 不涉及博彩声明

本项目不是赌球工具，不是预测下注工具，不是博彩工具。

本项目：

- 不涉及博彩
- 不涉及下注
- 不做输赢预测
- 不提供投注建议
- 不连接任何博彩平台
- 不保存用户隐私数据
- 不写入 Obsidian
- 不放到 OpenC

## 页面截图

当前 Demo 截图：

- 首页截图：![首页总览](outputs/home-dashboard.png)
- 赛程页截图：![赛程看板](outputs/schedule-board.png)
- 内容素材库截图：![内容素材库](outputs/content-library.png)

## 后续升级计划

- 接入真实赛事 API
- 增加数据刷新时间和来源追踪
- 增加多赛事支持
- 增加内容素材筛选和发布状态管理
- 增加本地导出功能
- 增加部署到 GitHub Pages / Vercel 的配置
- 增加更多学习中心卡片和普通球迷解释

## GitHub 仓库名建议

- `world-cup-dashboard`
- `ai-world-cup-match-dashboard`

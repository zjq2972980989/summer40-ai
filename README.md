# Summer40 AI 🏖️

> **AI 暑假成长助手**
> 
> 打开就知道今天做什么，不需要思考，跟着计划执行。

---

## 🌟 产品理念

**不要思考。执行。**

大多数学习 App 的问题是：打开之后给你一个空白画布，让你自己决定今天学什么。  
Summer40 AI 不一样——你打开，计划已经排好。

| 传统工具 | Summer40 AI |
|---------|-------------|
| 用户自己创建任务 | AI 自动生成任务 |
| 用户自己排时间 | AI 自动排时间 |
| 记录已完成内容 | 引导用户执行 |
| 统计历史数据 | 分析数据 + 优化未来计划 |

---

## ✨ 核心功能

| 功能 | 说明 |
|------|------|
| 🤖 **AI 智能排课** | 根据昨日完成度、整体进度，自动生成每日计划 |
| 💬 **自然语言调整** | "今天出去玩"→ AI 自动重新安排 |
| 📚 **学习管理** | 教资/Office/Python 分科进度 + 一键跳转 B站/粉笔 |
| 🏋️ **健身管理** | 动作库 + 组数/次数/重量记录 + 图片/GIF 指导 |
| 🍎 **饮食管理** | 三餐记录 + AI 饮食建议 + 喝水提醒 |
| 📊 **数据统计** | 日历热力图 + 趋势图 + 完成率 |
| ⏱️ **专注计时** | 番茄钟 + 任务关联 |
| 📱 **PWA 支持** | 可安装到桌面，体验接近 Native App |

---

## 🛠️ 技术栈

| 模块 | 选型 |
|------|------|
| 前端框架 | Next.js 14 (React) |
| UI | Tailwind CSS + shadcn/ui |
| 图标 | Lucide Icons |
| 图表 | Recharts |
| 数据库 | Supabase (PostgreSQL) |
| 认证 | Supabase Auth |
| AI | OpenAI API (GPT-4o) |
| 部署 | Vercel |
| PWA | next-pwa |

---

## 📁 项目结构

```
summer40-ai/
├── docs/                    # 完整开发文档（16份）
├── src/                     # 源代码
│   ├── app/                 # Next.js App Router 页面
│   ├── components/          # 组件库
│   ├── lib/                 # 工具函数与服务
│   ├── stores/              # 状态管理
│   ├── types/               # TypeScript 类型
│   └── hooks/               # 自定义 Hooks
├── supabase/                # 数据库迁移
├── public/                  # 静态资源
└── tests/                   # 测试
```

---

## 🚀 快速开始

```bash
# 1. 安装依赖
pnpm install

# 2. 配置环境变量
cp .env.local.example .env.local
# 编辑 .env.local 填入 Supabase 和 OpenAI 的密钥

# 3. 启动开发服务器
pnpm dev

# 4. 打开浏览器
# http://localhost:3000
```

---

## 📖 文档索引

| # | 文档 | 说明 |
|---|------|------|
| 01 | [Project Overview](docs/01_Project_Overview.md) | 项目概述与背景 |
| 02 | [PRD](docs/02_PRD.md) | 产品需求文档 |
| 03 | [User Flow](docs/03_UserFlow.md) | 用户流程图 |
| 04 | [IA](docs/04_IA.md) | 信息架构 |
| 05 | [UI Guideline](docs/05_UI_Guideline.md) | UI 设计规范 |
| 06 | [Database](docs/06_Database.md) | 数据库设计 |
| 07 | [API](docs/07_API.md) | API 接口设计 |
| 08 | [Frontend](docs/08_Frontend.md) | 前端架构 |
| 09 | [Backend](docs/09_Backend.md) | 后端架构 |
| 10 | [AI Module](docs/10_AI.md) | AI 模块设计 |
| 11 | [Components](docs/11_Components.md) | 组件库规范 |
| 12 | [Development Standards](docs/12_Development_Standards.md) | 开发规范 |
| 13 | [Git Standards](docs/13_Git_Standards.md) | Git 规范 |
| 14 | [Roadmap](docs/14_Roadmap.md) | 开发路线图 |
| 15 | [Codex Guide](docs/15_Codex_Guide.md) | Codex 开发指南 |

---

## 📅 开发路线

```
v0.1 ─── v0.2 ─── v1.0 ─── v2.0
今日     1周后    40天后   Q4 2026
```

- **v0.1** (1-2天): MVP — 登录/首页/计划/专注/AI对话/本地存储
- **v0.2** (1周): Supabase云同步/统计/学习/健身/饮食/PWA
- **v1.0** (暑假): AI每日总结/学情分析/动作库/完整功能
- **v2.0** (Q4): 考研/四六级/多用户模式

---

## 📄 许可证

MIT

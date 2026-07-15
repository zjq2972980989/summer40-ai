# Summer40 AI — Git 规范

> 版本：v1.0 | 最后更新：2026-07-16  
> 适用：Summer40 AI 全生命周期开发

---

## 目录

1. [分支模型](#1-分支模型)
2. [分支命名规范](#2-分支命名规范)
3. [Commit 规范](#3-commit-规范)
4. [Pull Request 规范](#4-pull-request-规范)
5. [代码审查规范](#5-代码审查规范)
6. [版本管理](#6-版本管理)
7. [Git 工作流最佳实践](#7-git-工作流最佳实践)
8. [附录：常用命令速查](#8-附录常用命令速查)

---

## 1. 分支模型

采用 **Git Flow** 简化版，适配单人/小团队开发。

### 1.1 分支总览

```
main           ─── ● ─── ● ─── ● ───→ (生产环境)
                   │     │     │
develop         ─── ● ─── ● ─── ● ───→ (开发集成)
                   │     │     │
feature/*       ─── ● ─── ● ──┘
fix/*           ─── ● ──┘
release/*       ────────────── ● ──┐
hotfix/*        ─── ● ────────────────┘
```

### 1.2 分支说明

| 分支 | 来源 | 合并到 | 说明 |
|------|------|--------|------|
| `main` | — | — | 生产分支，只接受来自 `release` 或 `hotfix` 的合并，必须保护 |
| `develop` | `main` | `main` (通过 release) | 开发主分支，功能分支从此拉出，合并回此 |
| `feature/*` | `develop` | `develop` | 新功能开发 |
| `fix/*` | `develop` | `develop` | 日常 Bug 修复 |
| `release/*` | `develop` | `main` + `develop` | 发布准备，仅修 bug 和更新文档 |
| `hotfix/*` | `main` | `main` + `develop` | 生产环境紧急修复 |

### 1.3 单人开发简化建议

当只有一个人开发时，可简化流程：

- 日常开发在 `develop` 分支直接提交（小改动时）。
- 较大功能仍开 `feature/*` 分支。
- `main` 始终保护（不能直接 push），通过 PR 合并。

---

## 2. 分支命名规范

### 2.1 Feature 分支

```
feature/<简短描述>
feature/<issue-id>-<简短描述>
```

示例：

```
feature/ai-chat
feature/42-study-plan-export
feature/focus-timer-pomodoro
```

### 2.2 Fix 分支

```
fix/<简短描述>
fix/<issue-id>-<简短描述>
```

示例：

```
fix/login-redirect
fix/87-timer-off-by-one
fix/supabase-connection-pool
```

### 2.3 Release 分支

```
release/<版本号>
```

示例：

```
release/v0.1.0
release/v0.2.0
```

### 2.4 Hotfix 分支

```
hotfix/<简短描述>
hotfix/<issue-id>-<简短描述>
```

示例：

```
hotfix/critical-auth-bypass
hotfix/103-production-crash
```

---

## 3. Commit 规范

采用 **Conventional Commits** 规范，使提交历史清晰、可自动生成 CHANGELOG。

### 3.1 提交格式

```
<type>(<scope>): <subject>

<body>

<footer>
```

### 3.2 Type 类型

| Type | 说明 | 是否出现在 CHANGELOG |
|------|------|---------------------|
| `feat` | 新功能 | ✅ |
| `fix` | Bug 修复 | ✅ |
| `chore` | 构建、依赖、工具等杂项 | ❌ |
| `docs` | 文档变更 | ❌ （重要时 ✅） |
| `refactor` | 重构（既不修复 bug 也不增加功能） | ❌ |
| `style` | 代码格式调整（非语义变更） | ❌ |
| `test` | 测试相关 | ❌ |
| `perf` | 性能优化 | ✅ |
| `ci` | CI/CD 配置变更 | ❌ |

### 3.3 Scope 范围

| Scope | 说明 |
|-------|------|
| `auth` | 认证模块 |
| `plan` | 学习计划 |
| `timer` | 专注计时器 |
| `chat` | AI 对话 |
| `study` | 学习记录 |
| `fitness` | 健身模块 |
| `diet` | 饮食模块 |
| `stats` | 统计面板 |
| `pwa` | PWA 相关 |
| `supabase` | 数据库/后端 |
| `ui` | UI 组件 |
| *留空* | 影响多个模块的变更 |

### 3.4 提交示例

```bash
# ✅ 好的提交
git commit -m "feat(plan): 添加学习计划拖拽排序功能"

git commit -m "fix(timer): 修复专注计时器在后台标签页暂停的问题

当浏览器标签页进入后台时，setInterval 会被浏览器节流。
改用 Date.now() 差值计算来解决此问题。

Closes #87"

git commit -m "docs: 更新 README 安装说明"

git commit -m "refactor(chat): 提取 AI 对话 Hook 为 useAIChat"

git commit -m "chore: 升级 Next.js 到 14.2.0"

# ❌ 不好的提交
git commit -m "fix bug"
git commit -m "更新了一些内容"
git commit -m "wip"
```

### 3.5 提交最佳实践

- **原子提交**：一个提交只做一件事，逻辑完整。
- **小步提交**：不要攒十几个文件的修改一次提交。
- **写清楚 subject**：不超过 50 字符，首字母小写，不加句号。
- **必要时写 body**：说明为什么做这个改动，而不是做了什么。
- **关联 Issue**：用 `Closes #42`、`Refs #87` 关联。

```bash
# 提交时关联 Issue
git commit -m "feat(chat): 添加流式对话支持

使用 OpenAI 的 streaming API 实现打字机效果。
添加 abort controller 支持中断请求。

Closes #42"
```

---

## 4. Pull Request 规范

### 4.1 PR 模板

```markdown
## 描述

<!-- 请简要描述此 PR 的内容和动机 -->

## 类型

- [ ] feat: 新功能
- [ ] fix: Bug 修复
- [ ] refactor: 重构
- [ ] docs: 文档
- [ ] chore: 杂项

## 关联 Issue

Closes #<issue-number>

## 变更内容

- [ ] 变更 1
- [ ] 变更 2
- [ ] 变更 3

## 测试

- [ ] 本地运行正常
- [ ] 新增/更新了测试
- [ ] 兼容性检查通过（Chrome / Safari / 移动端）

## 截图

<!-- 如果涉及 UI 改动，请附上截图 -->

## 额外说明

<!-- 任何需要 reviewer 注意的地方 -->
```

### 4.2 PR 创建流程

1. 从 `develop` 拉出功能分支。
2. 完成开发后，提交代码并 push 到远程。
3. 创建 PR，目标分支为 `develop`。
4. 填写 PR 模板。
5. 自审查（Self-review）后再请求审查。

### 4.3 PR 合并策略

| 场景 | 合并方式 | Git 命令 |
|------|----------|----------|
| Feature 分支 | Squash & Merge | `git merge --squash feature/xxx` |
| Release 分支 | Create a Merge Commit | `git merge --no-ff release/v0.1.0` |
| Hotfix 分支 | Create a Merge Commit | `git merge --no-ff hotfix/xxx` |

---

## 5. 代码审查规范

### 5.1 审查清单

| 类别 | 检查项 |
|------|--------|
| 功能正确性 | 代码是否实现了预期功能？ |
| 边界条件 | 空状态、错误状态、极端输入是否处理？ |
| 类型安全 | 是否有 `any` 类型？类型定义是否完整？ |
| 错误处理 | 所有异常路径是否有 try-catch？用户是否看到友好提示？ |
| 性能 | 有无不必要的 re-render？有无大计算量未缓存？ |
| 安全性 | 用户输入是否 sanitize？有无 SQL 注入/SQLi？ |
| 可维护性 | 组件是否单一职责？命名是否自描述？ |
| 代码风格 | 是否符合本项目规范？ |

### 5.2 审查流程

```
提交者创建 PR
     │
     ▼
自审查（Self-review）← 修复问题
     │
     ▼
请求审查（单人项目：自己审查或搁置一晚再看）
     │
     ▼
审查反馈
     │
     ├── 无问题 → 批准 ✅
     ├── 小问题 → 批准 + 附注
     └── 大问题 → 请求变更 ❌ → 修改后重新审查
     │
     ▼
合并 PR
```

### 5.3 单人项目审查建议

对于单人开发的 Summer40 AI：

- **搁置一晚再审查**：写完功能后，第二天以全新视角审查自己的代码。
- **使用 git diff 审查**：合并前仔细阅读 `git diff develop...feature/xxx`。
- **运行完整测试**：合并前确保所有测试通过。
- **保持小 PR**：每个 PR 控制在 200 行以内，便于审查。

---

## 6. 版本管理

采用 **Semantic Versioning（语义化版本控制）**。

### 6.1 版本格式

```
主版本号.次版本号.修订号
   ↑       ↑       ↑
   │       │       └── 修订号：向下兼容的 bug 修复
   │       └────────── 次版本号：向下兼容的新功能
   └────────────────── 主版本号：不兼容的 API 变更
```

### 6.2 版本号与 Git Tag

```bash
# 创建并推送 tag
git tag -a v0.1.0 -m "v0.1.0 - MVP 版本"
git push origin v0.1.0
```

### 6.3 CHANGELOG 生成

```markdown
# Changelog

## [v0.2.0] - 2026-07-23

### 新增
- feat(plan): 学习计划 CRUD 操作
- feat(timer): 番茄钟专注计时器
- feat(chat): AI 每日总结对话

### 修复
- fix(timer): 后台标签页计时不准
- fix(auth): 登录页面跳转循环

### 变更
- refactor(plan): 改为使用 Supabase 存储
- chore: 升级 Next.js 14.2.0
```

---

## 7. Git 工作流最佳实践

### 7.1 日常开发流程

```bash
# 1. 同步 develop
git checkout develop
git pull origin develop

# 2. 创建功能分支
git checkout -b feature/ai-chat

# 3. 日常开发，原子提交
git add src/components/ai-chat/
git commit -m "feat(chat): 添加 AI 对话消息列表"

git add src/hooks/use-ai-chat.ts
git commit -m "feat(chat): 添加 useAIChat Hook"

# 4. 同步 develop 最新代码（避免冲突）
git fetch origin
git rebase origin/develop

# 5. 推送分支
git push origin feature/ai-chat

# 6. 创建 PR → 审查 → 合并
```

### 7.2 冲突解决

```bash
# 变基时解决冲突
git rebase origin/develop
# 解决冲突后
git add <resolved-file>
git rebase --continue
# 如果变基过程出问题
git rebase --abort
```

### 7.3 紧急 Hotfix

```bash
# 1. 从 main 拉出 hotfix 分支
git checkout main
git pull origin main
git checkout -b hotfix/critical-auth-bug

# 2. 修复、提交
git commit -m "fix(auth): 修复 JWT token 验证绕过漏洞"

# 3. 分别合并到 main 和 develop
git checkout main
git merge --no-ff hotfix/critical-auth-bug
git tag -a v0.1.1 -m "v0.1.1 - Auth hotfix"

git checkout develop
git merge --no-ff hotfix/critical-auth-bug
```

### 7.4 .gitignore 配置

```gitignore
# 依赖
node_modules/
.pnp/

# 构建
.next/
out/

# 环境变量
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# IDE
.vscode/
.idea/
*.swp
*.swo

# macOS
.DS_Store

# 日志
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# 测试覆盖率
coverage/

# Supabase
supabase/.temp
```

---

## 8. 附录：常用命令速查

| 场景 | 命令 |
|------|------|
| 开始新功能 | `git checkout -b feature/xxx develop` |
| 同步分支 | `git rebase origin/develop` |
| 修改上次 commit | `git commit --amend` |
| 撤销暂存 | `git restore --staged <file>` |
| 丢弃未暂存更改 | `git restore <file>` |
| 查看分支图 | `git log --graph --oneline --all` |
| 暂存工作区 | `git stash` / `git stash pop` |
| 交互式变基 | `git rebase -i HEAD~3` |
| Cherry-pick | `git cherry-pick <commit-hash>` |

---

> 本文档将随项目迭代持续更新。

# Summer40 AI — 部署指南

> 🚀 从零开始，把这个项目部署到互联网上，让你能在手机上使用

---

## 📋 你需要准备的东西

| 资源 | 费用 | 用途 |
|------|------|------|
| GitHub 账号 | 免费 | 存放代码 |
| Vercel 账号 | 免费 | 托管网站 |
| Supabase 账号 | 免费 | 数据库 + 登录 + 存储 |
| OpenAI API Key | 付费（按量） | AI 功能 |

---

## 第一步：把代码上传到 GitHub

```bash
# 在项目目录下执行
cd summer40-ai

# 初始化 Git
git init
git add .
git commit -m "feat: init Summer40 AI project"

# 在 GitHub 创建新仓库（不要勾选 README/LICENSE/.gitignore）
# 然后推送
git remote add origin https://github.com/你的用户名/summer40-ai.git
git branch -M main
git push -u origin main
```

---

## 第二步：创建 Supabase 数据库

1. 打开 https://supabase.com → **Start your project**
2. 填写项目名称：`summer40-ai`
3. 设置数据库密码（**保存好！**）
4. 选择区域：推荐 **Singapore**（亚太，国内访问相对快）
5. 等待 1-2 分钟创建完成

### 配置数据库表

在 Supabase 的 **SQL Editor** 中：
1. 打开 `supabase/migrations/001_initial_schema.sql`
2. 复制全部内容
3. 粘贴到 SQL Editor → **Run**
4. 等待所有表创建完成

### 可选：导入示例数据

1. 打开 `supabase/seed.sql`
2. 复制并运行
3. 这会创建一个测试用户和 7 天的示例计划

### 配置认证

1. 在 Supabase → **Authentication** → **Providers**
2. 确保 **Email** 已启用
3. （可选）配置 **Apple** 和 **Google** 登录

---

## 第三步：获取密钥

### 从 Supabase 获取

| 密钥 | 位置 | 用途 |
|------|------|------|
| `NEXT_PUBLIC_SUPABASE_URL` | 项目设置 → API → Project URL | 连接数据库 |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | 项目设置 → API → anon public key | 匿名访问 |

### 从 OpenAI 获取

1. 打开 https://platform.openai.com/api-keys
2. 点击 **Create new secret key**
3. 复制密钥

---

## 第四步：部署到 Vercel

1. 打开 https://vercel.com → **Add New** → **Project**
2. 选择 GitHub 仓库 `summer40-ai`
3. 在 **Environment Variables** 中添加：

| 变量名 | 值 |
|-------|-----|
| `NEXT_PUBLIC_SUPABASE_URL` | 你的 Supabase URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | 你的 Supabase anon key |
| `OPENAI_API_KEY` | 你的 OpenAI API Key |

4. 保持其他设置默认
5. 点击 **Deploy**

### 等待 2-3 分钟

部署完成后，Vercel 会给你一个网址，例如：

```
https://summer40-ai.vercel.app
```

---

## 第五步：在手机上使用（PWA）

1. 用 **Safari** 打开你的 Vercel 网址
2. 点击底部的 **分享按钮**（方框箭头）
3. 向下滑动，选择 **添加到主屏幕**
4. 点击右上角 **添加**

现在你的手机上会有一个 Summer40 图标，点击打开就像 Native App 一样。

---

## 💰 费用预估

| 服务 | 免费额度 | 预计月费 |
|------|---------|---------|
| Vercel | 100GB 带宽/月 | 免费 ✅ |
| Supabase | 500MB 数据库/月 | 免费 ✅ |
| OpenAI API | 无免费额度 | 约 $2-5/月（个人使用） |

**总计：约 ¥15-35/月**（主要是 OpenAI API 费用）

---

## 🔧 后续维护

### 更新代码

```bash
# 修改代码后
git add .
git commit -m "feat: add new feature"
git push

# Vercel 会自动重新部署
```

### 查看错误日志

- Vercel Dashboard → 你的项目 → **Logs**
- Supabase Dashboard → **Logs**

---

## ❓ 常见问题

### Q: 国内访问 Vercel 慢怎么办？
A: Vercel 在国内有 Edge Network，通常速度可以接受。如果慢，可以考虑：
- 配置自定义域名 + 国内 CDN
- 或使用 Vercel 的中国合作伙伴

### Q: OpenAI API 国内访问不了？
A: 需要配置代理。在 Vercel 的 `vercel.json` 中：
```json
{
  "functions": {
    "api/ai/*.ts": {
      "maxDuration": 30
    }
  }
}
```

### Q: 数据会丢吗？
A: Supabase 每天自动备份，数据安全。

### Q: 最多能支持多少用户？
A: Supabase 免费版支持 50000 条记录，个人使用完全足够。

---

## ✅ 部署检查清单

- [ ] GitHub 仓库已创建并推送
- [ ] Supabase 项目已创建
- [ ] 数据库表已创建（运行 migration SQL）
- [ ] Email 认证已启用
- [ ] OpenAI API Key 已获取
- [ ] Vercel 项目已部署
- [ ] 环境变量已配置
- [ ] PWA 已添加到手机桌面

---

**部署完成！你可以在任何设备上使用 Summer40 AI 了 🎉**

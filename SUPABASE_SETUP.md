# Supabase 数据库设置指南

本指南帮助你将 StarkSip 项目的数据库迁移到 Supabase PostgreSQL。

## 📋 前提条件

- Supabase 账号（免费）
- 项目已安装依赖

## 🚀 快速开始

### 1. 创建 Supabase 项目

1. 访问 https://supabase.com/
2. 点击 **"New Project"**
3. 选择组织（或创建新组织）
4. 填写项目信息：
   - **Name**: starksip-db（或你喜欢的名字）
   - **Database Password**: 设置一个强密码（**请记住这个密码！**）
   - **Region**: 选择离你最近的区域
   - **Pricing Plan**: Free（免费层足够开发使用）
5. 点击 **"Create new project"**
6. 等待 2-3 分钟，数据库初始化完成

### 2. 获取数据库连接 URL

#### 方式一：使用 Connection Pooling（推荐）

1. 在 Supabase Dashboard，点击左侧 **"Project Settings"** (⚙️ 图标)
2. 点击 **"Database"**
3. 滚动到 **"Connection string"** 部分
4. 选择 **"Connection pooling"** 标签
5. 选择模式：**"Transaction"**
6. 复制显示的 URI，类似：
   ```
   postgresql://postgres.xxxxx:[YOUR-PASSWORD]@aws-0-us-east-1.pooler.supabase.com:6543/postgres
   ```
7. 将 `[YOUR-PASSWORD]` 替换为你在步骤 1 设置的数据库密码

#### 方式二：获取直连 URL（用于迁移）

1. 同样在 **"Connection string"** 部分
2. 选择 **"URI"** 标签
3. 复制显示的 URI，类似：
   ```
   postgresql://postgres.xxxxx:[YOUR-PASSWORD]@db.xxxxx.supabase.co:5432/postgres
   ```
4. 替换密码

### 3. 更新 .env 文件

**重要**：不要修改 `.env` 文件，而是创建 `.env.local`：

```bash
# 在项目根目录
cp env.template .env.local
```

然后编辑 `.env.local`，添加以下内容：

```bash
# Database (Supabase)
DATABASE_URL="postgresql://postgres.xxxxx:[YOUR-PASSWORD]@aws-0-us-east-1.pooler.supabase.com:6543/postgres?pgbouncer=true&connection_limit=1"
DIRECT_URL="postgresql://postgres.xxxxx:[YOUR-PASSWORD]@db.xxxxx.supabase.co:5432/postgres"

# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up

# Chipi SDK
NEXT_PUBLIC_CHIPI_API_KEY=your_chipi_api_key
CHIPI_SECRET_KEY=your_chipi_secret_key

# Starknet
NEXT_PUBLIC_RPC_URL=https://starknet-sepolia.g.alchemy.com/v2/your_api_key
NEXT_PUBLIC_NETWORK=sepolia
NEXT_PUBLIC_STARKSIP_CONTRACT_ADDRESS=0x0

# Application
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Token Addresses (Starknet Sepolia)
NEXT_PUBLIC_USDC_ADDRESS=0x053c91253bc9682c04929ca02ed00b3e423f6710d2ee7e0d5ebb06f3ecf368a8
NEXT_PUBLIC_ETH_ADDRESS=0x049d36570d4e46f48e99674bd3fcc84644ddd6b96f7c741b1562b82f9e004dc7
NEXT_PUBLIC_STRK_ADDRESS=0x04718f5a0fc34cc1af16a1cdee98ffb20c31f5cd61d6ab07201858f4287c938d
```

**注意事项：**

- 将 `[YOUR-PASSWORD]` 替换为你的实际密码
- 将 `xxxxx` 替换为你的项目 ID
- `DATABASE_URL` 末尾添加 `?pgbouncer=true&connection_limit=1` 用于连接池优化

### 4. 运行数据库迁移

```bash
# 1. 生成 Prisma Client
pnpm db:generate

# 2. 运行迁移（这会在 Supabase 创建表）
pnpm db:migrate

# 输入迁移名称，例如：init
```

### 5. 验证数据库

#### 方式一：使用 Prisma Studio
```bash
pnpm db:studio
```

浏览器会自动打开 http://localhost:5555，你可以看到：
- ✅ users 表
- ✅ tips 表
- ✅ receipts 表

#### 方式二：在 Supabase Dashboard 查看

1. 在 Supabase Dashboard，点击左侧 **"Table Editor"**
2. 你应该能看到创建的表：
   - `users`
   - `tips`
   - `receipts`
   - `_prisma_migrations`（Prisma 自动创建）

## ✅ 完成！

现在你的项目已连接到 Supabase PostgreSQL。

### 启动项目

```bash
pnpm dev
```

访问 http://localhost:3000

## 🔧 常见问题

### Q: 迁移失败，显示 "Connection refused"
**A:** 检查：
1. 数据库密码是否正确
2. 是否替换了所有 `[YOUR-PASSWORD]` 和 `xxxxx`
3. Supabase 项目是否已完全初始化（等待 2-3 分钟）

### Q: 连接超时
**A:** 
1. 检查网络连接
2. 尝试使用直连 URL：
   ```bash
   DATABASE_URL="postgresql://postgres.xxxxx:[PASSWORD]@db.xxxxx.supabase.co:5432/postgres"
   ```

### Q: "relation does not exist" 错误
**A:** 表还未创建，运行：
```bash
pnpm db:migrate
```

### Q: 如何重置数据库？
**A:** 
```bash
# 方法一：重置迁移
pnpm prisma migrate reset

# 方法二：在 Supabase Dashboard 手动删除表
# Table Editor → 选择表 → 右键 → Delete
```

## 📊 Supabase 免费层限制

- ✅ 500 MB 数据库存储
- ✅ 无限 API 请求
- ✅ 50 GB 带宽/月
- ✅ 2 个并发连接（pooler）

对于开发和小规模使用完全足够！

## 🔐 安全建议

1. **不要提交** `.env.local` 到 Git
2. 使用强密码
3. 生产环境使用环境变量管理服务
4. 定期备份数据库

## 📚 相关资源

- Supabase 文档: https://supabase.com/docs
- Prisma + Supabase: https://www.prisma.io/docs/guides/database/supabase
- StarkSip 文档: 查看项目根目录的 README.md

## 🆘 需要帮助？

如遇问题，请：
1. 查看 Supabase Dashboard 的日志
2. 检查 `.env.local` 配置
3. 提交 GitHub Issue

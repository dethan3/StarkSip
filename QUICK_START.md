# StarkSip 快速开始指南

## 前置准备

在开始之前，请确保你已经准备好以下账号和服务：

### 1. Clerk 账号配置

1. 访问 [Clerk Dashboard](https://dashboard.clerk.com/)
2. 创建新应用
3. 启用以下登录方式：
   - Email
   - Google
   - GitHub (可选)
4. 获取 API Keys：
   - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
   - `CLERK_SECRET_KEY`

### 2. Chipi SDK 配置

1. 访问 [ChipiPay](https://chipipay.com/) 申请 API 访问
2. 获取 API Keys：
   - `NEXT_PUBLIC_CHIPI_API_KEY`
   - `CHIPI_SECRET_KEY`

### 3. 数据库配置

**选项 A: 本地 PostgreSQL**
```bash
# 安装 PostgreSQL (macOS)
brew install postgresql@14
brew services start postgresql@14

# 创建数据库
createdb starksip
```

**选项 B: 云数据库**
- [Supabase](https://supabase.com/) (免费层)
- [Railway](https://railway.app/) (免费层)
- [Neon](https://neon.tech/) (免费层)

### 4. Starknet RPC 节点

**推荐选项：**
- [Alchemy Starknet](https://www.alchemy.com/starknet)
- [Infura Starknet](https://www.infura.io/)

## 安装步骤

### 1. 克隆项目
```bash
git clone <your-repo-url>
cd starksip
```

### 2. 安装依赖
```bash
pnpm install
```

### 3. 配置环境变量
```bash
# 复制模板文件
cp env.template .env.local

# 编辑 .env.local，填入你的实际配置
nano .env.local
```

必填环境变量：
```env
# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_xxxxx
CLERK_SECRET_KEY=sk_test_xxxxx

# Chipi
NEXT_PUBLIC_CHIPI_API_KEY=your_chipi_key
CHIPI_SECRET_KEY=your_chipi_secret

# Database
DATABASE_URL="postgresql://user:password@localhost:5432/starksip"

# Starknet
NEXT_PUBLIC_RPC_URL=https://starknet-sepolia.g.alchemy.com/v2/YOUR_KEY
NEXT_PUBLIC_NETWORK=sepolia

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. 初始化数据库
```bash
# 生成 Prisma Client
pnpm prisma generate

# 创建数据库表
pnpm prisma migrate dev --name init

# (可选) 查看数据库
pnpm prisma studio
```

### 5. 启动开发服务器
```bash
pnpm dev
```

访问 http://localhost:3000

## 测试流程

### 创建创作者账号

1. 访问 http://localhost:3000
2. 点击 "Become a Creator"
3. 使用邮箱/Google/GitHub 登录
4. 设置用户名（如 `testcreator`）
5. 完成后进入 Dashboard

### 测试支付流程

1. 打开新的无痕窗口
2. 访问 `http://localhost:3000/@testcreator`
3. 选择金额和代币
4. 输入留言（可选）
5. 输入加密密钥（用于钱包加密，测试时可用任意密码）
6. 点击 "Send Tip"

### 验证收据

1. 获取收据页面的 Invoice ID
2. 访问 http://localhost:3000/verify
3. 输入 Invoice ID
4. 查看验证结果

## 常见问题

### Q: Prisma 迁移失败
**A:** 确保 PostgreSQL 正在运行，并且 DATABASE_URL 正确配置。

### Q: Clerk 登录失败
**A:** 检查：
1. 环境变量是否正确
2. Clerk Dashboard 中是否启用了相应的登录方式
3. 回调 URL 是否配置为 `http://localhost:3000`

### Q: Chipi 钱包创建失败
**A:** 确认：
1. API Key 是否有效
2. 是否有网络连接
3. 查看浏览器控制台的错误信息

### Q: 转账失败
**A:** 可能原因：
1. 加密密钥错误
2. 钱包余额不足（测试网需要先领取测试币）
3. RPC 节点问题

## 获取测试币

在 Starknet Sepolia 测试网上测试需要测试币：

1. **ETH Sepolia**: https://sepoliafaucet.com/
2. **STRK Sepolia**: https://starknet-faucet.vercel.app/
3. **USDC Sepolia**: 需要在测试网 swap 或使用特定的 faucet

## 下一步

- 阅读 [PRD.md](./PRD.md) 了解完整的产品需求
- 查看 [DEVELOPMENT.md](./DEVELOPMENT.md) 了解开发进度
- 部署智能合约到 Sepolia 测试网
- 集成链上事件监听
- 优化 UI/UX

## 需要帮助？

- GitHub Issues: [提交问题](https://github.com/yourusername/starksip/issues)
- 文档: 查看项目根目录的 README.md
- Chipi SDK: https://docs.chipipay.com
- Starknet: https://docs.starknet.io

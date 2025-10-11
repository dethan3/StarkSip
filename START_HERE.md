# 🚀 StarkSip - 从这里开始

欢迎来到 StarkSip 项目！这是一个完整的快速启动指南。

## 📖 项目简介

**StarkSip** 是一个基于 Starknet 的 Web3 创作者支持平台。创作者可以通过一行 README 链接接收零门槛、免 Gas 的加密货币小额赞助。

**核心特性：**
- 🔐 社交登录（Email/Google/GitHub）
- 💳 零 Gas 费支付（Chipi Paymaster）
- 👛 自动创建隐形钱包
- 🧾 可验证的链上收据
- ⚡ 支持 USDC、ETH、STRK

---

## 🎯 项目状态

**当前版本**: v0.1.0 (MVP)  
**完成度**: ~85%

### ✅ 已完成
- 完整的前端应用（Next.js 15 + TypeScript）
- 用户认证系统（Clerk）
- 数据库设计（PostgreSQL + Prisma）
- Chipi SDK 集成
- 创作者 Dashboard
- 支付流程 UI
- 收据验证系统

### ⏳ 待完成
- 智能合约部署
- 真实链上交易
- 退款功能
- 测试覆盖

---

## 📁 重要文档

在开始之前，请先阅读这些文档：

1. **[README.md](./README.md)** - 项目总览和技术栈
2. **[QUICK_START.md](./QUICK_START.md)** - 详细的设置指南
3. **[PRD.md](./PRD.md)** - 完整的产品需求文档
4. **[DEVELOPMENT.md](./DEVELOPMENT.md)** - 开发进度追踪
5. **[NEXT_STEPS.md](./NEXT_STEPS.md)** - 下一步开发任务
6. **[PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)** - 项目技术总结
7. **[COMPLETED.md](./COMPLETED.md)** - 已完成功能清单

---

## ⚡ 5 分钟快速开始

### 前置要求
```bash
✅ Node.js 18+
✅ pnpm
✅ PostgreSQL
✅ Clerk 账号
✅ Chipi API 访问
```

### 步骤 1: 克隆和安装
```bash
# 克隆项目（如果还没有）
git clone <your-repo-url>
cd starksip

# 运行自动设置脚本
chmod +x scripts/setup.sh
./scripts/setup.sh
```

### 步骤 2: 配置环境变量
```bash
# 编辑 .env.local
nano .env.local

# 必填项（从模板复制）：
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_xxxxx
CLERK_SECRET_KEY=sk_test_xxxxx
NEXT_PUBLIC_CHIPI_API_KEY=your_key
DATABASE_URL=postgresql://...
NEXT_PUBLIC_RPC_URL=https://starknet-sepolia...
```

### 步骤 3: 初始化数据库
```bash
# 生成 Prisma Client
pnpm db:generate

# 运行迁移
pnpm db:migrate

# (可选) 打开 Prisma Studio 查看数据库
pnpm db:studio
```

### 步骤 4: 启动开发服务器
```bash
pnpm dev
```

访问 **http://localhost:3000** 🎉

---

## 🧪 测试功能

### 1. 创建创作者账号
1. 访问 http://localhost:3000
2. 点击 "Get Started"
3. 使用邮箱/Google/GitHub 登录
4. 设置用户名（如 `testcreator`）
5. 完成后自动跳转到 Dashboard

### 2. 查看 Dashboard
- 查看统计数据
- 复制你的页面链接
- 复制 README Badge 代码

### 3. 测试支付流程（演示）
1. 打开新的无痕窗口
2. 访问 `http://localhost:3000/@testcreator`
3. 查看创作者页面
4. 填写金额和留言
5. 输入加密密钥（任意密码，用于测试）
6. 点击 "Send Tip"

**注意**: 当前支付只是 UI 演示，真实的链上交易需要部署智能合约。

### 4. 验证功能
1. 访问 http://localhost:3000/verify
2. 查看验证页面 UI

---

## 📂 项目结构一览

```
starksip/
├── 📄 文档 (你正在读的)
│   ├── START_HERE.md          ← 你在这里
│   ├── README.md
│   ├── QUICK_START.md
│   ├── NEXT_STEPS.md
│   └── ...
├── 🔧 配置
│   ├── .env.local             ← 需要你配置
│   ├── package.json
│   ├── tsconfig.json
│   └── tailwind.config.ts
├── 🗄️ 数据库
│   └── prisma/
│       └── schema.prisma      ← 数据库模型
├── 💻 源代码
│   └── src/
│       ├── app/               ← Next.js 页面
│       ├── components/        ← React 组件
│       ├── hooks/             ← 自定义 Hooks
│       ├── lib/               ← 工具函数
│       └── types/             ← TypeScript 类型
├── 🔗 智能合约
│   └── contracts/
│       └── StarkSipCore.cairo ← Cairo 合约
└── 📜 脚本
    └── scripts/
        └── setup.sh           ← 自动设置
```

---

## 🎨 技术栈

### 前端
- **Next.js 15** - React 框架
- **TypeScript** - 类型安全
- **TailwindCSS** - 样式
- **shadcn/ui** - UI 组件

### 认证 & 支付
- **Clerk** - 用户认证
- **Chipi SDK** - 支付和钱包

### 数据库
- **PostgreSQL** - 数据存储
- **Prisma** - ORM

### 区块链
- **Starknet** - Layer 2
- **Cairo** - 智能合约语言

---

## 🔑 获取 API Keys

### 1. Clerk (认证)
1. 访问 https://dashboard.clerk.com/
2. 点击 "Add application"
3. 启用 Email、Google、GitHub
4. 复制 Publishable Key 和 Secret Key
5. 在 "Paths" 中设置：
   - Sign-in URL: `/sign-in`
   - Sign-up URL: `/sign-up`
   - After sign-in: `/dashboard`

### 2. Chipi (支付)
1. 访问 https://chipipay.com/
2. 申请 API 访问
3. 获取 API Key 和 Secret

### 3. Alchemy (Starknet RPC)
1. 访问 https://www.alchemy.com/
2. 创建账号
3. 创建 Starknet Sepolia 项目
4. 复制 RPC URL

---

## 📊 开发命令

```bash
# 开发
pnpm dev              # 启动开发服务器
pnpm build            # 构建生产版本
pnpm start            # 启动生产服务器

# 数据库
pnpm db:generate      # 生成 Prisma Client
pnpm db:migrate       # 运行迁移
pnpm db:push          # 推送 schema 到数据库
pnpm db:studio        # 打开 Prisma Studio

# 代码质量
pnpm lint             # 运行 ESLint
```

---

## ❓ 常见问题

### Q: 项目无法启动
**A:** 检查：
1. 是否运行了 `pnpm install`
2. `.env.local` 是否配置正确
3. PostgreSQL 是否运行
4. 是否运行了 `pnpm db:migrate`

### Q: 登录失败
**A:** 
1. 确认 Clerk API Keys 正确
2. 检查 Clerk Dashboard 中的登录方式是否启用
3. 查看浏览器控制台错误

### Q: 数据库连接失败
**A:**
1. 确认 PostgreSQL 正在运行
2. 检查 `DATABASE_URL` 格式
3. 测试连接：`pnpm db:studio`

### Q: Chipi SDK 错误
**A:**
1. 确认 API Key 有效
2. 检查网络连接
3. 查看浏览器控制台详细错误

---

## 🚦 下一步做什么？

根据你的目标选择：

### 🎯 如果你想快速体验
1. ✅ 完成上面的"5 分钟快速开始"
2. ✅ 测试创建账号和 Dashboard
3. ✅ 查看创作者页面
4. 📖 阅读 [PRD.md](./PRD.md) 了解完整功能

### 💻 如果你想继续开发
1. ✅ 完成环境配置
2. 📖 阅读 [NEXT_STEPS.md](./NEXT_STEPS.md)
3. 🔨 开始开发智能合约
4. 🧪 添加测试覆盖

### 🚀 如果你想部署上线
1. ✅ 完成智能合约开发
2. 🔗 部署合约到 Sepolia
3. 🌐 部署前端到 Vercel
4. 🗄️ 设置生产数据库

---

## 📞 需要帮助？

- 📖 查看文档：项目根目录的所有 `.md` 文件
- 🐛 报告问题：GitHub Issues
- 💬 讨论：GitHub Discussions
- 📧 联系：support@starksip.xyz

---

## 🎉 贡献

欢迎贡献！请查看 [README.md](./README.md) 了解贡献指南。

---

## 📝 检查清单

使用这个清单跟踪你的进度：

### 环境设置
- [ ] 安装了 Node.js 和 pnpm
- [ ] 克隆了项目
- [ ] 运行了 `pnpm install`
- [ ] 配置了 `.env.local`
- [ ] 运行了数据库迁移

### 账号设置
- [ ] 创建了 Clerk 账号
- [ ] 获取了 Clerk API Keys
- [ ] 创建了 Chipi 账号
- [ ] 获取了 Chipi API Keys
- [ ] 设置了 Starknet RPC

### 功能测试
- [ ] 成功启动了开发服务器
- [ ] 创建了测试账号
- [ ] 访问了 Dashboard
- [ ] 查看了创作者页面
- [ ] 测试了支付 UI

### 下一步
- [ ] 阅读了 NEXT_STEPS.md
- [ ] 开始开发智能合约
- [ ] 或者开始改进前端功能

---

**准备好了吗？让我们开始吧！** 🚀

从 `pnpm dev` 开始，访问 http://localhost:3000

祝开发顺利！如有问题，查看文档或提交 Issue。

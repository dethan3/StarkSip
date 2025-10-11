# StarkSip 开发进度

## 项目概述
StarkSip 是一个 Web3 版本的 "Buy me a Coffee"，允许创作者通过一行 README 链接接收 Starknet 上的小额赞助，支持零门槛、免 Gas 支付。

## 技术栈
- **前端**: Next.js 15, TypeScript, TailwindCSS, shadcn/ui
- **认证**: Clerk
- **Web3**: Chipi SDK (隐形钱包 + Paymaster), Starknet.js
- **数据库**: PostgreSQL + Prisma ORM
- **智能合约**: Cairo 2.x
- **部署**: Vercel (前端) + Railway (后端)

## 开发模块

### 模块 1: 项目基础设施搭建
**状态**: 进行中
**任务**:
- [x] Next.js 项目初始化
- [ ] 安装必要依赖
- [ ] shadcn/ui 配置
- [ ] Clerk 认证集成
- [ ] 环境变量配置
- [ ] 基础 UI 组件库设置

### 模块 2: 数据库设计与初始化
**状态**: 待开始
**任务**:
- [ ] Prisma ORM 安装与配置
- [ ] 定义数据库 Schema (users, tips, receipts)
- [ ] 数据库迁移脚本
- [ ] 测试数据种子文件

### 模块 3: Chipi SDK 集成
**状态**: 待开始
**任务**:
- [ ] 安装 @chipi-stack/nextjs
- [ ] 配置 ChipiProvider
- [ ] 实现钱包创建逻辑
- [ ] 实现转账功能
- [ ] Paymaster 配置
- [ ] 错误处理与重试机制

### 模块 4: 创作者端功能
**状态**: 待开始
**任务**:
- [ ] 创作者注册流程
- [ ] 用户名唯一性验证
- [ ] 个人资料配置页面
- [ ] Dashboard 主页
- [ ] 赞助记录列表
- [ ] 统计数据展示
- [ ] Badge 生成器
- [ ] README 集成代码

### 模块 5: 赞助者端功能
**状态**: 待开始
**任务**:
- [ ] 创作者公开页面 (/@username)
- [ ] 金额选择 UI
- [ ] 币种选择下拉菜单
- [ ] 留言输入组件
- [ ] 支付流程集成
- [ ] 收据生成页面
- [ ] 收据分享功能

### 模块 6: 智能合约开发
**状态**: 待开始
**任务**:
- [ ] Cairo 开发环境搭建
- [ ] StarkSipCore 合约开发
- [ ] 单元测试编写
- [ ] Sepolia 测试网部署
- [ ] 合约地址配置
- [ ] ABI 导出与集成

### 模块 7: 收据验证与退款功能
**状态**: ✅ 完成
**任务**:
- [x] 验证页面 UI (/verify)
- [x] 链上事件查询逻辑 (API 框架)
- [x] 收据真实性验证 API
- [ ] 退款按钮与流程 (待智能合约)
- [ ] 退款状态更新 (待智能合约)
- [x] 区块浏览器链接集成

## 技术决策

### 认证方案
- 使用 Clerk 提供邮箱/Google/GitHub 社交登录
- 与 Chipi SDK 集成，使用 Clerk userId 作为 externalUserId

### 钱包方案
- 主要使用 Chipi 隐形钱包 (Express Pay)
- 未来可扩展支持 Braavos/Argent (Wallet Pay)

### 数据存储
- 链上：tip_id, 金额, 币种, 时间戳, 留言哈希
- 链下：完整留言, 用户配置, 收据元数据

### 支付流程
1. 赞助者选择金额、币种、留言
2. 触发 Clerk 登录（首次用户）
3. 调用 Chipi SDK 创建/获取钱包
4. 执行转账到创作者地址
5. 生成收据并存储
6. 发射链上事件

## 环境变量清单
```env
# Clerk 认证
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=

# Chipi SDK
NEXT_PUBLIC_CHIPI_API_KEY=
CHIPI_SECRET_KEY=

# 数据库
DATABASE_URL=

# Starknet
NEXT_PUBLIC_RPC_URL=
NEXT_PUBLIC_STARKSIP_CONTRACT_ADDRESS=

# 其他
NEXT_PUBLIC_APP_URL=
```

## 下一步行动
1. 安装所有必要依赖
2. 配置 shadcn/ui 组件库
3. 集成 Clerk 认证
4. 创建基础布局和导航

# 下一步开发指南

本文档列出了 StarkSip 项目的下一步开发任务和优先级。

## 🔴 立即执行（本周）

### 1. 配置开发环境

**任务清单：**
- [ ] 获取 Clerk API Keys
  - 访问 https://dashboard.clerk.com/
  - 创建新应用
  - 启用 Email、Google、GitHub 登录
  - 复制 API Keys 到 `.env.local`

- [ ] 获取 Chipi API Keys
  - 访问 https://chipipay.com/
  - 申请 API 访问
  - 复制 API Keys 到 `.env.local`

- [ ] 设置数据库
  - 选项 A: 本地 PostgreSQL
  - 选项 B: Supabase (推荐) https://supabase.com/
  - 更新 `DATABASE_URL` 到 `.env.local`

- [ ] 获取 Starknet RPC
  - 访问 https://www.alchemy.com/starknet
  - 创建 Sepolia 项目
  - 复制 RPC URL 到 `.env.local`

**验证步骤：**
```bash
# 1. 安装依赖
pnpm install

# 2. 生成 Prisma Client
pnpm db:generate

# 3. 运行迁移
pnpm db:migrate

# 4. 启动开发服务器
pnpm dev

# 5. 访问 http://localhost:3000
# 6. 尝试注册账号
```

---

### 2. 智能合约开发与部署

**任务清单：**
- [ ] 安装 Cairo 开发环境
  ```bash
  curl -L https://raw.githubusercontent.com/software-mansion/scarb/main/install.sh | bash
  ```

- [ ] 完善合约代码
  - [ ] 添加 ERC20 集成
  - [ ] 实现代币转账逻辑
  - [ ] 添加访问控制
  - [ ] 实现退款逻辑

- [ ] 编写合约测试
  ```bash
  cd contracts
  scarb test
  ```

- [ ] 部署到 Sepolia
  ```bash
  # 使用 starkli 或 Argent-X 部署
  scarb build
  # 部署命令...
  ```

- [ ] 更新前端配置
  - 更新 `NEXT_PUBLIC_STARKSIP_CONTRACT_ADDRESS`
  - 导出合约 ABI
  - 集成合约调用

**参考资源：**
- Cairo Book: https://book.cairo-lang.org/
- Starknet Docs: https://docs.starknet.io/
- Scarb: https://docs.swmansion.com/scarb/

---

## 🟡 近期任务（2 周内）

### 3. 完善支付流程

**当前状态：** UI 已完成，但缺少真实的链上交易

**待完成：**
- [ ] 集成 ERC20 代币转账
  ```typescript
  // src/lib/contracts/erc20.ts
  import { Contract } from 'starknet';
  
  export async function transferToken(
    tokenAddress: string,
    recipient: string,
    amount: string
  ) {
    // 实现代币转账
  }
  ```

- [ ] 调用智能合约创建 Tip
  ```typescript
  // src/lib/contracts/starksip.ts
  export async function createTip(
    creatorAddress: string,
    amount: string,
    token: string,
    messageHash: string
  ) {
    // 调用合约
  }
  ```

- [ ] 监听合约事件
  ```typescript
  // src/lib/contracts/events.ts
  export function listenToTipEvents() {
    // 监听 TipCreated 事件
  }
  ```

- [ ] 更新收据生成逻辑
  - 等待交易确认
  - 获取区块号
  - 存储到数据库
  - 生成 Invoice ID

---

### 4. Dashboard 功能增强

**待完成：**
- [ ] 赞助记录列表
  ```typescript
  // src/app/dashboard/tips/page.tsx
  export default function TipsPage() {
    // 显示所有收到的赞助
  }
  ```

- [ ] 分页和筛选
  - 按时间排序
  - 按金额筛选
  - 按代币筛选

- [ ] 导出功能
  - CSV 导出
  - JSON 导出

- [ ] 图表统计
  - 使用 recharts 或 chart.js
  - 显示趋势图
  - 代币分布饼图

---

### 5. 个人资料编辑

**待完成：**
- [ ] 创建设置页面
  ```typescript
  // src/app/dashboard/settings/page.tsx
  export default function SettingsPage() {
    // 编辑个人资料
  }
  ```

- [ ] 表单字段
  - 显示名称
  - 简介
  - 社交链接（GitHub、Twitter、Website）
  - 头像上传

- [ ] 赞助设置
  - 预设金额
  - 支持的代币
  - 最小金额
  - 留言开关

---

## 🟢 中期任务（1 个月内）

### 6. 退款功能

**待完成：**
- [ ] 添加退款按钮到收据页面
- [ ] 验证退款条件
  - 7 天内
  - 未退款
  - 由创作者或支持者发起
- [ ] 调用合约退款
- [ ] 更新数据库状态

---

### 7. 链上验证

**待完成：**
- [ ] 实现真实的链上查询
  ```typescript
  // src/lib/starknet/verify.ts
  export async function verifyTipOnchain(tipId: bigint) {
    // 查询合约 get_tip()
    // 验证数据一致性
  }
  ```

- [ ] 添加验证徽章
- [ ] 显示区块确认数

---

### 8. 测试覆盖

**待完成：**
- [ ] 单元测试
  ```bash
  pnpm add -D vitest @testing-library/react
  ```

- [ ] API 测试
- [ ] E2E 测试（Playwright）
  ```bash
  pnpm add -D @playwright/test
  ```

---

## 🔵 长期任务（2-3 个月）

### 9. 高级功能

- [ ] Wallet Pay 集成（Braavos/Argent）
- [ ] 订阅模式
- [ ] 团队账户
- [ ] Webhook 通知

### 10. 性能优化

- [ ] 图片优化（next/image）
- [ ] 代码分割
- [ ] 服务端缓存（Redis）
- [ ] CDN 配置

### 11. SEO & 营销

- [ ] Meta tags 优化
- [ ] OpenGraph 图片
- [ ] Sitemap 生成
- [ ] Google Analytics

---

## 📊 开发优先级矩阵

| 任务 | 优先级 | 难度 | 时间估算 |
|------|--------|------|----------|
| 智能合约开发 | 🔴 高 | 高 | 1 周 |
| 完善支付流程 | 🔴 高 | 中 | 3 天 |
| Dashboard 增强 | 🟡 中 | 低 | 2 天 |
| 个人资料编辑 | 🟡 中 | 低 | 1 天 |
| 退款功能 | 🟢 低 | 中 | 2 天 |
| 测试覆盖 | 🟢 低 | 中 | 1 周 |

---

## 🎯 本周目标（建议）

**Day 1-2: 环境配置**
- 获取所有 API Keys
- 设置数据库
- 完成本地开发环境搭建

**Day 3-5: 智能合约**
- 学习 Cairo 基础
- 完善合约代码
- 编写测试

**Day 6-7: 合约部署与集成**
- 部署到 Sepolia
- 集成到前端
- 测试支付流程

---

## 📝 每日检查清单

### 开发前
- [ ] 拉取最新代码：`git pull`
- [ ] 安装依赖：`pnpm install`
- [ ] 生成 Prisma Client：`pnpm db:generate`
- [ ] 启动开发服务器：`pnpm dev`

### 开发中
- [ ] 遵循 TypeScript 类型规范
- [ ] 使用 ESLint 检查代码
- [ ] 编写清晰的 commit message
- [ ] 测试新功能

### 开发后
- [ ] 提交代码：`git commit -m "feat: xxx"`
- [ ] 更新文档
- [ ] 标记完成的任务

---

## 🆘 遇到问题？

### 常见问题解决

**Q: Prisma 迁移失败**
```bash
# 重置数据库
pnpm prisma migrate reset

# 重新迁移
pnpm db:migrate
```

**Q: Clerk 认证不工作**
- 检查 API Keys 是否正确
- 确认回调 URL 配置
- 查看浏览器控制台错误

**Q: Chipi SDK 错误**
- 验证 API Key
- 检查网络连接
- 查看 Chipi 文档：https://docs.chipipay.com

**Q: 合约部署失败**
- 确保有足够的测试 ETH
- 验证合约代码编译通过
- 查看 Starknet 文档

---

## 📚 学习资源

### 必读文档
- [Next.js 文档](https://nextjs.org/docs)
- [Starknet 文档](https://docs.starknet.io)
- [Cairo Book](https://book.cairo-lang.org)
- [Chipi 文档](https://docs.chipipay.com)

### 推荐教程
- Starknet by Example
- Cairo 智能合约开发
- Next.js App Router 最佳实践

---

## ✅ 完成标准

每个功能完成后，确保：
- [ ] 代码通过 TypeScript 检查
- [ ] 功能在本地测试通过
- [ ] 文档已更新
- [ ] 相关任务已标记完成
- [ ] Git commit 已提交

---

*定期回顾本文档，更新进度和优先级*  
*祝开发顺利！🚀*

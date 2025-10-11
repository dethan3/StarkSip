# PRD: StarkSip

版本: v2.0
日期: 2025-10-11

---

 ## 0) 概述
 
 - 目标：让创作者仅用一行 README 链接，即可在 Starknet 上获得“零门槛、免 Gas”的小额赞助，并生成可验证的链上收据，支持全额退款（MVP）。Web3 版本的 Buy me a Coffee 。
 - 形态：Web 应用（浏览器交互）+ Github repo README 快捷支付按钮。
 - 集成：仅采用 Chipi SDK（隐形钱包 + Paymaster）用于 Express Pay；Wallet Pay（Braavos/Argent）作为后续增强。
  - 重要约束：本 PRD 不预设任何产品参数（如域名、默认价格、默认币种等），统一以占位符或“待定（TBD）”标注。

---

 ## 1) 目标与非目标

- 目标
  - 降低赞助门槛：邮箱/社交登录 + 隐形钱包，无需助记词与 Gas。
  - 可验证：每笔赞助形成链上事件与收据承诺，可被第三方独立校验。
  - 演示友好：≤3 秒显示支付回执（中位数），退款演示清晰。
- 非目标
  - 法币出入金、托管结算。
  - 复杂订阅与分账（列入后续路线）。
  - Wallet Pay 深链（下沉至后续增强，本期不交付）。
  - 动态 Badge 渲染服务（下沉至后续增强）。

---

## 2) 用户画像与场景

- 创作者（Creator）：在 GitHub/博客/网站展示 "StarkSip" 链接；查看订单、收据；可发起退款（演示用）。
- 赞助者（Supporter）：点击 README 链接，选择金额/币种/留言，一键支付，查看收据并可分享/验证。
- 验证者（Verifier）：通过收据校验页验证 `invoice_id` 对应链上事件。

---

## 3) 核心功能需求

### 3.1 创作者端功能

#### 注册与配置
- **账户创建**
  - 支持邮箱/Google/GitHub 社交登录
  - 自动生成唯一用户名（可修改，全局唯一）
  - 绑定 Starknet 收款地址（支持外部钱包或 Chipi 托管钱包）
  
- **个人主页配置**
  - 个人资料：头像、昵称、简介（最多 280 字符）
  - 社交链接：GitHub、Twitter、Website 等
  - 赞助设置：
    - 预设金额选项（默认 $5, $10, $20，可自定义 3-5 个）
    - 支持代币列表（USDC、ETH、STRK，可多选）
    - 最小赞助金额（防止粉尘攻击，默认 $1）
    - 留言开关（允许/禁止赞助者留言）

#### Dashboard 管理
- **赞助记录**
  - 列表展示：时间、金额、币种、赞助者（匿名显示为"Anonymous"）、留言预览
  - 筛选与排序：按时间/金额/币种筛选
  - 导出功能：CSV/JSON 格式导出所有记录
  
- **统计数据**
  - 总收入（按币种分类显示）
  - 赞助人数（去重）
  - 趋势图表：近 7 天/30 天/全部时间
  - 热门留言展示（点赞数最高）

- **收据管理**
  - 查看所有已生成收据
  - 收据详情：交易哈希、区块高度、验证状态
  - 退款操作（仅 MVP 演示用）

#### README 集成工具
- **Badge 生成器**
  - 自动生成 Markdown/HTML 代码
  - 样式选项：主题（light/dark）、尺寸（small/medium/large）
  - 预览效果实时显示
  
- **快捷支付链接**
  - 带参数的深链接：`/pay/@username?amount=5&token=USDC&message=Thanks`
  - 二维码生成（移动端友好）

### 3.2 赞助者端功能

#### 支付流程
1. **创作者页面访问**
   - URL 格式：`[DOMAIN]/@username` 或 `[DOMAIN]/creator/0x...`
   - 展示创作者信息、历史赞助数、最新留言

2. **支付配置**
   - 金额选择：快捷按钮 + 自定义输入
   - 币种选择：下拉菜单，显示实时汇率（USD 等值）
   - 留言输入：可选，最多 280 字符，支持 Emoji
   - 匿名选项：勾选后不显示赞助者信息

3. **支付执行（Chipi Express Pay）**
   - 首次用户：邮箱/社交登录 → 自动创建隐形钱包
   - 支付确认：显示总金额、Gas 费（由 Paymaster 承担）
   - 一键支付：调用 Chipi SDK 完成交易
   - 加载状态：进度指示器，预计等待时间

4. **收据生成**
   - 交易成功后立即显示收据页面
   - 收据内容：
     - 唯一收据 ID（`invoice_id`）
     - 交易哈希（链接到区块浏览器）
     - 时间戳、区块高度
     - 金额、币种
     - 创作者信息
     - 留言内容
   - 操作选项：
     - 分享链接（Twitter、复制链接）
     - 下载 PDF/图片
     - 验证收据真实性

#### 收据验证
- **验证页面**：`[DOMAIN]/verify/:invoice_id`
- 输入 `invoice_id` 或交易哈希
- 查询链上事件，显示验证结果：
  - ✅ 已验证：显示完整交易详情
  - ❌ 未找到：提示可能原因（交易未确认、ID 错误）
- 第三方可独立验证，无需登录

### 3.3 退款功能（MVP 演示）

- **发起方**：创作者或赞助者均可发起
- **退款条件**：
  - 时间窗口：赞助后 7 天内（可配置）
  - 状态检查：交易已确认且未退款
- **退款流程**：
  - 创作者 Dashboard 或赞助者收据页点击"退款"
  - 确认弹窗：显示退款金额、Gas 费说明
  - 执行退款：调用智能合约 `refund()` 方法
  - 更新状态：收据标记为"已退款"，链上事件记录
- **Gas 费承担**：由发起方承担（MVP 阶段）

---

## 4) 技术架构

### 4.1 技术栈

#### 前端
- **框架**：Next.js 14+ (App Router)
- **语言**：TypeScript
- **UI 库**：
  - TailwindCSS（样式）
  - shadcn/ui（组件库）
  - Lucide React（图标）
- **状态管理**：Zustand 或 React Context
- **Web3 集成**：
  - Chipi SDK（Express Pay）
  - Starknet.js（链上查询）
- **数据获取**：React Query（缓存与轮询）

#### 后端（轻量级）
- **框架**：Next.js API Routes 或 独立 Node.js/Bun 服务
- **数据库**：PostgreSQL（用户配置、收据元数据）
- **缓存**：Redis（可选，用于高频查询）
- **存储**：
  - 链下数据：数据库
  - 收据文件：IPFS（可选）或 CDN

#### 智能合约
- **语言**：Cairo 2.x
- **部署网络**：Starknet Sepolia（测试）→ Mainnet
- **核心合约**：
  - `StarkSipCore`：处理赞助、退款、事件发射
  - 集成 Chipi Paymaster 合约

#### 基础设施
- **托管**：Vercel（前端）+ Railway/Fly.io（后端）
- **RPC 节点**：Alchemy/Infura Starknet 端点
- **监控**：Sentry（错误追踪）+ Posthog（用户分析）

### 4.2 系统架构图

```
┌─────────────────────────────────────────────────────────────┐
│                         用户层                               │
│  创作者 Dashboard  │  赞助者支付页  │  收据验证页           │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      前端应用 (Next.js)                      │
│  - 页面路由与渲染                                            │
│  - Chipi SDK 集成                                           │
│  - 状态管理与缓存                                            │
└─────────────────────────────────────────────────────────────┘
                              │
                 ┌────────────┴────────────┐
                 ▼                         ▼
┌──────────────────────────┐  ┌──────────────────────────┐
│   后端 API (Next.js)     │  │   Starknet 区块链        │
│  - 用户认证与管理         │  │  - StarkSipCore 合约     │
│  - 收据元数据存储         │  │  - Chipi Paymaster       │
│  - 链上数据查询代理       │  │  - 事件日志              │
└──────────────────────────┘  └──────────────────────────┘
         │                              ▲
         ▼                              │
┌──────────────────────────┐           │
│   数据库 (PostgreSQL)    │           │
│  - 用户表                │           │
│  - 配置表                │           │
│  - 收据元数据表          │           │
└──────────────────────────┘           │
                                       │
                            (Starknet.js 查询)
```

### 4.3 智能合约设计

#### 核心合约：StarkSipCore

```cairo
// 伪代码示例
#[starknet::contract]
mod StarkSipCore {
    // 存储
    struct Storage {
        tips: LegacyMap<u256, Tip>,  // tip_id => Tip
        creator_addresses: LegacyMap<felt252, ContractAddress>,  // username_hash => address
        tip_counter: u256,
    }
    
    // 数据结构
    struct Tip {
        tip_id: u256,
        creator: ContractAddress,
        supporter: ContractAddress,
        amount: u256,
        token: ContractAddress,
        message_hash: felt252,  // 留言的哈希（隐私保护）
        timestamp: u64,
        refunded: bool,
    }
    
    // 事件
    #[event]
    fn TipCreated(tip_id: u256, creator: ContractAddress, amount: u256, token: ContractAddress);
    
    #[event]
    fn TipRefunded(tip_id: u256, refunder: ContractAddress);
    
    // 核心函数
    fn create_tip(creator: ContractAddress, amount: u256, token: ContractAddress, message_hash: felt252) -> u256;
    fn refund_tip(tip_id: u256);
    fn get_tip(tip_id: u256) -> Tip;
}
```

#### 关键设计决策
- **代币支持**：使用 ERC20 标准，支持 USDC/ETH/STRK
- **Gas 优化**：
  - 留言存储链下，仅存哈希（节省 Gas）
  - 批量查询接口（减少 RPC 调用）
- **安全机制**：
  - 重入保护（ReentrancyGuard）
  - 金额校验（防止溢出）
  - 退款时间窗口限制

### 4.4 数据模型

#### 数据库表结构

**users 表**
```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE,
    wallet_address VARCHAR(66) NOT NULL,  -- Starknet 地址
    display_name VARCHAR(100),
    bio TEXT,
    avatar_url TEXT,
    social_links JSONB,  -- {github, twitter, website}
    tip_settings JSONB,  -- {preset_amounts, supported_tokens, min_amount}
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

**tips 表**
```sql
CREATE TABLE tips (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tip_id_onchain BIGINT UNIQUE NOT NULL,  -- 链上 tip_id
    creator_id UUID REFERENCES users(id),
    supporter_address VARCHAR(66),
    amount NUMERIC(78, 0) NOT NULL,  -- u256 支持
    token_address VARCHAR(66) NOT NULL,
    token_symbol VARCHAR(10),
    message TEXT,  -- 完整留言（链下存储）
    message_hash VARCHAR(66),  -- 链上哈希
    tx_hash VARCHAR(66) UNIQUE NOT NULL,
    block_number BIGINT,
    is_anonymous BOOLEAN DEFAULT FALSE,
    refunded BOOLEAN DEFAULT FALSE,
    refund_tx_hash VARCHAR(66),
    created_at TIMESTAMP DEFAULT NOW()
);
```

**receipts 表**（可选，用于收据元数据）
```sql
CREATE TABLE receipts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    invoice_id VARCHAR(50) UNIQUE NOT NULL,  -- 人类可读的收据 ID
    tip_id UUID REFERENCES tips(id),
    receipt_url TEXT,  -- IPFS/CDN 链接
    verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT NOW()
);
```

---

## 5) 用户体验流程

### 5.1 创作者注册流程

```
1. 访问首页 → 点击"成为创作者"
2. 选择登录方式（邮箱/Google/GitHub）
3. 输入用户名（自动检查可用性）
4. 连接钱包或使用 Chipi 托管钱包
5. 完善个人资料（头像、简介、社交链接）
6. 配置赞助设置（金额、代币）
7. 生成 README Badge 代码
8. 完成 ✅ → 跳转到 Dashboard
```

### 5.2 赞助者支付流程

```
1. 点击 README 中的 Badge → 跳转到创作者页面
2. 查看创作者信息与历史赞助
3. 选择金额（快捷按钮或自定义）
4. 选择代币（显示 USD 等值）
5. 输入留言（可选）
6. 勾选匿名选项（可选）
7. 点击"支付" → 触发 Chipi SDK
   - 首次用户：邮箱登录 → 创建隐形钱包
   - 老用户：直接确认支付
8. 等待交易确认（3-5 秒）
9. 显示收据页面 ✅
   - 收据 ID、交易哈希
   - 分享按钮、下载按钮
10. （可选）分享到 Twitter："I just tipped @creator on StarkSip!"
```

### 5.3 收据验证流程

```
1. 访问验证页面：/verify
2. 输入 invoice_id 或交易哈希
3. 系统查询：
   - 数据库查找收据元数据
   - Starknet 查询链上事件
4. 显示验证结果：
   - ✅ 已验证：显示完整交易详情、时间戳、区块浏览器链接
   - ❌ 未找到：提示可能原因（交易未确认、ID 错误）
5. 第三方可独立验证，无需登录
```

---

## 6) 安全与合规

### 6.1 安全措施

#### 智能合约安全
- **审计**：MVP 上线前进行第三方审计（推荐 OpenZeppelin/Trail of Bits）
- **测试覆盖**：单元测试覆盖率 > 90%
- **升级机制**：使用代理模式（可升级合约）或不可变合约（更安全）

#### 前端安全
- **XSS 防护**：所有用户输入进行转义（留言、用户名）
- **CSRF 防护**：API 请求使用 CSRF Token
- **内容审核**：留言内容过滤敏感词、恶意链接

#### 数据安全
- **隐私保护**：
  - 留言完整内容仅存链下，链上仅存哈希
  - 匿名赞助不记录赞助者邮箱
- **数据加密**：数据库敏感字段加密存储
- **备份策略**：每日自动备份数据库

### 6.2 反欺诈机制

- **防止虚假收据**：
  - 收据 ID 与链上 tip_id 强绑定
  - 验证页面直接查询链上事件
- **防止重放攻击**：
  - 每笔交易唯一 tip_id
  - 交易哈希去重检查
- **防止粉尘攻击**：
  - 设置最小赞助金额（默认 $1）
  - 创作者可自定义最小金额

### 6.3 合规声明

- **免责声明**：
  - StarkSip 不是金融服务，不提供托管、结算
  - 用户自行承担加密货币价格波动风险
  - 退款功能仅用于演示，不保证所有情况下可退款
- **用户协议**：
  - 禁止用于非法用途（洗钱、诈骗）
  - 创作者需遵守当地税务法规
  - 平台保留封禁违规账户的权利
- **隐私政策**：
  - 明确数据收集范围（邮箱、钱包地址、交易记录）
  - 不出售用户数据给第三方
  - 用户可申请删除账户

---

## 7) 性能指标与监控

### 7.1 关键性能指标（KPI）

#### 技术指标
- **支付成功率**：> 95%
- **收据生成时间**：中位数 < 3 秒，P95 < 10 秒
- **页面加载时间**：首屏 < 2 秒
- **API 响应时间**：P95 < 500ms
- **合约 Gas 消耗**：单笔赞助 < 100k Gas（Starknet）

#### 业务指标
- **创作者注册数**：MVP 目标 100+
- **赞助总笔数**：MVP 目标 500+
- **平均赞助金额**：目标 $10-$20
- **用户留存率**：7 日留存 > 30%
- **收据验证率**：> 10%（验证页面访问/总赞助）

### 7.2 监控方案

#### 错误监控
- **工具**：Sentry
- **监控范围**：
  - 前端 JavaScript 错误
  - API 5xx 错误
  - Chipi SDK 调用失败
  - 合约交互失败

#### 性能监控
- **工具**：Vercel Analytics + Posthog
- **监控指标**：
  - Core Web Vitals（LCP、FID、CLS）
  - API 响应时间分布
  - 数据库查询性能

#### 业务监控
- **工具**：自建 Dashboard（Grafana）或 Posthog
- **监控指标**：
  - 每日新增创作者/赞助者
  - 支付成功率趋势
  - 代币使用分布
  - 退款率

#### 链上监控
- **事件监听**：
  - 监听 `TipCreated` 和 `TipRefunded` 事件
  - 异常交易告警（大额赞助、频繁退款）
- **节点健康检查**：
  - RPC 节点可用性监控
  - 区块同步延迟监控

---

## 8) 开发路线图

### Phase 1: MVP 核心功能（4-6 周）

**Week 1-2: 基础设施**
- [ ] 项目初始化（Next.js + TailwindCSS + shadcn/ui）
- [ ] 智能合约开发（StarkSipCore）
- [ ] 合约测试与部署（Sepolia）
- [ ] 数据库设计与初始化

**Week 3-4: 核心功能**
- [ ] 用户认证系统（邮箱/社交登录）
- [ ] 创作者注册与配置页面
- [ ] 创作者个人主页
- [ ] Chipi SDK 集成（Express Pay）
- [ ] 支付流程实现

**Week 5-6: 收据与验证**
- [ ] 收据生成与展示
- [ ] 收据验证页面
- [ ] Dashboard 基础功能
- [ ] README Badge 生成器
- [ ] 退款功能（演示）

**Week 6: 测试与优化**
- [ ] 端到端测试
- [ ] 性能优化
- [ ] 安全审查
- [ ] 文档编写

### Phase 2: 功能增强（2-3 周）

- [ ] Wallet Pay 集成（Braavos/Argent）
- [ ] Dashboard 高级统计（图表、趋势）
- [ ] Badge 自定义样式
- [ ] 留言点赞功能
- [ ] 收据 PDF/图片导出
- [ ] 移动端优化

### Phase 3: 扩展功能（TBD）

- [ ] 订阅模式（月度赞助）
- [ ] NFT 收据（链上 NFT mint）
- [ ] 多链支持（Ethereum、Polygon）
- [ ] 社区自治（DAO 治理）

---

## 9) 风险与缓解措施

### 9.1 技术风险

| 风险 | 影响 | 概率 | 缓解措施 |
|------|------|------|----------|
| Chipi SDK 不稳定 | 高 | 中 | 实现降级方案（直接 Wallet Pay），定期与 Chipi 团队同步 |
| Starknet 网络拥堵 | 中 | 低 | 使用 Paymaster 优先级 Gas，提示用户预计等待时间 |
| 智能合约漏洞 | 高 | 低 | 第三方审计，充分测试，设置紧急暂停机制 |
| RPC 节点故障 | 中 | 中 | 配置多个备用节点（Alchemy + Infura），自动切换 |
| 数据库性能瓶颈 | 中 | 低 | 索引优化，读写分离，引入 Redis 缓存 |

### 9.2 市场风险

| 风险 | 影响 | 概率 | 缓解措施 |
|------|------|------|----------|
| 用户采用率低 | 高 | 中 | 社区激励计划（早期创作者奖励），KOL 合作推广 |
| 竞品压力 | 中 | 中 | 强化差异化优势（Starknet 低成本、可验证收据） |
| 加密货币熊市 | 中 | 中 | 支持稳定币（USDC）为主，降低价格波动影响 |

### 9.3 合规风险

| 风险 | 影响 | 概率 | 缓解措施 |
|------|------|------|----------|
| 监管不确定性 | 高 | 中 | 咨询法律顾问，添加明确免责声明，避免托管资金 |
| 税务合规 | 中 | 低 | 提供交易记录导出，提示创作者自行申报 |
| 反洗钱（AML） | 中 | 低 | 设置单笔/每日限额，异常交易监控 |

---

## 10) 成功指标

### 10.1 MVP 验证指标（上线后 3 个月）

**用户增长**
- ✅ 100+ 创作者注册
- ✅ 500+ 成功赞助
- ✅ 50+ 活跃创作者（至少收到 1 笔赞助）

**技术性能**
- ✅ 支付成功率 > 95%
- ✅ 平均支付时间 < 5 秒
- ✅ 零安全事件

**用户体验**
- ✅ NPS（净推荐值）> 40
- ✅ 7 日留存率 > 30%
- ✅ 收据验证率 > 10%

### 10.2 长期目标（6-12 个月）

- 1000+ 创作者，10000+ 赞助
- 支持 5+ 代币，集成 3+ 钱包
- 社区自治（DAO 治理）

---

## 11) 附录

### 11.1 术语表

- **Chipi SDK**：Chipipay 提供的隐形钱包与 Paymaster 解决方案
- **Express Pay**：无需助记词的一键支付方式
- **Paymaster**：代付 Gas 费的智能合约
- **Invoice ID**：收据唯一标识符
- **Tip ID**：链上赞助记录的唯一 ID

### 11.2 参考资源

- Starknet 官方文档：https://docs.starknet.io
- Chipi SDK 文档：[TBD]
- Cairo 开发指南：https://book.cairo-lang.org
- Buy Me a Coffee：https://buymeacoffee.com（竞品参考）

### 11.3 开放问题（待决策）

- [ ] 域名选择（starksip.xyz / starksip.io）
- [ ] 默认代币优先级（USDC vs ETH）
- [ ] 退款时间窗口（7 天 vs 30 天）
- [ ] 平台是否收取手续费（0% vs 2-5%）
- [ ] Badge 是否支持动态更新（显示实时赞助金额）

---

**文档维护**
- 最后更新：2025-10-11
- 维护者：产品团队
- 审阅周期：每 Sprint 更新一次

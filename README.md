# StarkSip

**Web3 Creator Support on Starknet** - Accept gasless crypto tips with just one line in your README.

## 🚀 Features

- **Zero Gas Fees**: Powered by Chipi Paymaster - supporters pay nothing extra
- **Social Login**: Email/Google/GitHub authentication via Clerk
- **Invisible Wallets**: Automatic wallet creation with Chipi SDK
- **Verifiable Receipts**: Every tip generates an on-chain receipt
- **One-Click Integration**: Add a badge to your README and start receiving tips
- **Multiple Tokens**: Support for USDC, ETH, and STRK on Starknet

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, TypeScript, TailwindCSS, shadcn/ui
- **Authentication**: Clerk
- **Web3**: Chipi SDK (Invisible Wallets + Paymaster), Starknet.js
- **Database**: PostgreSQL + Prisma ORM
- **Smart Contracts**: Cairo 2.x (Starknet)
- **Deployment**: Vercel (Frontend) + Railway (Backend)

## 📋 Prerequisites

- Node.js 18+ and pnpm
- PostgreSQL database
- Clerk account and API keys
- Chipi API keys
- Starknet RPC endpoint (Alchemy/Infura)

## 🔧 Setup

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/starksip.git
cd starksip
```

### 2. Install dependencies

```bash
pnpm install
```

### 3. Set up environment variables

Copy the template and fill in your values:

```bash
cp env.template .env.local
```

Required environment variables:

```env
# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...

# Chipi SDK
NEXT_PUBLIC_CHIPI_API_KEY=your_chipi_api_key
CHIPI_SECRET_KEY=your_chipi_secret_key

# Database
DATABASE_URL="postgresql://user:password@localhost:5432/starksip"

# Starknet
NEXT_PUBLIC_RPC_URL=https://starknet-sepolia.g.alchemy.com/v2/your_api_key
NEXT_PUBLIC_NETWORK=sepolia

# Application
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Set up the database

```bash
# Generate Prisma Client
pnpm prisma generate

# Run migrations
pnpm prisma migrate dev
```

### 5. Run the development server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## 📖 Usage

### For Creators

1. **Sign Up**: Visit the site and create an account with email/Google/GitHub
2. **Set Username**: Choose your unique username (e.g., `@yourname`)
3. **Get Your Badge**: Copy the generated Markdown code from your dashboard
4. **Add to README**: Paste the badge code into your GitHub repository README

```markdown
[![Support me on StarkSip](https://img.shields.io/badge/Support%20me-StarkSip-blue)](https://starksip.xyz/@yourname)
```

5. **Receive Tips**: Supporters can click your badge and send you crypto tips!

### For Supporters

1. **Click Badge**: Click a creator's StarkSip badge
2. **Choose Amount**: Select or enter an amount and token (USDC/ETH/STRK)
3. **Add Message**: Optionally add a message of support
4. **Send Tip**: One-click payment with social login (no manual wallet setup needed)
5. **Get Receipt**: Receive a verifiable on-chain receipt

### Verify Receipts

Anyone can verify a receipt:

1. Visit `/verify`
2. Enter the invoice ID (e.g., `INV-abc123xyz`)
3. See the full transaction details and on-chain verification

## 📂 Project Structure

```
starksip/
├── prisma/              # Database schema and migrations
│   └── schema.prisma
├── src/
│   ├── app/             # Next.js app router pages
│   │   ├── api/         # API routes
│   │   ├── dashboard/   # Creator dashboard
│   │   ├── setup/       # Creator onboarding
│   │   ├── verify/      # Receipt verification
│   │   └── @[username]/ # Creator public pages
│   ├── components/      # React components
│   │   ├── ui/          # shadcn/ui components
│   │   ├── navbar.tsx
│   │   ├── tip-transfer.tsx
│   │   └── providers.tsx
│   ├── hooks/           # Custom React hooks
│   │   └── use-chipi-wallet.ts
│   ├── lib/             # Utility libraries
│   │   ├── db/          # Database helpers
│   │   ├── constants.ts
│   │   ├── prisma.ts
│   │   └── utils.ts
│   └── types/           # TypeScript type definitions
│       └── index.ts
├── DEVELOPMENT.md       # Development progress tracker
├── PRD.md              # Product Requirements Document
└── README.md           # This file
```

## 🗺️ Development Roadmap

### ✅ Phase 1: MVP Core Features (Completed)

- [x] Project infrastructure setup
- [x] Database design and Prisma ORM
- [x] Chipi SDK integration
- [x] Creator registration and dashboard
- [x] Supporter tip flow
- [x] Receipt generation and verification

### 🚧 Phase 2: Smart Contract (In Progress)

- [ ] Deploy StarkSipCore contract on Sepolia
- [ ] Integrate contract events with backend
- [ ] Add on-chain tip verification
- [ ] Implement refund functionality

### 📅 Phase 3: Enhancements (Planned)

- [ ] Advanced dashboard analytics
- [ ] Custom badge styles
- [ ] Mobile app support
- [ ] Multi-language support
- [ ] NFT receipts

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🔗 Links

- **Documentation**: See [PRD.md](./PRD.md) for detailed product specifications
- **Development Progress**: See [DEVELOPMENT.md](./DEVELOPMENT.md)
- **Chipi SDK**: https://docs.chipipay.com
- **Starknet**: https://docs.starknet.io

## 💬 Support

For questions or support:
- Open an issue on GitHub
- Join our Discord community (coming soon)
- Email: support@starksip.xyz

---

Built with ❤️ on Starknet

# 🎲 LOOSE

### Decentralized Peer-to-Peer Betting on CELO

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![CELO](https://img.shields.io/badge/Built%20on-CELO-35D07F)](https://celo.org)
[![Status](https://img.shields.io/badge/Status-In%20Development-orange)](https://github.com/yourusername/loose)

**LOOSE** is a mobile-first, decentralized betting platform built on CELO that enables transparent, fair, and low-cost peer-to-peer betting using stablecoins. Say goodbye to centralized bookmakers and hello to trustless, community-driven betting.

---

## 🌟 Why LOOSE?

Traditional betting platforms are broken:
- ❌ High commissions (15-30%)
- ❌ Lack of transparency
- ❌ Geographic restrictions
- ❌ Slow payouts
- ❌ Requires trust in centralized entities

**LOOSE fixes this:**
- ✅ 2% protocol fee (vs 15-30% traditional)
- ✅ Fully transparent smart contracts
- ✅ Accessible globally from any smartphone
- ✅ Instant settlement via smart contracts
- ✅ Trustless - your funds are always in your control

---

## 🚀 Key Features

### 💰 Bet with Stablecoins
- Use **cUSD** or **cEUR** to avoid crypto volatility
- Know exactly what you're betting without price fluctuations
- Perfect for everyday users who want stability

### 📱 Mobile-First Experience
- Optimized for CELO's lightweight, mobile-first blockchain
- Works seamlessly on smartphones with low data usage
- Integrated with **Valora** wallet for easy access

### ⚡ Ultra-Low Fees
- ~**$0.001** average transaction cost
- Enable micro-bets starting from **$1**
- 100x cheaper than Ethereum-based alternatives

### 🎯 Multiple Bet Types

#### Sports Betting
- Football (Soccer), Basketball, MMA, Tennis, and more
- Create custom bets on any sporting event
- Real-time odds and results

#### Prediction Markets
- Political events and elections
- Cryptocurrency price movements
- Weather and climate events
- Entertainment (Oscars, Grammy, etc.)

#### Custom Bets
- Create private bets with friends
- Set your own terms and conditions
- Bet on anything verifiable

#### Community Pools
- Multiple users contribute to both sides
- Dynamic odds based on pool sizes
- Larger jackpots, more excitement

### 🔒 Security First
- Open-source smart contracts
- Professional security audits
- Emergency pause functionality
- Multi-sig admin controls

### 🤝 Fair Resolution
- Decentralized oracle integration (Chainlink)
- Community dispute resolution
- Transparent result verification
- Challenge period for disputes

---

## 🏗️ Technical Architecture

### Smart Contracts (Solidity)
```
contracts/
├── BettingFactory.sol      # Creates and manages all bets
├── Bet.sol                 # Individual bet logic
├── BetPool.sol             # Pool-based betting
├── Oracle.sol              # Result resolution
├── Governance.sol          # Future DAO governance
└── libraries/
    ├── BetLibrary.sol      # Shared bet logic
    └── SafeMath.sol        # Mathematical operations
```

### Frontend (Next.js + React)
```
frontend/
├── pages/
│   ├── index.tsx           # Browse active bets
│   ├── create.tsx          # Create new bet
│   ├── bet/[id].tsx        # Bet details
│   └── profile.tsx         # User profile
├── components/
│   ├── BetCard.tsx         # Bet display component
│   ├── WalletConnect.tsx   # Wallet integration
│   └── BetForm.tsx         # Create bet form
├── hooks/
│   ├── useBets.ts          # Bet interaction hooks
│   └── useWallet.ts        # Wallet connection
└── utils/
    ├── contracts.ts        # Contract ABIs and addresses
    └── helpers.ts          # Utility functions
```

### Backend (Node.js + Express)
```
backend/
├── services/
│   ├── indexer.ts          # Event indexing
│   ├── oracle.ts           # Result fetching
│   └── notifications.ts    # User notifications
├── api/
│   ├── bets.ts             # Bet endpoints
│   └── users.ts            # User endpoints
└── database/
    └── models/             # Data models
```

---

## 🛠️ Tech Stack

### Blockchain
- **CELO** - Layer 2 blockchain
- **Solidity** - Smart contract language
- **Foundry** - Development framework
- **OpenZeppelin** - Security standards

### Frontend
- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Reown AppKi** - Wallet connection
- **Wagmit** - React hooks for Ethereum
- **Viem** - TypeScript Ethereum library

### Backend
- **Node.js** - Runtime
- **Nestjs** - API framework
- **PostgreSQL** - Database
- **Redis** - Caching
- **R-indexer** - Event indexing (alternative)

### Oracles & Data
- **Chainlink** - Decentralized oracles
- **The Odds API** - Sports data
- **Redstone** - Alternative oracle

### Infrastructure
- **Vercel** - Frontend hosting
- **Railway/Render** - Backend hosting
- **IPFS** - Decentralized storage
- **GitHub Actions** - CI/CD

---

## 📦 Installation & Setup

### Prerequisites
- Node.js v18+ and npm/yarn
- MetaMask or Valora wallet
- Git

### Clone Repository
```bash
git clone https://github.com/yourusername/loose.git
cd loose
```

### Install Dependencies

#### Smart Contracts
```bash
cd contracts
npm install
```

#### Frontend
```bash
cd frontend
npm install
```

#### Backend
```bash
cd backend
npm install
```

### Environment Variables

#### Contracts `.env`
```env
CELO_PRIVATE_KEY=your_private_key
CELO_RPC_URL=https://alfajores-forno.celo-testnet.org
CELOSCAN_API_KEY=your_celoscan_key
```

#### Frontend `.env.local`
```env
NEXT_PUBLIC_CELO_CHAIN_ID=44787
NEXT_PUBLIC_CONTRACT_ADDRESS=0x...
NEXT_PUBLIC_API_URL=http://localhost:3001
```

#### Backend `.env`
```env
DATABASE_URL=postgresql://user:pass@localhost:5432/loose
REDIS_URL=redis://localhost:6379
CELO_RPC_URL=https://alfajores-forno.celo-testnet.org
ORACLE_API_KEY=your_oracle_key
```

---

## 🧪 Development

### Compile Contracts
```bash
cd contracts
npx hardhat compile
```

### Run Tests
```bash
npx hardhat test
npx hardhat coverage
```

### Deploy to Testnet (Alfajores)
```bash
npx hardhat run scripts/deploy.ts --network alfajores
```

### Run Frontend
```bash
cd frontend
npm run dev
# Open http://localhost:3000
```

### Run Backend
```bash
cd backend
npm run dev
# API running on http://localhost:3001
```

### Run Full Stack
```bash
# From root directory
npm run dev:all
```

---

## 🧩 Smart Contract Interface

### Create a Bet
```solidity
function createBet(
    string memory description,
    uint256 amount,
    uint256 odds,
    uint256 closeTime,
    BetType betType
) external returns (uint256 betId)
```

### Join a Bet
```solidity
function joinBet(
    uint256 betId
) external payable
```

### Resolve Bet
```solidity
function resolveBet(
    uint256 betId,
    Outcome outcome
) external onlyOracle
```

### Claim Winnings
```solidity
function claimWinnings(
    uint256 betId
) external
```

---

## 🎮 Usage Examples

### Create a Sports Bet
```javascript
import { usePrepareContractWrite, useContractWrite } from 'wagmi';

const { config } = usePrepareContractWrite({
  address: BETTING_FACTORY_ADDRESS,
  abi: BettingFactoryABI,
  functionName: 'createBet',
  args: [
    'Real Madrid vs Barcelona - Real Madrid to win',
    parseEther('10'), // 10 cUSD
    150, // 1.5x odds
    Math.floor(Date.now() / 1000) + 86400, // Closes in 24h
    0 // BetType.BINARY
  ],
});

const { write } = useContractWrite(config);
```

### Join an Existing Bet
```javascript
const { write: joinBet } = useContractWrite({
  address: betAddress,
  abi: BetABI,
  functionName: 'joinBet',
  value: parseEther('10'),
});
```

---

## 🔐 Security

### Audits
- ✅ Internal security review (Completed)
- 🔄 External professional audit (Scheduled)
- 🔄 Bug bounty program (Coming soon)

### Security Features
- **ReentrancyGuard** - Prevents reentrancy attacks
- **Pausable** - Emergency pause functionality
- **AccessControl** - Role-based permissions
- **SafeERC20** - Safe token transfers
- **Time locks** - Delayed admin actions

### Responsible Disclosure
Found a security issue? Please email: security@loose.bet

**Do NOT** create public GitHub issues for security vulnerabilities.

---

## 🗺️ Roadmap

### Q4 2024 - Foundation
- [x] Concept and research
- [x] Technical specification
- [x] UI/UX design
- [ ] Smart contract development
- [ ] Frontend development (In Progress)

### Q1 2025 - Testing & Audit
- [ ] Testnet deployment (Alfajores)
- [ ] Internal security review
- [ ] Beta testing program
- [ ] Professional smart contract audit
- [ ] Bug fixes and optimization

### Q2 2025 - Launch
- [ ] Mainnet deployment
- [ ] Public launch
- [ ] Marketing campaign
- [ ] Partnership integrations (Valora, etc.)
- [ ] Community building

### Q3 2025 - Growth
- [ ] Mobile app (React Native)
- [ ] Advanced analytics dashboard
- [ ] New bet categories
- [ ] Governance token launch
- [ ] DAO formation

### Q4 2025 - Expansion
- [ ] Multi-chain expansion (Base, Polygon)
- [ ] NFT integration (bet receipts)
- [ ] Social features (teams, tournaments)
- [ ] API for third-party integrations

---

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### How to Contribute
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Write tests for all new features
- Follow Solidity style guide
- Use meaningful commit messages
- Update documentation
- Ensure all tests pass

---

## 📊 Project Stats

- **Language**: Solidity, TypeScript, JavaScript
- **License**: MIT
- **Chain**: CELO (Alfajores Testnet)
- **Status**: In Development
- **Team Size**: 3-4 core contributors

---

## 🌍 Community

Join our growing community:

- **Website**: [loose.bet](https://loose.bet) (Coming Soon)
- **Twitter**: [@LooseBet](https://twitter.com/loosebet)
- **Discord**: [discord.gg/loose](https://discord.gg/loose)
- **Telegram**: [t.me/loosebet](https://t.me/loosebet)
- **GitHub**: [github.com/loose-protocol](https://github.com/loose-protocol)

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **CELO Foundation** - For building an accessible mobile-first blockchain
- **OpenZeppelin** - For secure smart contract libraries
- **Chainlink** - For decentralized oracle infrastructure
- **The community** - For feedback and support

---

## 📞 Contact

- **Email**: hello@loose.bet
- **Twitter**: [@LooseBet](https://twitter.com/loosebet)
- **Discord**: Join our server for real-time chat

---

## ⚠️ Disclaimer

LOOSE is experimental software. Use at your own risk. Betting may be illegal in your jurisdiction. Please check your local laws before participating. We do not provide legal advice.

The protocol is provided "as is" without warranty of any kind. The developers assume no responsibility for any losses incurred through the use of this software.

---

## 🎯 Mission

**Democratize betting globally through blockchain technology.**

We believe betting should be transparent, fair, accessible, and community-driven. LOOSE leverages CELO's mobile-first blockchain to bring trustless betting to billions of smartphone users worldwide, especially in emerging markets where financial inclusion is low but mobile adoption is high.

Join us in building the future of peer-to-peer betting.

---

**Built with ❤️ on CELO**

*Making betting fair, transparent, and accessible for everyone.*
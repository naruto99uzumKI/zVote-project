# zVote - Private Voting on Aleo

Privacy-preserving voting system using zero-knowledge proofs on Aleo blockchain.

## Features

- 🔒 Private voting with ZK-SNARKs
- ⚡ Fast, secure transactions
- 🛡️ Bribe-resistant design
- 🌐 Leo Wallet integration

## Quick Start

### Prerequisites

- Node.js 18+
- Leo Wallet extension
- Git

### Installation

```bash
git clone https://github.com/naruto99uzumKI/zVote-project.git
cd zVote-project/frontend
npm install
npm run dev
```

Visit `http://localhost:3000`

## Usage

1. **Connect Wallet** - Click "Connect Wallet" button
2. **Browse Proposals** - View active governance proposals
3. **Cast Vote** - Click "Cast Private Vote" and approve in Leo Wallet
4. **View Results** - See aggregated tallies

## Project Structure

```
zVote-project/
├── frontend/          # React frontend
│   ├── src/
│   │   ├── pages/     # Landing, Proposals pages
│   │   ├── hooks/     # useWallet hook
│   │   └── lib/       # Wallet integration
├── protocol/          # Aleo smart contracts
│   └── main.leo       # zvote_protocol_v15.aleo
├── docs/              # Documentation
└── README.md
```

## Deployment

### Frontend

```bash
cd frontend
npm run build
# Deploy dist/ to Vercel/Netlify
```

### Protocol

```bash
cd protocol
leo deploy --network mainnet
```

## Built For

Aleo Buildathon - Demonstrating privacy-preserving governance

## License

MIT

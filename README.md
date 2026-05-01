# StellarCommerce Frontend

A modern Next.js frontend for the StellarCommerce escrow payment system. Built with TypeScript, Tailwind CSS, and Stellar SDK.

## Features

- 🛒 **Buyer Interface**: Browse products, add to cart, checkout with USDC
- 📊 **Merchant Dashboard**: View orders, release payments, track revenue
- 👛 **Freighter Wallet Integration**: Connect with Freighter browser extension
- ⚡ **Real-time Order Status**: Track escrow status on-chain
- 🎨 **Modern UI**: Responsive design with Tailwind CSS

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Blockchain**: Stellar SDK, Freighter API
- **State Management**: React Hooks

## Prerequisites

- Node.js 20+
- npm or yarn
- [Freighter Wallet](https://freighter.app) browser extension
- Stellar testnet account with USDC

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
NEXT_PUBLIC_NETWORK=testnet
NEXT_PUBLIC_CONTRACT_ID=C...  # Your deployed escrow contract
NEXT_PUBLIC_USDC_CONTRACT_ID=C...  # USDC token contract on testnet
NEXT_PUBLIC_MERCHANT_ADDRESS=G...  # Merchant Stellar address
```

### 3. Link the SDK

The frontend depends on `@stellar-commerce/sdk` from the contract repo:

```bash
# From the stellar-commerce-contract repo
cd sdk
npm install
npm run build
npm link

# Back to frontend
cd ../../stellar-commerce-frontend
npm link @stellar-commerce/sdk
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
stellar-commerce-frontend/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Landing page
│   ├── shop/              # Buyer shop interface
│   ├── merchant/          # Merchant dashboard
│   └── orders/            # Order history
├── components/
│   ├── buyer/             # Buyer-specific components
│   ├── merchant/          # Merchant-specific components
│   └── shared/            # Shared UI components
├── hooks/                 # Custom React hooks
│   └── useWallet.ts       # Freighter wallet hook
├── lib/                   # Utility functions
│   ├── stellar.ts         # Stellar SDK helpers
│   └── freighter.ts       # Freighter integration
├── types/                 # TypeScript type definitions
└── public/                # Static assets
```

## Key Components

### Wallet Connection

```tsx
import { useWallet } from "@/hooks/useWallet";

function MyComponent() {
  const { wallet, connect, disconnect } = useWallet();
  
  return (
    <button onClick={connect}>
      {wallet.isConnected ? wallet.publicKey : "Connect"}
    </button>
  );
}
```

### Escrow Client

```tsx
import { getEscrowClient, usdcToStroops } from "@/lib/stellar";

const client = getEscrowClient();
const xdr = await client.buildPayEscrow(
  buyerAddress,
  usdcToStroops(10.00),  // $10 USDC
  orderId,
  604800  // 7 days timeout
);
```

## Deployment

### Vercel (Recommended)

```bash
npm run build
vercel --prod
```

### Environment Variables for Production

Set these in your hosting platform:

- `NEXT_PUBLIC_NETWORK=mainnet`
- `NEXT_PUBLIC_CONTRACT_ID=<mainnet-contract>`
- `NEXT_PUBLIC_USDC_CONTRACT_ID=<mainnet-usdc>`

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for development guidelines.

## License

MIT

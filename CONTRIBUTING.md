# Contributing to StellarCommerce Frontend

Thank you for your interest in contributing!

## Getting Started

1. Fork the repository
2. Clone your fork locally
3. Install dependencies: `npm install`
4. Create a branch: `git checkout -b feature/your-feature-name`

## Development Guidelines

### Code Style

- **TypeScript**: Use strict typing, avoid `any`
- **Components**: Functional components with hooks
- **Naming**: 
  - Components: `PascalCase` (e.g., `ProductCard.tsx`)
  - Hooks: `camelCase` with `use` prefix (e.g., `useWallet.ts`)
  - Utilities: `camelCase` (e.g., `formatUsdc`)
- **Formatting**: Run `npm run lint` before committing

### Component Structure

```tsx
"use client"; // Only if using hooks/state

import type { MyType } from "@/types";

interface MyComponentProps {
  title: string;
  onAction: () => void;
}

export default function MyComponent({ title, onAction }: MyComponentProps) {
  return <div>{title}</div>;
}
```

## Pull Request Process

1. Update documentation if needed
2. Test thoroughly on testnet
3. Run linter: `npm run lint`
4. Build successfully: `npm run build`
5. Write clear commit messages
6. Submit PR with description and screenshots

## Priority Tasks (Drips Wave)

### 🔥 High Priority

1. **Checkout Flow Implementation** - Complete cart → escrow payment
2. **Order History Page** - Fetch and display orders
3. **Real-time Order Updates** - Poll contract for status changes
4. **Product Management** - Admin interface for products

### 🚀 Medium Priority

5. **Search & Filtering** - Product search and filters
6. **Merchant Analytics** - Revenue charts and insights
7. **Multi-token Support** - Support EURC, XLM, etc.
8. **Mobile App** - React Native version

## Questions?

Open a GitHub Discussion or issue.

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

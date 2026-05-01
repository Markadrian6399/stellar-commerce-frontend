export type Network = "mainnet" | "testnet" | "futurenet";

export interface OrderState {
  buyer: string;
  amount: bigint;
  status: "Pending" | "Released" | "Refunded" | "Disputed";
  createdAt: bigint;
  timeout: bigint;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number; // in USDC (7 decimals)
  image?: string;
  category: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  orderId: bigint;
  products: CartItem[];
  total: number;
  status: OrderState["status"];
  createdAt: Date;
  timeout: Date;
  txHash?: string;
}

export interface WalletState {
  publicKey: string | null;
  isConnected: boolean;
  balance?: string;
}

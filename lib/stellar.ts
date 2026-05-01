import { EscrowClient } from "@stellar-commerce/sdk";
import type { Network } from "@/types";

const CONTRACT_ID = process.env.NEXT_PUBLIC_CONTRACT_ID || "";
const NETWORK = (process.env.NEXT_PUBLIC_NETWORK || "testnet") as Network;
const RPC_URL = process.env.NEXT_PUBLIC_RPC_URL;

export function getEscrowClient(): EscrowClient {
  return new EscrowClient({
    contractId: CONTRACT_ID,
    network: NETWORK,
    rpcUrl: RPC_URL,
  });
}

export const STROOPS_PER_USDC = 10_000_000; // 7 decimals

export function usdcToStroops(usdc: number): bigint {
  return BigInt(Math.floor(usdc * STROOPS_PER_USDC));
}

export function stroopsToUsdc(stroops: bigint): number {
  return Number(stroops) / STROOPS_PER_USDC;
}

export function formatUsdc(stroops: bigint): string {
  return stroopsToUsdc(stroops).toFixed(2);
}

export const DEFAULT_TIMEOUT_DAYS = 7;
export const TIMEOUT_SECONDS = DEFAULT_TIMEOUT_DAYS * 24 * 60 * 60;

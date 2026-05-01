import {
  isConnected,
  getPublicKey,
  signTransaction,
  requestAccess,
} from "@stellar/freighter-api";

export async function connectWallet(): Promise<string> {
  const hasFreighter = await isConnected();
  
  if (!hasFreighter) {
    throw new Error(
      "Freighter wallet not found. Please install it from https://freighter.app"
    );
  }

  await requestAccess();
  const publicKey = await getPublicKey();
  
  if (!publicKey) {
    throw new Error("Failed to get public key from Freighter");
  }

  return publicKey;
}

export async function signAndSubmitTx(xdr: string): Promise<string> {
  const signedXdr = await signTransaction(xdr, {
    networkPassphrase: process.env.NEXT_PUBLIC_NETWORK === "mainnet"
      ? "Public Global Stellar Network ; September 2015"
      : "Test SDF Network ; September 2015",
  });

  return signedXdr;
}

export { isConnected, getPublicKey };

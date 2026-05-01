"use client";

import { useState, useEffect } from "react";
import { connectWallet, isConnected, getPublicKey } from "@/lib/freighter";
import type { WalletState } from "@/types";

export function useWallet() {
  const [wallet, setWallet] = useState<WalletState>({
    publicKey: null,
    isConnected: false,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    checkConnection();
  }, []);

  async function checkConnection() {
    try {
      const connected = await isConnected();
      if (connected) {
        const publicKey = await getPublicKey();
        setWallet({ publicKey, isConnected: true });
      }
    } catch (err) {
      console.error("Failed to check wallet connection:", err);
    }
  }

  async function connect() {
    setLoading(true);
    setError(null);
    try {
      const publicKey = await connectWallet();
      setWallet({ publicKey, isConnected: true });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to connect wallet";
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }

  function disconnect() {
    setWallet({ publicKey: null, isConnected: false });
  }

  return {
    wallet,
    connect,
    disconnect,
    loading,
    error,
  };
}

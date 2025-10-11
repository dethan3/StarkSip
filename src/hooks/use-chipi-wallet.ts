"use client";

import { useAuth, useUser } from "@clerk/nextjs";
import { useGetWallet, useCreateWallet } from "@chipi-stack/nextjs";
import { useState, useEffect } from "react";
import { ChipiWallet } from "@/types";

export function useChipiWallet() {
  const { getToken, isLoaded: isAuthLoaded } = useAuth();
  const { user, isLoaded: isUserLoaded } = useUser();
  const { getWalletAsync, isLoading: isLoadingGet } = useGetWallet();
  const { createWalletAsync, isLoading: isLoadingCreate } = useCreateWallet();
  
  const [wallet, setWallet] = useState<ChipiWallet | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isLoaded = isAuthLoaded && isUserLoaded;

  // Auto-fetch wallet when user is loaded
  useEffect(() => {
    if (isLoaded && user) {
      fetchOrCreateWallet();
    }
  }, [isLoaded, user?.id]);

  const fetchOrCreateWallet = async () => {
    if (!user?.id) {
      setError("User not authenticated");
      return null;
    }

    setIsLoading(true);
    setError(null);

    try {
      const token = await getToken();
      if (!token) {
        throw new Error("No bearer token found");
      }

      // Try to get existing wallet
      try {
        const existingWallet = await getWalletAsync({
          externalUserId: user.id,
          bearerToken: token,
        });

        if (existingWallet) {
          setWallet(existingWallet);
          return existingWallet;
        }
      } catch (err) {
        console.log("Wallet not found, creating new one...");
      }

      // Create new wallet if not exists
      const newWallet = await createWalletAsync({
        externalUserId: user.id,
        bearerToken: token,
      });

      setWallet(newWallet);
      return newWallet;
    } catch (err: any) {
      const errorMsg = err?.message || "Failed to fetch or create wallet";
      setError(errorMsg);
      console.error("Wallet error:", err);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const refreshWallet = async () => {
    return fetchOrCreateWallet();
  };

  return {
    wallet,
    isLoading: isLoading || isLoadingGet || isLoadingCreate,
    isLoaded,
    error,
    refreshWallet,
    fetchOrCreateWallet,
  };
}

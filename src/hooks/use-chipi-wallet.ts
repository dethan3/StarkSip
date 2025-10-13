"use client";

import { useGetWallet, useCreateWallet } from "@chipi-stack/nextjs";
import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { ChipiWallet } from "@/types";

export function useChipiWallet() {
  const supabase = createClient();
  const { getWalletAsync, isLoading: isLoadingGet } = useGetWallet();
  const { createWalletAsync, isLoading: isLoadingCreate } = useCreateWallet();
  
  const [wallet, setWallet] = useState<ChipiWallet | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<any>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Check auth state and auto-fetch wallet
  useEffect(() => {
    const checkUser = async () => {
      const { data: { user: supabaseUser } } = await supabase.auth.getUser();
      setUser(supabaseUser);
      setIsLoaded(true);
      
      if (supabaseUser) {
        fetchOrCreateWallet();
      }
    };

    checkUser();

    // Listen to auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchOrCreateWallet();
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const fetchOrCreateWallet = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    const supabaseUser = session?.user;
    const bearerToken = session?.access_token;

    if (!supabaseUser || !bearerToken) {
      setError("User not authenticated");
      return null;
    }

    setIsLoading(true);
    setError(null);

    try {
      // Try to get existing wallet
      try {
        const existingWallet = await getWalletAsync({
          params: {
            externalUserId: supabaseUser.id,
          },
          bearerToken,
        });

        if (existingWallet) {
          setWallet(existingWallet);
          return existingWallet;
        }
      } catch (err) {
        console.log("Wallet not found, creating new one...");
      }

      // Create new wallet if not exists
      // Generate a simple encryption key from user ID (in production, use a more secure method)
      const encryptKey = `chipi_${supabaseUser.id.substring(0, 16)}`;
      
      const newWallet = await createWalletAsync({
        params: {
          externalUserId: supabaseUser.id,
          encryptKey,
        },
        bearerToken,
      });

      setWallet(newWallet.wallet);
      return newWallet.wallet;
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
    user,
  };
}

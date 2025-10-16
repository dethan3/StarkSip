"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useCreateWallet } from "@chipi-stack/nextjs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

export default function ProfileSetupPage() {
  const router = useRouter();
  const supabase = createClient();
  const { createWalletAsync } = useCreateWallet();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [walletAddress, setWalletAddress] = useState("");

  const checkExistingProfile = useCallback(async () => {
    try {
      const response = await fetch("/api/users/profile");
      if (response.ok) {
        // User already has a profile, redirect to dashboard
        const profile = await response.json();
        if (profile && !profile.error) {
          router.push("/dashboard");
        }
      }
      // 404 or other errors are expected for new users
    } catch (err) {
      // Profile doesn't exist, continue with setup
      console.log(err)
      console.log("No existing profile found, continuing with setup");
    }
  }, [router]);

  useEffect(() => {
    checkExistingProfile();
  }, [checkExistingProfile]);

  const handleCompleteSetup = async () => {
    setLoading(true);
    setError("");

    try {
      const sessionData = (await supabase.auth.getSession()).data.session;
      const bearerToken = sessionData?.access_token;
      const user = sessionData?.user;

      if (!user || !bearerToken) {
        setError("Please sign in first");
        setLoading(false);
        return;
      }

      // Auto-generate username from user ID
      const autoUsername = `user_${user.id.slice(0, 8)}`;
      console.log("Auto-generated username:", autoUsername);

      // Auto-generate encryption key
      const autoEncryptKey = `${user.id}-${Date.now()}`;

      // Create wallet automatically
      console.log("Creating wallet...");
      const walletResponse = await createWalletAsync({
        params: {
          encryptKey: autoEncryptKey,
          externalUserId: user.id,
        },
        bearerToken,
      });

      const walletAddr = walletResponse.wallet.publicKey;
      setWalletAddress(walletAddr);
      console.log("Wallet created:", walletAddr);

      // Create profile immediately with auto-generated username
      console.log("Creating profile with:", { username: autoUsername, wallet_address: walletAddr });
      
      const response = await fetch("/api/users/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: autoUsername,
          wallet_address: walletAddr,
        }),
      });

      console.log("Profile creation response status:", response.status);

      if (!response.ok) {
        const data = await response.json();
        console.error("Profile creation error:", data);
        throw new Error(data.error || "Failed to create profile");
      }

      const profileData = await response.json();
      console.log("Profile created successfully:", profileData);

      router.push("/dashboard");
    } catch (err: any) {
      console.error("Setup error:", err);
      setError(err.message || "Failed to complete setup");
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-background to-muted">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle>Setup Your Profile</CardTitle>
          <CardDescription>
            Click the button below to create your wallet and profile automatically.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {error && (
            <div className="bg-destructive/10 text-destructive px-4 py-3 rounded-md text-sm">
              {error}
            </div>
          )}

          {walletAddress && (
            <div className="bg-muted p-4 rounded-md">
              <p className="text-sm font-medium">Your Wallet Address</p>
              <p className="text-xs text-muted-foreground font-mono mt-1 break-all">
                {walletAddress}
              </p>
            </div>
          )}

          <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 p-4 rounded-md">
            <p className="text-sm text-blue-900 dark:text-blue-100">
              ✨ We&apos;ll automatically create your username and Starknet wallet
            </p>
          </div>

          <Button
            onClick={handleCompleteSetup}
            disabled={loading}
            className="w-full"
            size="lg"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Creating Profile & Wallet...
              </>
            ) : (
              "Get Started"
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

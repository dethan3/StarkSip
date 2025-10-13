"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useChipiWallet } from "@/hooks/use-chipi-wallet";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, CheckCircle, XCircle } from "lucide-react";
import { USERNAME_REGEX, MIN_USERNAME_LENGTH, MAX_USERNAME_LENGTH } from "@/lib/constants";

export default function SetupPage() {
  const router = useRouter();
  const supabase = createClient();
  const { wallet, isLoading: isWalletLoading, user: supabaseUser } = useChipiWallet();
  
  const [username, setUsername] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [isCheckingUsername, setIsCheckingUsername] = useState(false);
  const [usernameAvailable, setUsernameAvailable] = useState<boolean | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load display name from user metadata
  useEffect(() => {
    if (supabaseUser?.user_metadata?.full_name) {
      setDisplayName(supabaseUser.user_metadata.full_name);
    }
  }, [supabaseUser]);

  const checkUsername = async (value: string) => {
    if (!value || value.length < MIN_USERNAME_LENGTH) {
      setUsernameAvailable(null);
      return;
    }

    if (!USERNAME_REGEX.test(value)) {
      setUsernameAvailable(false);
      return;
    }

    setIsCheckingUsername(true);
    try {
      const res = await fetch("/api/users/check-username", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: value }),
      });

      const data = await res.json();
      setUsernameAvailable(data.data?.available || false);
    } catch (err) {
      console.error("Error checking username:", err);
      setUsernameAvailable(null);
    } finally {
      setIsCheckingUsername(false);
    }
  };

  const handleUsernameChange = (value: string) => {
    setUsername(value.toLowerCase());
    
    // Debounce username check
    if (value.length >= MIN_USERNAME_LENGTH) {
      const timer = setTimeout(() => checkUsername(value), 500);
      return () => clearTimeout(timer);
    } else {
      setUsernameAvailable(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!usernameAvailable) {
      setError("Please choose an available username");
      return;
    }

    if (!wallet) {
      setError("Wallet not initialized. Please try again.");
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/users/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username,
          displayName: displayName || username,
          walletAddress: wallet.publicKey,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to create account");
      }

      // Redirect to dashboard
      router.push("/dashboard");
    } catch (err: any) {
      setError(err.message || "Failed to create account");
      console.error("Setup error:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getUsernameStatus = () => {
    if (username.length < MIN_USERNAME_LENGTH) return null;
    if (isCheckingUsername) return <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />;
    if (usernameAvailable === true) return <CheckCircle className="h-4 w-4 text-green-500" />;
    if (usernameAvailable === false) return <XCircle className="h-4 w-4 text-red-500" />;
    return null;
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Complete Your Profile</CardTitle>
          <CardDescription>
            Set up your creator account to start receiving tips
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 text-sm text-red-500 bg-red-50 border border-red-200 rounded">
                {error}
              </div>
            )}

            <div className="space-y-2">
              <label className="text-sm font-medium">Username *</label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  @
                </div>
                <Input
                  className="pl-7 pr-10"
                  placeholder="yourname"
                  value={username}
                  onChange={(e) => handleUsernameChange(e.target.value)}
                  required
                  minLength={MIN_USERNAME_LENGTH}
                  maxLength={MAX_USERNAME_LENGTH}
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                  {getUsernameStatus()}
                </div>
              </div>
              <p className="text-xs text-muted-foreground">
                {MIN_USERNAME_LENGTH}-{MAX_USERNAME_LENGTH} characters, letters, numbers, hyphens, and underscores only
              </p>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Display Name</label>
              <Input
                placeholder="Your Name"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                maxLength={100}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Wallet Address</label>
              <Input
                value={wallet?.publicKey || "Loading..."}
                disabled
                className="font-mono text-xs"
              />
              <p className="text-xs text-muted-foreground">
                This is your Starknet address where you'll receive tips
              </p>
            </div>

            <Button
              type="submit"
              className="w-full"
              size="lg"
              disabled={isSubmitting || !usernameAvailable || isWalletLoading}
            >
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isSubmitting ? "Creating Account..." : "Create Account"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

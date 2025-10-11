"use client";

import { useState } from "react";
import { useAuth } from "@clerk/nextjs";
import { useTransfer } from "@chipi-stack/nextjs";
import { useChipiWallet } from "@/hooks/use-chipi-wallet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TokenSymbol } from "@/types";
import { Loader2 } from "lucide-react";

interface TipTransferProps {
  recipientAddress: string;
  creatorUsername: string;
  onSuccess?: (txHash: string) => void;
  onError?: (error: string) => void;
}

export function TipTransfer({
  recipientAddress,
  creatorUsername,
  onSuccess,
  onError,
}: TipTransferProps) {
  const { getToken } = useAuth();
  const { wallet, isLoading: isWalletLoading } = useChipiWallet();
  const { transferAsync, isLoading: isTransferring } = useTransfer();

  const [amount, setAmount] = useState("");
  const [token, setToken] = useState<TokenSymbol>("USDC");
  const [encryptKey, setEncryptKey] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleTransfer = async () => {
    if (!amount || !recipientAddress || !encryptKey) {
      setError("Please fill in all required fields");
      return;
    }

    if (!wallet) {
      setError("Wallet not initialized");
      return;
    }

    setError(null);
    setSuccess(null);

    try {
      const bearerToken = await getToken();
      if (!bearerToken) {
        throw new Error("No bearer token found");
      }

      const transferResponse = await transferAsync({
        bearerToken,
        params: {
          encryptKey,
          wallet: {
            publicKey: wallet.publicKey,
            encryptedPrivateKey: wallet.encryptedPrivateKey,
          },
          amount,
          token: token as any,
          recipient: recipientAddress,
        },
      });

      console.log("Transfer response:", transferResponse);
      
      const txHash = transferResponse?.transactionHash || transferResponse?.txHash;
      setSuccess(`Transfer successful! Tx: ${txHash}`);
      
      if (onSuccess && txHash) {
        onSuccess(txHash);
      }
      
      // Reset form
      setAmount("");
      setEncryptKey("");
      setMessage("");
    } catch (err: any) {
      const errorMsg = err?.message || "Transfer failed";
      setError(errorMsg);
      console.error("Transfer error:", err);
      
      if (onError) {
        onError(errorMsg);
      }
    }
  };

  const isLoading = isWalletLoading || isTransferring;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Send a Tip to @{creatorUsername}</CardTitle>
        <CardDescription>
          Support this creator with a gasless crypto payment
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {error && (
          <div className="p-3 text-sm text-red-500 bg-red-50 border border-red-200 rounded">
            {error}
          </div>
        )}
        
        {success && (
          <div className="p-3 text-sm text-green-500 bg-green-50 border border-green-200 rounded">
            {success}
          </div>
        )}

        <div className="space-y-2">
          <label className="text-sm font-medium">Amount</label>
          <Input
            type="number"
            placeholder="10"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            min="1"
            step="0.01"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Token</label>
          <select
            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm"
            value={token}
            onChange={(e) => setToken(e.target.value as TokenSymbol)}
          >
            <option value="USDC">USDC</option>
            <option value="ETH">ETH</option>
            <option value="STRK">STRK</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Message (optional)</label>
          <Input
            placeholder="Great work!"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            maxLength={280}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Encryption Key</label>
          <Input
            type="password"
            placeholder="Enter your encryption key"
            value={encryptKey}
            onChange={(e) => setEncryptKey(e.target.value)}
          />
          <p className="text-xs text-muted-foreground">
            This key encrypts your wallet. Keep it safe!
          </p>
        </div>

        <Button
          onClick={handleTransfer}
          disabled={isLoading || !amount || !encryptKey}
          className="w-full"
          size="lg"
        >
          {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {isLoading ? "Processing..." : `Send ${amount || "0"} ${token}`}
        </Button>

        {wallet && (
          <div className="text-xs text-muted-foreground text-center">
            Wallet: {wallet.publicKey.slice(0, 10)}...{wallet.publicKey.slice(-8)}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

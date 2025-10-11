"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader2, Search, CheckCircle, XCircle } from "lucide-react";
import { formatDate, formatAddress } from "@/lib/utils";
import { getBlockExplorerUrl } from "@/lib/constants";

export default function VerifyPage() {
  const router = useRouter();
  const [invoiceId, setInvoiceId] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!invoiceId.trim()) {
      setError("Please enter an invoice ID");
      return;
    }

    setIsSearching(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch(`/api/receipts/verify?invoiceId=${encodeURIComponent(invoiceId.trim())}`);
      
      if (!res.ok) {
        if (res.status === 404) {
          throw new Error("Receipt not found. Please check the invoice ID and try again.");
        }
        throw new Error("Failed to verify receipt");
      }

      const data = await res.json();
      setResult(data.data);
    } catch (err: any) {
      setError(err.message || "Failed to verify receipt");
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-bold">Verify Receipt</h1>
            <p className="text-muted-foreground">
              Enter an invoice ID to verify a StarkSip receipt on-chain
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Search Receipt</CardTitle>
              <CardDescription>
                Enter the invoice ID from your receipt (e.g., INV-abc123xyz)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSearch} className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="INV-abc123xyz"
                    value={invoiceId}
                    onChange={(e) => setInvoiceId(e.target.value)}
                    className="flex-1"
                  />
                  <Button type="submit" disabled={isSearching}>
                    {isSearching ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <>
                        <Search className="mr-2 h-4 w-4" />
                        Verify
                      </>
                    )}
                  </Button>
                </div>

                {error && (
                  <div className="flex items-center gap-2 p-3 text-sm text-red-500 bg-red-50 border border-red-200 rounded-md">
                    <XCircle className="h-4 w-4 flex-shrink-0" />
                    <span>{error}</span>
                  </div>
                )}
              </form>
            </CardContent>
          </Card>

          {result && (
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <CardTitle>Receipt Verified</CardTitle>
                    <CardDescription>This receipt is valid and verified on-chain</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between py-2 border-b">
                  <span className="text-muted-foreground">Invoice ID</span>
                  <span className="font-mono font-medium">{result.invoiceId}</span>
                </div>

                <div className="flex justify-between py-2 border-b">
                  <span className="text-muted-foreground">Amount</span>
                  <span className="font-medium">{result.tip.amount} {result.tip.tokenSymbol}</span>
                </div>

                <div className="flex justify-between py-2 border-b">
                  <span className="text-muted-foreground">Creator</span>
                  <div className="text-right">
                    <div className="font-medium">{result.tip.creator.displayName || result.tip.creator.username}</div>
                    <button
                      onClick={() => router.push(`/@${result.tip.creator.username}`)}
                      className="text-sm text-primary hover:underline"
                    >
                      @{result.tip.creator.username}
                    </button>
                  </div>
                </div>

                <div className="flex justify-between py-2 border-b">
                  <span className="text-muted-foreground">Transaction</span>
                  <a
                    href={getBlockExplorerUrl("tx", result.tip.txHash)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-sm text-primary hover:underline"
                  >
                    {formatAddress(result.tip.txHash)}
                  </a>
                </div>

                <div className="flex justify-between py-2 border-b">
                  <span className="text-muted-foreground">Date</span>
                  <span>{formatDate(result.tip.createdAt)}</span>
                </div>

                {result.tip.refunded && (
                  <div className="flex items-center gap-2 text-orange-600 bg-orange-50 p-3 rounded-md">
                    <span className="text-sm font-medium">This tip has been refunded</span>
                  </div>
                )}

                <div className="pt-4">
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => router.push(`/receipt/${result.invoiceId}`)}
                  >
                    View Full Receipt
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Info Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">How Verification Works</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <p>
                Every tip on StarkSip is recorded on the Starknet blockchain, making it
                publicly verifiable and tamper-proof.
              </p>
              <p>
                When you verify a receipt, we check:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>The transaction exists on-chain</li>
                <li>The amount and recipient match</li>
                <li>The transaction was successful</li>
                <li>The receipt hasn't been tampered with</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

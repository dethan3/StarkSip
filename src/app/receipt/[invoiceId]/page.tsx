import { notFound } from "next/navigation";
import { getReceiptByInvoiceId } from "@/lib/db/receipts";
import { Navbar } from "@/components/navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, ExternalLink, Copy } from "lucide-react";
import { getBlockExplorerUrl } from "@/lib/constants";
import { formatDate, formatAddress } from "@/lib/utils";

interface Props {
  params: {
    invoiceId: string;
  };
}

export default async function ReceiptPage({ params }: Props) {
  const receipt = await getReceiptByInvoiceId(params.invoiceId);

  if (!receipt) {
    notFound();
  }

  const tip = receipt.tip as any;
  const creator = tip?.creator;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader className="text-center space-y-4 pb-8">
              <div className="flex justify-center">
                <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
              </div>
              <div>
                <CardTitle className="text-2xl">Payment Successful!</CardTitle>
                <p className="text-muted-foreground mt-2">
                  Your tip has been sent to @{creator?.username}
                </p>
              </div>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* Receipt Details */}
              <div className="space-y-4">
                <div className="flex justify-between py-3 border-b">
                  <span className="text-muted-foreground">Invoice ID</span>
                  <span className="font-mono font-medium">{receipt.invoiceId}</span>
                </div>

                <div className="flex justify-between py-3 border-b">
                  <span className="text-muted-foreground">Amount</span>
                  <span className="font-medium">{tip.amount} {tip.tokenSymbol}</span>
                </div>

                <div className="flex justify-between py-3 border-b">
                  <span className="text-muted-foreground">Recipient</span>
                  <div className="text-right">
                    <div className="font-medium">{creator?.displayName || creator?.username}</div>
                    <div className="text-sm text-muted-foreground">
                      @{creator?.username}
                    </div>
                  </div>
                </div>

                <div className="flex justify-between py-3 border-b">
                  <span className="text-muted-foreground">From</span>
                  <span className="font-mono text-sm">
                    {formatAddress(tip.supporterAddress)}
                  </span>
                </div>

                <div className="flex justify-between py-3 border-b">
                  <span className="text-muted-foreground">Transaction</span>
                  <a
                    href={getBlockExplorerUrl("tx", tip.txHash)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-primary hover:underline"
                  >
                    <span className="font-mono text-sm">{formatAddress(tip.txHash)}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>

                <div className="flex justify-between py-3 border-b">
                  <span className="text-muted-foreground">Date</span>
                  <span>{formatDate(tip.createdAt)}</span>
                </div>

                {tip.message && !tip.isAnonymous && (
                  <div className="py-3 border-b">
                    <div className="text-muted-foreground mb-2">Message</div>
                    <div className="text-sm p-3 bg-muted rounded-md">
                      {tip.message}
                    </div>
                  </div>
                )}

                {receipt.verified && (
                  <div className="flex items-center gap-2 text-green-600 bg-green-50 p-3 rounded-md">
                    <CheckCircle className="h-4 w-4" />
                    <span className="text-sm font-medium">Verified on-chain</span>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-4">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => {
                    const url = window.location.href;
                    navigator.clipboard.writeText(url);
                  }}
                >
                  <Copy className="mr-2 h-4 w-4" />
                  Copy Link
                </Button>
                <Button
                  className="flex-1"
                  onClick={() => {
                    const text = `I just supported @${creator?.username} on StarkSip! ${window.location.href}`;
                    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`, "_blank");
                  }}
                >
                  Share on Twitter
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

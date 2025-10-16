import { notFound } from "next/navigation";
import { getTipById } from "@/lib/database/tips";
import { getUserById } from "@/lib/database/users";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ExternalLink, Share2 } from "lucide-react";
import Link from "next/link";

export default async function ReceiptPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const tip = await getTipById(id);

  if (!tip) {
    notFound();
  }

  const creator = await getUserById(tip.creator_id);

  if (!creator) {
    notFound();
  }

  const formattedAmount = (Number(tip.amount) / 1e18).toFixed(4);
  const blockExplorerUrl = `https://starkscan.co/tx/${tip.tx_hash}`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted flex items-center justify-center p-4">
      <div className="w-full max-w-2xl space-y-6">
        {/* Success Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-500/10 mb-4">
            <CheckCircle2 className="w-8 h-8 text-green-500" />
          </div>
          <h1 className="text-3xl font-bold">Tip Sent Successfully!</h1>
          <p className="text-muted-foreground">
            Your support means a lot to {creator.display_name || creator.username}
          </p>
        </div>

        {/* Mock Transaction Warning */}
        {tip.tx_hash.startsWith('0xmock') && (
          <Card className="border-yellow-200 bg-yellow-50 dark:bg-yellow-950 dark:border-yellow-800">
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <div className="text-yellow-600 dark:text-yellow-500 text-xl">⚠️</div>
                <div>
                  <h3 className="font-semibold text-yellow-900 dark:text-yellow-100 mb-1">
                    Test Transaction
                  </h3>
                  <p className="text-sm text-yellow-800 dark:text-yellow-200">
                    This is a simulated transaction in development mode. 
                    No real funds were transferred. Real payments will be enabled soon!
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Receipt Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Receipt</span>
              <Badge variant="secondary">#{tip.id.slice(0, 8)}</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Amount */}
            <div className="text-center py-6 border-y">
              <div className="text-4xl font-bold">
                {formattedAmount} {tip.token_symbol}
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                Sent to @{creator.username}
              </p>
            </div>

            {/* Details */}
            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <span className="text-sm text-muted-foreground">To</span>
                <Link 
                  href={`/${creator.username}`}
                  className="text-sm font-medium hover:underline"
                >
                  {creator.display_name || creator.username}
                </Link>
              </div>

              {!tip.is_anonymous && tip.supporter_address && (
                <div className="flex justify-between items-start">
                  <span className="text-sm text-muted-foreground">From</span>
                  <span className="text-sm font-mono">
                    {tip.supporter_address.slice(0, 6)}...{tip.supporter_address.slice(-4)}
                  </span>
                </div>
              )}

              {tip.is_anonymous && (
                <div className="flex justify-between items-start">
                  <span className="text-sm text-muted-foreground">From</span>
                  <span className="text-sm text-muted-foreground">Anonymous</span>
                </div>
              )}

              {tip.message && (
                <div className="flex flex-col gap-1">
                  <span className="text-sm text-muted-foreground">Message</span>
                  <p className="text-sm bg-muted p-3 rounded-md">{tip.message}</p>
                </div>
              )}

              <div className="flex justify-between items-start">
                <span className="text-sm text-muted-foreground">Date</span>
                <span className="text-sm">
                  {new Date(tip.created_at).toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between items-start">
                <span className="text-sm text-muted-foreground">Transaction Hash</span>
                <a
                  href={blockExplorerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-mono hover:underline flex items-center gap-1"
                >
                  {tip.tx_hash.slice(0, 6)}...{tip.tx_hash.slice(-4)}
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {tip.block_number && (
                <div className="flex justify-between items-start">
                  <span className="text-sm text-muted-foreground">Block Number</span>
                  <span className="text-sm font-mono">{tip.block_number}</span>
                </div>
              )}

              <div className="flex justify-between items-start">
                <span className="text-sm text-muted-foreground">Network</span>
                <span className="text-sm">Starknet</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2 pt-4">
              <Button variant="outline" className="flex-1" asChild>
                <a href={blockExplorerUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View on Explorer
                </a>
              </Button>
              <Button variant="outline" className="flex-1">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>

            <Button className="w-full" asChild>
              <Link href={`/${creator.username}`}>
                Send Another Tip
              </Link>
            </Button>
          </CardContent>
        </Card>

        {/* Verification Note */}
        <Card className="bg-muted/50">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground text-center">
              This receipt is verifiable on the Starknet blockchain. 
              Anyone can verify this transaction using the transaction hash above.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

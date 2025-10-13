import { notFound } from "next/navigation";
import { getUserByUsername } from "@/lib/db/users";
import { Navbar } from "@/components/navbar";
import { TipTransfer } from "@/components/tip-transfer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Coffee, Github, Globe, Twitter } from "lucide-react";

interface Props {
  params: Promise<{
    username: string;
  }>;
}

export default async function CreatorPage({ params }: Props) {
  const { username: rawUsername } = await params;
  
  // Remove @ prefix if present
  const username = rawUsername.startsWith("@") 
    ? rawUsername.slice(1) 
    : rawUsername;

  const creator = await getUserByUsername(username);

  if (!creator) {
    notFound();
  }

  const socialLinks = creator.socialLinks as any;
  const tipSettings = creator.tipSettings as any;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Creator Info */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <Avatar className="h-20 w-20">
                      <AvatarImage src={creator.avatarUrl || undefined} />
                      <AvatarFallback>
                        {creator.displayName?.charAt(0) || creator.username.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h1 className="text-2xl font-bold">
                        {creator.displayName || creator.username}
                      </h1>
                      <p className="text-muted-foreground">@{creator.username}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {creator.bio && (
                    <p className="text-sm">{creator.bio}</p>
                  )}

                  {socialLinks && (
                    <div className="flex gap-3">
                      {socialLinks.github && (
                        <a
                          href={`https://github.com/${socialLinks.github}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-foreground"
                        >
                          <Github className="h-5 w-5" />
                        </a>
                      )}
                      {socialLinks.twitter && (
                        <a
                          href={`https://twitter.com/${socialLinks.twitter}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-foreground"
                        >
                          <Twitter className="h-5 w-5" />
                        </a>
                      )}
                      {socialLinks.website && (
                        <a
                          href={socialLinks.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-foreground"
                        >
                          <Globe className="h-5 w-5" />
                        </a>
                      )}
                    </div>
                  )}

                  {creator.walletAddress && (
                    <div className="pt-4 border-t">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Coffee className="h-4 w-4" />
                        <span>Wallet: {creator.walletAddress.slice(0, 8)}...{creator.walletAddress.slice(-6)}</span>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Suggested Amounts */}
              {tipSettings?.presetAmounts && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Suggested Amounts</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex gap-2 flex-wrap">
                      {tipSettings.presetAmounts.map((amount: number) => (
                        <div
                          key={amount}
                          className="px-4 py-2 border rounded-md text-sm font-medium"
                        >
                          ${amount}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Tip Form */}
            <div>
              {creator.walletAddress ? (
                <TipTransfer
                  recipientAddress={creator.walletAddress}
                  creatorUsername={creator.username}
                  onSuccess={(txHash) => {
                    console.log("Tip sent successfully:", txHash);
                    // TODO: Redirect to receipt page
                  }}
                  onError={(error) => {
                    console.error("Tip failed:", error);
                  }}
                />
              ) : (
                <Card>
                  <CardContent className="py-12 text-center text-muted-foreground">
                    <p>This creator hasn't set up their wallet yet.</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>

          {/* Recent Tips */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold mb-6">Recent Support</h2>
            <Card>
              <CardContent className="py-12 text-center text-muted-foreground">
                No tips yet. Be the first to support @{creator.username}!
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

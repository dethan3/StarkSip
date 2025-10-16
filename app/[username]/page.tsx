import { notFound } from "next/navigation";
import { getUserByUsername } from "@/lib/database/users";
import { getTipsByCreatorId, getCreatorStats } from "@/lib/database/tips";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Github, Twitter, Globe, Coffee } from "lucide-react";
import TipForm from "@/components/tip-form";

export default async function CreatorPage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  const creator = await getUserByUsername(username);

  if (!creator) {
    notFound();
  }

  const stats = await getCreatorStats(creator.id);
  const recentTips = await getTipsByCreatorId(creator.id, 5);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      <div className="container max-w-4xl mx-auto px-4 py-12">
        {/* Creator Header */}
        <Card className="mb-8">
          <CardContent className="pt-8">
            <div className="flex flex-col items-center text-center space-y-4">
              <Avatar className="w-24 h-24">
                <AvatarImage src={creator.avatar_url || undefined} />
                <AvatarFallback className="text-2xl">
                  {creator.display_name?.[0]?.toUpperCase() || creator.username[0].toUpperCase()}
                </AvatarFallback>
              </Avatar>

              <div>
                <h1 className="text-3xl font-bold">{creator.display_name || creator.username}</h1>
                <p className="text-muted-foreground">@{creator.username}</p>
              </div>

              {creator.bio && (
                <p className="text-muted-foreground max-w-2xl">{creator.bio}</p>
              )}

              {/* Social Links */}
              {creator.social_links && (
                <div className="flex gap-4">
                  {creator.social_links.github && (
                    <a
                      href={`https://github.com/${creator.social_links.github}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-foreground transition"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                  )}
                  {creator.social_links.twitter && (
                    <a
                      href={`https://twitter.com/${creator.social_links.twitter}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-foreground transition"
                    >
                      <Twitter className="w-5 h-5" />
                    </a>
                  )}
                  {creator.social_links.website && (
                    <a
                      href={creator.social_links.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-foreground transition"
                    >
                      <Globe className="w-5 h-5" />
                    </a>
                  )}
                </div>
              )}

              {/* Stats */}
              <div className="flex gap-8 pt-4">
                <div className="text-center">
                  <div className="text-2xl font-bold">{stats.total_tips}</div>
                  <div className="text-sm text-muted-foreground">Tips Received</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">
                    {(Number(stats.total_amount) / 1e18).toFixed(2)} STRK
                  </div>
                  <div className="text-sm text-muted-foreground">Total Amount</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tip Form */}
        <TipForm creator={creator} />

        {/* Recent Tips */}
        {recentTips.length > 0 && (
          <Card className="mt-8">
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 mb-4">
                <Coffee className="w-5 h-5" />
                <h2 className="text-xl font-semibold">Recent Supporters</h2>
              </div>
              <div className="space-y-3">
                {recentTips.map((tip) => (
                  <div
                    key={tip.id}
                    className="flex items-start gap-3 p-3 rounded-lg bg-muted/50"
                  >
                    <div className="flex-1">
                      {!tip.is_anonymous && tip.supporter_address && (
                        <p className="text-sm font-medium font-mono">
                          {tip.supporter_address.slice(0, 6)}...{tip.supporter_address.slice(-4)}
                        </p>
                      )}
                      {tip.is_anonymous && (
                        <p className="text-sm font-medium text-muted-foreground">
                          Anonymous
                        </p>
                      )}
                      {tip.message && (
                        <p className="text-sm text-muted-foreground mt-1">
                          {tip.message}
                        </p>
                      )}
                    </div>
                    <Badge variant="secondary">
                      {(Number(tip.amount) / 1e18).toFixed(2)} {tip.token_symbol}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

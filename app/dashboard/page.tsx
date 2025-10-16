import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getUserById } from "@/lib/database/users";
import { getTipsByCreatorId, getCreatorStats } from "@/lib/database/tips";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/copy-button";
import { Coffee, ExternalLink, TrendingUp, Users, Wallet, Share2 } from "lucide-react";
import Link from "next/link";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/auth/login");
  }

  const profile = await getUserById(user.id);

  if (!profile) {
    redirect("/profile/setup");
  }

  const stats = await getCreatorStats(profile.id);
  const recentTips = await getTipsByCreatorId(profile.id, 20);

  const profileUrl = `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/${profile.username}`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      <div className="container max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div className="flex items-center gap-4">
            <Avatar className="w-16 h-16">
              <AvatarImage src={profile.avatar_url || undefined} />
              <AvatarFallback className="text-xl">
                {profile.display_name?.[0]?.toUpperCase() || profile.username[0].toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-3xl font-bold">Dashboard</h1>
              <p className="text-muted-foreground">Welcome back, {profile.display_name || profile.username}!</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" asChild>
              <Link href={`/${profile.username}`}>
                <ExternalLink className="w-4 h-4 mr-2" />
                View Profile
              </Link>
            </Button>
            <Button asChild>
              <Link href="/profile/edit">Edit Profile</Link>
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Tips</CardTitle>
              <Coffee className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.total_tips}</div>
              <p className="text-xs text-muted-foreground">
                All time supporters
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Amount</CardTitle>
              <Wallet className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {(Number(stats.total_amount) / 1e18).toFixed(2)} STRK
              </div>
              <p className="text-xs text-muted-foreground">
                Total received
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Tip</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {stats.total_tips > 0 
                  ? ((Number(stats.total_amount) / 1e18) / stats.total_tips).toFixed(2)
                  : '0.00'} STRK
              </div>
              <p className="text-xs text-muted-foreground">
                Per supporter
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Share Link */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Your Tip Link</CardTitle>
            <CardDescription>Share this link to receive tips</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              <div className="flex-1 bg-muted px-4 py-2 rounded-md font-mono text-sm overflow-x-auto">
                {profileUrl}
              </div>
              <CopyButton text={profileUrl} />
            </div>
          </CardContent>
        </Card>

        {/* Recent Tips */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              Recent Tips
            </CardTitle>
            <CardDescription>
              Your latest supporters
            </CardDescription>
          </CardHeader>
          <CardContent>
            {recentTips.length === 0 ? (
              <div className="text-center py-12">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-4">
                  <Coffee className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Ready to receive tips!</h3>
                <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                  Share your profile link with your community and start receiving support from your fans!
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button asChild variant="default">
                    <Link href={`/${profile.username}`}>
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Preview Profile
                    </Link>
                  </Button>
                  <CopyButton text={profileUrl} variant="outline" />
                </div>
                <div className="mt-8 p-4 bg-muted rounded-lg text-left max-w-md mx-auto">
                  <p className="text-sm font-medium mb-2">💡 Pro Tips:</p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Share your link on social media</li>
                    <li>• Add it to your bio</li>
                    <li>• Include it in your content</li>
                    <li>• Tell your community about it!</li>
                  </ul>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {recentTips.map((tip) => (
                  <div
                    key={tip.id}
                    className="flex items-start justify-between p-4 rounded-lg border bg-card hover:bg-muted/50 transition"
                  >
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center gap-2">
                        {!tip.is_anonymous && tip.supporter_address ? (
                          <span className="font-medium font-mono text-sm">
                            {tip.supporter_address.slice(0, 6)}...{tip.supporter_address.slice(-4)}
                          </span>
                        ) : (
                          <span className="font-medium text-sm text-muted-foreground">
                            Anonymous
                          </span>
                        )}
                        <Badge variant="secondary">
                          {(Number(tip.amount) / 1e18).toFixed(2)} {tip.token_symbol}
                        </Badge>
                      </div>
                      {tip.message && (
                        <p className="text-sm text-muted-foreground">{tip.message}</p>
                      )}
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span>{new Date(tip.created_at).toLocaleDateString()}</span>
                        <a
                          href={`https://starkscan.co/tx/${tip.tx_hash}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline flex items-center gap-1"
                        >
                          View on Explorer
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

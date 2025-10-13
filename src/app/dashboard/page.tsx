"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/navbar";
import { Loader2, Coffee, Users, TrendingUp, Copy, Check } from "lucide-react";
import { User } from "@/types";

export default function DashboardPage() {
  const router = useRouter();
  const supabase = createClient();
  const [user, setUser] = useState<User | null>(null);
  const [stats, setStats] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const { data: { user: supabaseUser } } = await supabase.auth.getUser();
    if (!supabaseUser) {
      router.push("/sign-in");
      return;
    }
    fetchUserData();
  };

  const fetchUserData = async () => {
    try {
      const res = await fetch("/api/users");
      
      if (res.status === 404) {
        // User not found, redirect to setup
        router.push("/setup");
        return;
      }

      if (!res.ok) {
        throw new Error("Failed to fetch user");
      }

      const data = await res.json();
      setUser(data.data);

      // Fetch stats
      const statsRes = await fetch("/api/users/stats");
      if (statsRes.ok) {
        const statsData = await statsRes.json();
        setStats(statsData.data);
      }
    } catch (error) {
      console.error("Error fetching user:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const copyBadgeCode = () => {
    const badgeUrl = `${window.location.origin}/@${user?.username}`;
    const markdownCode = `[![Support me on StarkSip](https://img.shields.io/badge/Support%20me-StarkSip-blue)](${badgeUrl})`;
    
    navigator.clipboard.writeText(markdownCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const profileUrl = `${typeof window !== "undefined" ? window.location.origin : ""}/@${user.username}`;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Dashboard</h1>
              <p className="text-muted-foreground">
                Welcome back, {user.displayName || user.username}!
              </p>
            </div>
            <Button onClick={() => router.push("/dashboard/settings")}>
              Settings
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Total Tips</CardTitle>
                <Coffee className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats?.totalTips || 0}</div>
                <p className="text-xs text-muted-foreground">All-time tips received</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Supporters</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats?.totalSupporters || 0}</div>
                <p className="text-xs text-muted-foreground">Unique supporters</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">This Month</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">0</div>
                <p className="text-xs text-muted-foreground">Tips this month</p>
              </CardContent>
            </Card>
          </div>

          {/* Profile Link & Badge */}
          <Card>
            <CardHeader>
              <CardTitle>Your Creator Page</CardTitle>
              <CardDescription>Share this link to receive tips</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <input
                  readOnly
                  value={profileUrl}
                  className="flex-1 px-3 py-2 text-sm border rounded-md bg-muted"
                />
                <Button
                  variant="outline"
                  onClick={() => {
                    navigator.clipboard.writeText(profileUrl);
                  }}
                >
                  <Copy className="h-4 w-4" />
                </Button>
                <Button onClick={() => window.open(profileUrl, "_blank")}>
                  Visit Page
                </Button>
              </div>

              <div>
                <p className="text-sm font-medium mb-2">README Badge</p>
                <div className="flex gap-2">
                  <code className="flex-1 px-3 py-2 text-xs border rounded-md bg-muted overflow-x-auto">
                    {`[![Support me on StarkSip](https://img.shields.io/badge/Support%20me-StarkSip-blue)](${profileUrl})`}
                  </code>
                  <Button
                    variant="outline"
                    onClick={copyBadgeCode}
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Tips */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Tips</CardTitle>
              <CardDescription>Your latest received tips</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                No tips received yet. Share your link to get started!
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

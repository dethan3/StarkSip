"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useTransfer } from "@chipi-stack/nextjs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Coffee, Loader2 } from "lucide-react";
import { User } from "@/lib/types/database";

// STRK Token address on Starknet
const STRK_TOKEN_ADDRESS = "0x04718f5a0fc34cc1af16a1cdee98ffb20c31f5cd61d6ab07201858f4287c938d";

// 支付模式开关
// TODO: 等 Chipi 支付调试完成后，改为 true
const USE_REAL_PAYMENT = false;

interface TipFormProps {
  creator: User;
}

export default function TipForm({ creator }: TipFormProps) {
  const router = useRouter();
  const supabase = createClient();
  const { transferAsync, isLoading: isTransferring } = useTransfer();

  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState("");
  const [message, setMessage] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [needsProfile, setNeedsProfile] = useState(false);

  const presetAmounts = creator.tip_settings?.preset_amounts || [5, 10, 20];
  const minAmount = creator.tip_settings?.min_amount || 1;

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    return !!user;
  };

  const handleAmountSelect = (amount: number) => {
    setSelectedAmount(amount);
    setCustomAmount("");
  };

  const handleCustomAmountChange = (value: string) => {
    setCustomAmount(value);
    setSelectedAmount(null);
  };

  const getSelectedAmount = (): number | null => {
    if (selectedAmount !== null) return selectedAmount;
    if (customAmount) {
      const amount = parseFloat(customAmount);
      return isNaN(amount) ? null : amount;
    }
    return null;
  };

  const handleTipSubmit = async () => {
    const amount = getSelectedAmount();

    if (!amount || amount < minAmount) {
      setError(`Minimum tip amount is $${minAmount}`);
      return;
    }

    setLoading(true);
    setError("");

    try {
      // Check authentication
      const authenticated = await checkAuth();
      if (!authenticated) {
        setIsAuthenticated(false);
        setError("Please sign in to send a tip");
        router.push("/auth/login");
        return;
      }

      setIsAuthenticated(true);

      // Check if user has a wallet
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setError("User not found");
        return;
      }

      // Check if user has a profile with wallet
      const profileResponse = await fetch("/api/users/profile");
      if (!profileResponse.ok) {
        // User needs to setup profile first
        setNeedsProfile(true);
        setError("Please complete your profile setup first.");
        setLoading(false);
        return;
      }

      const profile = await profileResponse.json();
      if (!profile.wallet_address) {
        setNeedsProfile(true);
        setError("Please complete your profile setup first.");
        setLoading(false);
        return;
      }

      let txHash: string;
      let tipIdOnchain: number;

      if (USE_REAL_PAYMENT) {
        // ===== 真实 Chipi 支付 (使用 useTransfer hook) =====
        console.log("🔵 Using REAL Chipi payment with useTransfer");
        
        const sessionData = await supabase.auth.getSession();
        const bearerToken = sessionData.data.session?.access_token;
        const user = sessionData.data.session?.user;
        
        if (!bearerToken || !user) {
          throw new Error("Authentication required");
        }

        // 获取支付者的钱包信息
        const supporterProfile = profile; // 已经在上面获取过了
        if (!supporterProfile.wallet_address) {
          throw new Error("Supporter wallet not found");
        }

        console.log("Initiating payment via Chipi useTransfer...");
        console.log("Recipient:", creator.wallet_address);
        console.log("Amount:", amount, "STRK");
        
        // 使用 Chipi 的 useTransfer hook
        // 注意：需要用户的 encryptKey (PIN)
        // TODO: 需要添加 PIN 输入界面
        const encryptKey = `${user.id}-${Date.now()}`; // 临时使用自动生成的 key
        
        txHash = await transferAsync({
          params: {
            amount: amount.toString(), // STRK 金额
            encryptKey: encryptKey,
            wallet: {
              publicKey: supporterProfile.wallet_address,
              encryptedPrivateKey: "" // TODO: 需要存储和获取
            },
            recipient: creator.wallet_address,
            token: "STRK", // 代币符号
          },
          bearerToken,
        });
        
        console.log("✅ Payment successful! TX:", txHash);
        tipIdOnchain = Date.now();

        if (!txHash) {
          throw new Error("Transaction hash not found in payment response");
        }
      } else {
        // ===== 模拟支付（用于测试）=====
        console.log("⚠️ Using MOCK payment for testing");
        console.log("Recipient:", creator.wallet_address);
        console.log("Amount: $" + amount);
        
        // 生成模拟交易哈希
        txHash = `0xmock${Date.now().toString(16)}${Math.random().toString(16).slice(2, 10)}`;
        tipIdOnchain = Date.now();
        
        // 模拟网络延迟
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        console.log("✅ Mock payment completed");
        console.log("Mock tx_hash:", txHash);
      }

      // 保存打赏记录到数据库
      const tipResponse = await fetch("/api/tips/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          creator_id: creator.id,
          amount: (amount * 1e18).toString(),
          token_symbol: "STRK",
          token_address: STRK_TOKEN_ADDRESS,
          message,
          is_anonymous: isAnonymous,
          tx_hash: txHash,
          tip_id_onchain: tipIdOnchain,
        }),
      });

      if (!tipResponse.ok) {
        throw new Error("Failed to create tip");
      }

      const tip = await tipResponse.json();
      router.push(`/receipt/${tip.id}`);
    } catch (err: any) {
      setError(err.message || "Failed to send tip");
    } finally {
      setLoading(false);
    }
  };


  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Coffee className="w-5 h-5" />
          Buy {creator.display_name || creator.username} a coffee
        </CardTitle>
        <CardDescription>
          Show your support with a tip on Starknet
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {error && (
          <div className="bg-destructive/10 text-destructive px-4 py-3 rounded-md text-sm">
            {error}
          </div>
        )}

        {needsProfile ? (
          <div className="space-y-4">
            <div className="bg-muted p-4 rounded-md">
              <p className="text-sm font-medium mb-2">Profile Setup Required</p>
              <p className="text-sm text-muted-foreground">
                You need to complete your profile setup before sending tips.
              </p>
            </div>
            <Button
              onClick={() => router.push("/profile/setup")}
              className="w-full"
            >
              Go to Profile Setup
            </Button>
          </div>
        ) : (
          <>
            {/* Amount Selection */}
            <div className="space-y-3">
              <Label>Select Amount (USD)</Label>
              <div className="grid grid-cols-3 gap-2">
                {presetAmounts.map((amount) => (
                  <Button
                    key={amount}
                    variant={selectedAmount === amount ? "default" : "outline"}
                    onClick={() => handleAmountSelect(amount)}
                    disabled={loading}
                  >
                    ${amount}
                  </Button>
                ))}
              </div>
              <div className="space-y-2">
                <Label htmlFor="customAmount">Or enter custom amount</Label>
                <Input
                  id="customAmount"
                  type="number"
                  placeholder="Enter amount"
                  value={customAmount}
                  onChange={(e) => handleCustomAmountChange(e.target.value)}
                  disabled={loading}
                  min={minAmount}
                  step="0.01"
                />
              </div>
            </div>

            {/* Message */}
            <div className="space-y-2">
              <Label htmlFor="message">Message (Optional)</Label>
              <Input
                id="message"
                placeholder="Say something nice..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                maxLength={280}
                disabled={loading}
              />
              <p className="text-sm text-muted-foreground text-right">
                {message.length}/280
              </p>
            </div>

            {/* Anonymous */}
            <div className="flex items-center space-x-2">
              <Checkbox
                id="anonymous"
                checked={isAnonymous}
                onCheckedChange={(checked) => setIsAnonymous(checked as boolean)}
                disabled={loading}
              />
              <Label htmlFor="anonymous" className="cursor-pointer">
                Send anonymously
              </Label>
            </div>

            {/* Submit */}
            <Button
              onClick={handleTipSubmit}
              disabled={loading || !getSelectedAmount()}
              className="w-full"
              size="lg"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Coffee className="mr-2 h-4 w-4" />
                  Send {getSelectedAmount() ? `$${getSelectedAmount()}` : "Tip"}
                </>
              )}
            </Button>
          </>
        )}
      </CardContent>
    </Card>
  );
}

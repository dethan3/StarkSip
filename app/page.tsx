import { AuthButton } from "@/components/auth-button";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Coffee, Zap, Shield, Gift } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="w-full border-b border-b-foreground/10">
        <div className="container max-w-6xl mx-auto flex justify-between items-center p-4">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <Coffee className="w-6 h-6" />
            StarkSip
          </Link>
          <div className="flex items-center gap-4">
            <ThemeSwitcher />
            <AuthButton />
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex-1 flex items-center justify-center bg-gradient-to-br from-background via-background to-muted">
        <div className="container max-w-6xl mx-auto px-4 py-20">
          <div className="text-center space-y-8">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-4">
              <Coffee className="w-10 h-10 text-primary" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
              Buy Creators a Coffee
              <br />
              <span className="text-primary">on Starknet</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Support your favorite creators with crypto tips. Zero gas fees, instant payments, and verifiable on-chain receipts.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/profile/setup">
                  <Gift className="mr-2 h-5 w-5" />
                  Become a Creator
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/auth/login">Sign In</Link>
              </Button>
            </div>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20">
            <Card>
              <CardContent className="pt-6 text-center space-y-2">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-2">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg">Zero Gas Fees</h3>
                <p className="text-sm text-muted-foreground">
                  Powered by Chipi Paymaster - supporters never pay gas fees
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 text-center space-y-2">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-2">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg">Verifiable Receipts</h3>
                <p className="text-sm text-muted-foreground">
                  Every tip is recorded on-chain with verifiable receipts
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 text-center space-y-2">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-2">
                  <Coffee className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg">One-Click Tips</h3>
                <p className="text-sm text-muted-foreground">
                  Email login with automatic wallet creation - no crypto knowledge needed
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full border-t py-8">
        <div className="container max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            Powered by Starknet & Chipi SDK
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link href="/about" className="hover:text-foreground transition">
              About
            </Link>
            <Link href="/docs" className="hover:text-foreground transition">
              Docs
            </Link>
            <a
              href="https://github.com/yourusername/starksip"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Navbar } from "@/components/navbar";
import { Coffee, Zap, Shield, Github } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="flex-1 container mx-auto px-4 py-20 flex flex-col items-center justify-center text-center">
        <div className="max-w-3xl space-y-6">
          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
            Support Creators on
            <span className="text-primary"> Starknet</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            Accept gasless crypto tips with just one line in your README.
            Web3 made simple for creators and supporters.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/sign-up">
              <Button size="lg">
                <Coffee className="mr-2 h-5 w-5" />
                Become a Creator
              </Button>
            </Link>
            <Link href="/verify">
              <Button size="lg" variant="outline">
                Verify Receipt
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-muted/50 py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why StarkSip?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <Zap className="h-10 w-10 mb-4 text-primary" />
                <CardTitle>Zero Gas Fees</CardTitle>
                <CardDescription>
                  Supporters pay nothing extra. Powered by Chipi Paymaster on Starknet.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Shield className="h-10 w-10 mb-4 text-primary" />
                <CardTitle>Verifiable Receipts</CardTitle>
                <CardDescription>
                  Every tip generates an on-chain receipt that anyone can verify independently.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Coffee className="h-10 w-10 mb-4 text-primary" />
                <CardTitle>One-Click Integration</CardTitle>
                <CardDescription>
                  Add a badge to your GitHub README and start receiving tips instantly.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
                1
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Sign Up as a Creator</h3>
                <p className="text-muted-foreground">
                  Create your account with email or social login. Set up your profile and receiving address.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
                2
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Add Badge to README</h3>
                <p className="text-muted-foreground">
                  Copy the generated Markdown code and paste it into your GitHub repository README.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
                3
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Receive Tips</h3>
                <p className="text-muted-foreground">
                  Supporters click your badge, choose an amount, and send you crypto—no gas fees required.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join creators already using StarkSip to receive support from their community.
          </p>
          <Link href="/sign-up">
            <Button size="lg" variant="secondary">
              Create Your Page
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Coffee className="h-5 w-5" />
              <span className="font-bold">StarkSip</span>
            </div>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <Link href="/verify" className="hover:text-foreground">
                Verify Receipt
              </Link>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground flex items-center gap-1"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

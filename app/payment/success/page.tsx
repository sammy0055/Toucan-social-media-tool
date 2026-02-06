import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Home, DownloadCloud } from "lucide-react"
import Link from "next/link"

export default function PaymentSuccessPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="border border-success/20 bg-gradient-to-br from-card via-card to-background">
          <CardContent className="pt-8">
            <div className="flex justify-center mb-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-success/10">
                <CheckCircle className="h-8 w-8 text-success" />
              </div>
            </div>

            <div className="space-y-4 text-center mb-6">
              <div>
                <h1 className="text-2xl font-bold">Payment Successful</h1>
                <CardDescription className="mt-2">
                  Your subscription has been activated
                </CardDescription>
              </div>

              <div className="bg-muted/30 rounded-lg p-4 text-sm space-y-2 text-left">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Order ID:</span>
                  <span className="font-mono">#SH-2024-001</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Plan:</span>
                  <span className="font-medium">Pro Plan</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Amount:</span>
                  <span className="font-medium">$29.00</span>
                </div>
                <div className="flex justify-between border-t border-border pt-2">
                  <span className="text-muted-foreground">Next Billing:</span>
                  <span className="font-medium">Mar 3, 2024</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <Button
                asChild
                className="w-full gap-2 bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/20"
              >
                <Link href="/dashboard">
                  <Home className="h-4 w-4" />
                  Go to Dashboard
                </Link>
              </Button>

              <Button
                variant="outline"
                className="w-full gap-2 bg-transparent border-border/50"
              >
                <DownloadCloud className="h-4 w-4" />
                Download Invoice
              </Button>
            </div>

            <p className="text-xs text-muted-foreground text-center mt-4">
              A confirmation email has been sent to your inbox.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

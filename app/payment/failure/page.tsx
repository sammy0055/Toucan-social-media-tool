import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle, Home, RefreshCw } from "lucide-react"
import Link from "next/link"

export default function PaymentFailurePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="border border-destructive/20 bg-gradient-to-br from-card via-card to-background">
          <CardContent className="pt-8">
            <div className="flex justify-center mb-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10">
                <AlertCircle className="h-8 w-8 text-destructive" />
              </div>
            </div>

            <div className="space-y-4 text-center mb-6">
              <div>
                <h1 className="text-2xl font-bold">Payment Failed</h1>
                <CardDescription className="mt-2">
                  We couldn't process your payment
                </CardDescription>
              </div>

              <div className="bg-destructive/5 rounded-lg p-4 text-sm text-left space-y-2">
                <p className="text-destructive font-medium">
                  Your card was declined
                </p>
                <p className="text-muted-foreground">
                  Please check your card details and try again. If the problem persists, contact your bank or try a different payment method.
                </p>
              </div>

              <div className="bg-muted/30 rounded-lg p-4 text-sm space-y-2 text-left">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Plan:</span>
                  <span className="font-medium">Pro Plan</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Amount:</span>
                  <span className="font-medium">$29.00</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <Button
                asChild
                className="w-full gap-2 bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/20"
              >
                <Link href="/checkout">
                  <RefreshCw className="h-4 w-4" />
                  Try Again
                </Link>
              </Button>

              <Button
                asChild
                variant="outline"
                className="w-full gap-2 bg-transparent border-border/50"
              >
                <Link href="/dashboard">
                  <Home className="h-4 w-4" />
                  Back to Dashboard
                </Link>
              </Button>
            </div>

            <div className="pt-4 space-y-2">
              <p className="text-xs text-muted-foreground">
                Need help? <a href="#" className="text-primary hover:underline">Contact support</a>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

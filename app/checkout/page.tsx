import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { CreditCard, Lock, CheckCircle } from "lucide-react"

export default function CheckoutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl grid gap-8 md:grid-cols-2">
        {/* Order Summary */}
        <Card className="border border-border/50 bg-gradient-to-br from-card via-card to-background">
          <CardHeader>
            <CardTitle>Order Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-border/50">
              <div>
                <p className="font-medium">Pro Plan</p>
                <p className="text-sm text-muted-foreground">Monthly subscription</p>
              </div>
              <span className="font-semibold">$29.00</span>
            </div>

            <div className="flex items-center justify-between py-3 border-b border-border/50">
              <p className="text-muted-foreground">Subtotal</p>
              <span>$29.00</span>
            </div>

            <div className="flex items-center justify-between py-3 border-b border-border/50">
              <p className="text-muted-foreground">Tax</p>
              <span>$2.32</span>
            </div>

            <div className="flex items-center justify-between py-4 border-t border-border/50">
              <p className="font-semibold">Total</p>
              <span className="text-2xl font-bold">$31.32</span>
            </div>

            <div className="rounded-lg bg-success/10 border border-success/20 p-4 space-y-2">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-success" />
                <p className="font-medium text-sm">First 14 days free</p>
              </div>
              <p className="text-xs text-muted-foreground">
                After your trial, you'll be charged $29/month. Cancel anytime.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Payment Form */}
        <Card className="border border-border/50 bg-gradient-to-br from-card via-card to-background">
          <CardHeader>
            <CardTitle>Payment Method</CardTitle>
            <CardDescription>Secure payment powered by Stripe</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Cardholder Name */}
            <div className="space-y-2">
              <Label htmlFor="name">Cardholder Name</Label>
              <Input
                id="name"
                placeholder="John Doe"
              />
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
              />
            </div>

            {/* Card Details */}
            <div className="space-y-2">
              <Label htmlFor="card">Card Number</Label>
              <div className="relative">
                <Input
                  id="card"
                  placeholder="4242 4242 4242 4242"
                  className="pr-12"
                />
                <CreditCard className="absolute right-3 top-2.5 h-5 w-5 text-muted-foreground" />
              </div>
            </div>

            {/* Expiry & CVC */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="expiry">Expiry Date</Label>
                <Input
                  id="expiry"
                  placeholder="MM/YY"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cvc">CVC</Label>
                <div className="relative">
                  <Input
                    id="cvc"
                    placeholder="123"
                    className="pr-10"
                  />
                  <Lock className="absolute right-3 top-2.5 h-4 w-4 text-muted-foreground" />
                </div>
              </div>
            </div>

            {/* Billing Address */}
            <div className="space-y-2">
              <Label htmlFor="address">Billing Address</Label>
              <Input
                id="address"
                placeholder="123 Main Street"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="city">City</Label>
                <Input id="city" placeholder="San Francisco" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="zip">ZIP Code</Label>
                <Input id="zip" placeholder="94102" />
              </div>
            </div>

            {/* Submit Button */}
            <Button
              asChild
              className="w-full gap-2 bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/20"
            >
              <Link href="/payment/success">
                <Lock className="h-4 w-4" />
                Complete Payment
              </Link>
            </Button>

            <p className="text-xs text-center text-muted-foreground">
              Your payment information is secure and encrypted.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

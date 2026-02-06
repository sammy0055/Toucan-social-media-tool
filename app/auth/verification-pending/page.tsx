import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { CheckCircle, Clock, ArrowRight } from "lucide-react"

export default function VerificationPendingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="border border-border/50 bg-gradient-to-br from-card via-card to-background">
          <CardContent className="pt-8">
            <div className="flex justify-center mb-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Clock className="h-8 w-8 text-primary" />
              </div>
            </div>

            <div className="space-y-4 text-center mb-6">
              <div>
                <h1 className="text-2xl font-bold">Verification Pending</h1>
                <CardDescription className="mt-2">
                  Check your email to complete account setup
                </CardDescription>
              </div>

              <div className="bg-muted/30 rounded-lg p-4 text-sm text-left space-y-2">
                <p className="font-medium">What's next?</p>
                <ol className="space-y-2 text-muted-foreground list-inside list-decimal">
                  <li>Check your inbox for a verification email</li>
                  <li>Click the verification link in the email</li>
                  <li>You'll be directed to confirm your account</li>
                  <li>Complete your profile setup</li>
                </ol>
              </div>
            </div>

            <div className="space-y-3">
              <Button
                asChild
                className="w-full gap-2 bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/20"
              >
                <Link href="/auth/verify-email">
                  Enter Verification Code
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>

              <Button
                variant="outline"
                className="w-full bg-transparent border-border/50"
              >
                Resend Email
              </Button>
            </div>

            <p className="text-xs text-muted-foreground text-center mt-4">
              Didn't receive the email? Check your spam folder or wait a few minutes.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

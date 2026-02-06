import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { CreditCard, CheckCircle, ArrowRight } from "lucide-react"

const plans = [
  {
    name: "Starter",
    price: "$9",
    period: "per month",
    description: "Perfect for getting started",
    features: [
      "3 social accounts",
      "50 posts per month",
      "Basic analytics",
      "Email support",
    ],
    cta: "Get Started",
  },
  {
    name: "Pro",
    price: "$29",
    period: "per month",
    description: "For growing stores",
    features: [
      "Unlimited accounts",
      "Unlimited posts",
      "Advanced analytics",
      "Priority support",
      "Team members",
      "Custom branding",
    ],
    cta: "Start Free Trial",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "contact sales",
    description: "For large retailers",
    features: [
      "Everything in Pro",
      "Dedicated account manager",
      "Custom integrations",
      "Advanced security",
      "SLA guarantee",
    ],
    cta: "Contact Sales",
  },
]

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-primary/5">
      {/* Header */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold sm:text-5xl text-balance">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose the perfect plan for your retail store. All plans include a 14-day free trial.
          </p>
        </div>
      </div>

      {/* Pricing Cards */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`border-border/50 bg-gradient-to-br from-card via-card to-background transition-all ${
                plan.highlighted
                  ? "ring-2 ring-primary md:scale-105"
                  : ""
              }`}
            >
              <CardHeader>
                <CardTitle>{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Price */}
                <div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground">{plan.period}</span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-3">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button
                  asChild
                  className={`w-full ${
                    plan.highlighted
                      ? "bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/20"
                      : "bg-transparent border-border/50"
                  }`}
                  variant={plan.highlighted ? "default" : "outline"}
                >
                  <Link href="/auth/signup">
                    {plan.cta}
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold sm:text-4xl">Frequently Asked Questions</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
          <Card className="border border-border/50 bg-gradient-to-br from-card via-card to-background">
            <CardHeader>
              <CardTitle className="text-lg">Can I cancel anytime?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Yes, you can cancel your subscription at any time with no penalties or long-term contracts required.
              </p>
            </CardContent>
          </Card>

          <Card className="border border-border/50 bg-gradient-to-br from-card via-card to-background">
            <CardHeader>
              <CardTitle className="text-lg">Do you offer refunds?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Yes, we offer a 30-day money-back guarantee if you're not satisfied with our service.
              </p>
            </CardContent>
          </Card>

          <Card className="border border-border/50 bg-gradient-to-br from-card via-card to-background">
            <CardHeader>
              <CardTitle className="text-lg">What payment methods do you accept?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                We accept all major credit cards, PayPal, and bank transfers for enterprise customers.
              </p>
            </CardContent>
          </Card>

          <Card className="border border-border/50 bg-gradient-to-br from-card via-card to-background">
            <CardHeader>
              <CardTitle className="text-lg">Can I upgrade or downgrade?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Absolutely, you can change your plan at any time. Changes take effect immediately.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="rounded-2xl border border-primary/20 bg-gradient-to-r from-primary/10 to-accent/10 p-8 sm:p-12">
          <div className="text-center space-y-6">
            <h2 className="text-3xl font-bold sm:text-4xl">
              Ready to get started?
            </h2>
            <p className="text-lg text-muted-foreground">
              Start your free 14-day trial today. No credit card required.
            </p>
            <Button
              asChild
              size="lg"
              className="gap-2 bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/20"
            >
              <Link href="/auth/signup">
                Start Your Free Trial
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { Sparkles, LogIn, UserPlus, Lock, CheckCircle, CreditCard, Settings, BarChart3, Calendar, Lightbulb } from "lucide-react"

const pages = [
  {
    category: "Public Pages",
    items: [
      { name: "Landing Page", href: "/landing", icon: Sparkles },
      { name: "Pricing", href: "/pricing", icon: CreditCard },
    ],
  },
  {
    category: "Authentication",
    items: [
      { name: "Sign Up", href: "/auth/signup", icon: UserPlus },
      { name: "Login", href: "/auth/login", icon: LogIn },
      { name: "Forgot Password", href: "/auth/forgot-password", icon: Lock },
      { name: "Verify Email", href: "/auth/verify-email", icon: CheckCircle },
      { name: "Verification Pending", href: "/auth/verification-pending", icon: CheckCircle },
    ],
  },
  {
    category: "Dashboard & Content Creation",
    items: [
      { name: "Dashboard", href: "/dashboard", icon: BarChart3 },
      { name: "Create/Ideas", href: "/create", icon: Lightbulb },
      { name: "Posting Ideas Only", href: "/ideas", icon: Lightbulb },
      { name: "Calendar", href: "/calendar", icon: Calendar },
      { name: "Analytics", href: "/analytics", icon: BarChart3 },
      { name: "Connections", href: "/connections", icon: Settings },
      { name: "Settings", href: "/settings", icon: Settings },
    ],
  },
  {
    category: "Account Management",
    items: [
      { name: "Account Settings", href: "/account", icon: Settings },
    ],
  },
  {
    category: "Payment Flow",
    items: [
      { name: "Checkout", href: "/checkout", icon: CreditCard },
      { name: "Payment Success", href: "/payment/success", icon: CheckCircle },
      { name: "Payment Failure", href: "/payment/failure", icon: Lock },
    ],
  },
]

export default function SiteMapPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 p-4 sm:p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">SocialHub - Sitemap</h1>
          <p className="text-muted-foreground">Navigation rapide vers toutes les pages de l'application</p>
        </div>

        <div className="space-y-8">
          {pages.map((section) => (
            <div key={section.category}>
              <h2 className="text-2xl font-bold mb-4 text-primary">{section.category}</h2>
              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                {section.items.map((page) => {
                  const Icon = page.icon
                  return (
                    <Button
                      key={page.href}
                      asChild
                      variant="outline"
                      className="h-auto justify-start gap-3 border-border/50 bg-card hover:border-primary/30 hover:bg-primary/5"
                    >
                      <Link href={page.href}>
                        <Icon className="h-4 w-4 text-primary" />
                        <span className="text-left">
                          <div className="font-semibold text-sm">{page.name}</div>
                          <div className="text-xs text-muted-foreground">{page.href}</div>
                        </span>
                      </Link>
                    </Button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        <Card className="mt-12 border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle>Guide de Navigation</CardTitle>
            <CardDescription>
              Comment tester l'application
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">Pour parcourir les pages:</h4>
              <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
                <li>Cliquez sur n'importe quel bouton ci-dessus pour naviguer vers la page</li>
                <li>Utilisez les liens dans la navigation de chaque page</li>
                <li>Cliquez sur les éléments interactifs pour voir les modifications d'état</li>
              </ol>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Flux principaux à tester:</h4>
              <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
                <li>Signup → Verify Email → Dashboard</li>
                <li>Login → Dashboard → Create Post</li>
                <li>Forgot Password → Reset Email</li>
                <li>Pricing → Checkout → Payment Success/Failure</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

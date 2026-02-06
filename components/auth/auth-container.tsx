import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ReactNode } from "react"
import Link from "next/link"
import { Sparkles } from "lucide-react"

interface AuthContainerProps {
  title: string
  description: string
  children: ReactNode
  footerText?: string
  footerLink?: {
    text: string
    href: string
  }
}

export function AuthContainer({
  title,
  description,
  children,
  footerText,
  footerLink,
}: AuthContainerProps) {
  return (
    <div className="space-y-6">
      {/* Logo */}
      <div className="flex items-center justify-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-r from-primary to-accent">
          <Sparkles className="h-5 w-5 text-white" />
        </div>
        <span className="font-bold text-lg">SocialHub</span>
      </div>

      {/* Card */}
      <Card className="border border-border/50 bg-gradient-to-br from-card via-card to-background">
        <CardHeader className="space-y-2">
          <CardTitle className="text-center text-2xl">{title}</CardTitle>
          <CardDescription className="text-center">{description}</CardDescription>
        </CardHeader>
        <CardContent>
          {children}
        </CardContent>
      </Card>

      {/* Footer */}
      {footerText && footerLink && (
        <div className="text-center text-sm text-muted-foreground">
          {footerText}{" "}
          <Link
            href={footerLink.href}
            className="font-medium text-primary hover:text-primary/80 transition-colors"
          >
            {footerLink.text}
          </Link>
        </div>
      )}
    </div>
  )
}

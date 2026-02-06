"use client"

import React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AlertCircle, CheckCircle, Loader2 } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import Link from "next/link"

export function VerifyEmailForm() {
  const [isLoading, setIsLoading] = useState(false)
  const [code, setCode] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [verified, setVerified] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!code) {
      setError("Verification code is required")
      return
    }
    if (code.length < 6) {
      setError("Verification code must be 6 digits")
      return
    }

    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      setVerified(true)
    }, 2000)
  }

  if (verified) {
    return (
      <div className="space-y-4">
        <div className="flex justify-center">
          <CheckCircle className="h-12 w-12 text-success" />
        </div>
        <div className="text-center space-y-2">
          <h3 className="font-semibold text-lg">Email verified</h3>
          <p className="text-sm text-muted-foreground">
            Your email has been successfully verified. You can now access your account.
          </p>
        </div>
        <Button
          asChild
          className="w-full gap-2 bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/20"
        >
          <Link href="/auth/login">Continue to Dashboard</Link>
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="space-y-2">
        <Label htmlFor="code">Verification Code</Label>
        <Input
          id="code"
          type="text"
          placeholder="000000"
          value={code}
          onChange={(e) => {
            setCode(e.target.value.replace(/\D/g, "").slice(0, 6))
            setError(null)
          }}
          maxLength={6}
          disabled={isLoading}
          className="text-center text-2xl tracking-widest font-mono"
        />
        <p className="text-xs text-muted-foreground">
          Check your email for the 6-digit verification code.
        </p>
      </div>

      <Button
        type="submit"
        disabled={isLoading}
        className="w-full gap-2 bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/20"
      >
        {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
        {isLoading ? "Verifying..." : "Verify Email"}
      </Button>

      <Button
        type="button"
        variant="outline"
        className="w-full bg-transparent border-border/50"
      >
        Resend Code
      </Button>
    </form>
  )
}

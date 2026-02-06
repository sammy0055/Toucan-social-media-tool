import { AuthContainer } from "@/components/auth/auth-container"
import { VerifyEmailForm } from "@/components/auth/verify-email-form"

export default function VerifyEmailPage() {
  return (
    <AuthContainer
      title="Verify Email"
      description="Enter the verification code we sent to your email"
      footerText="Don't have the code?"
      footerLink={{ text: "Request new code", href: "#" }}
    >
      <VerifyEmailForm />
    </AuthContainer>
  )
}

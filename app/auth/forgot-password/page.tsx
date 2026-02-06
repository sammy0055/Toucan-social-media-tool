import { AuthContainer } from "@/components/auth/auth-container"
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form"

export default function ForgotPasswordPage() {
  return (
    <AuthContainer
      title="Reset Password"
      description="Enter your email to receive password reset instructions"
      footerText="Remember your password?"
      footerLink={{ text: "Sign in", href: "/auth/login" }}
    >
      <ForgotPasswordForm />
    </AuthContainer>
  )
}

import { AuthContainer } from "@/components/auth/auth-container"
import { SignupForm } from "@/components/auth/signup-form"

export default function SignupPage() {
  return (
    <AuthContainer
      title="Create Account"
      description="Get started with SocialHub and grow your social media presence"
      footerText="Already have an account?"
      footerLink={{ text: "Sign in", href: "/auth/login" }}
    >
      <SignupForm />
    </AuthContainer>
  )
}

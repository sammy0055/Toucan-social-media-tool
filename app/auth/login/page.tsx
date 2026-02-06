import { AuthContainer } from "@/components/auth/auth-container"
import { LoginForm } from "@/components/auth/login-form"

export default function LoginPage() {
  return (
    <AuthContainer
      title="Welcome Back"
      description="Sign in to your SocialHub account"
      footerText="Don't have an account?"
      footerLink={{ text: "Sign up", href: "/auth/signup" }}
    >
      <LoginForm />
    </AuthContainer>
  )
}

/**
 * ROUTING STRUCTURE & NAVIGATION GUIDE
 * Complete application routing and navigation pathways
 */

// ============================================
// AUTHENTICATION FLOW ROUTING
// ============================================

// Public Auth Routes (No authentication required)
export const AUTH_ROUTES = {
  // Landing page - main entry point
  LANDING: "/",

  // Signup flow
  SIGNUP: "/auth/signup",
  VERIFY_EMAIL: "/auth/verify-email",
  VERIFICATION_PENDING: "/auth/verification-pending",

  // Login flow
  LOGIN: "/auth/login",
  FORGOT_PASSWORD: "/auth/forgot-password",

  // Payment after signup
  CHECKOUT: "/checkout",
}

// ============================================
// ACCOUNT MANAGEMENT ROUTES
// ============================================

export const ACCOUNT_ROUTES = {
  // Main account dashboard
  ACCOUNT: "/account",

  // Account sub-pages (Profile, Password, Billing, Security)
  // Accessed via tabs on /account page
  PROFILE: "/account?tab=profile",
  PASSWORD: "/account?tab=password",
  BILLING: "/account?tab=billing",
  SECURITY: "/account?tab=security",
}

// ============================================
// DASHBOARD & PROTECTED ROUTES
// ============================================

export const DASHBOARD_ROUTES = {
  // Main dashboard
  DASHBOARD: "/dashboard",

  // Content creation
  CREATE: "/create",
  SCHEDULE: "/calendar",

  // Analytics & insights
  ANALYTICS: "/analytics",

  // Social connections
  CONNECTIONS: "/connections",

  // App settings
  SETTINGS: "/settings",
}

// ============================================
// PAYMENT & BILLING ROUTES
// ============================================

export const PAYMENT_ROUTES = {
  // Checkout page for new subscriptions
  CHECKOUT: "/checkout",

  // After payment processing
  SUCCESS: "/payment/success",
  FAILURE: "/payment/failure",

  // Pricing page
  PRICING: "/pricing",

  // Billing management (within account)
  BILLING_HISTORY: "/account?tab=billing",
}

// ============================================
// NAVIGATION PATHWAYS & USER FLOWS
// ============================================

/**
 * FLOW 1: NEW USER SIGNUP & ONBOARDING
 * Landing → Signup → Email Verification → Dashboard
 */
export const SIGNUP_FLOW = [
  AUTH_ROUTES.LANDING,         // User views landing page
  AUTH_ROUTES.SIGNUP,           // User clicks "Sign Up"
  AUTH_ROUTES.VERIFY_EMAIL,     // User enters verification code
  DASHBOARD_ROUTES.DASHBOARD,   // Redirected to dashboard after verification
]

/**
 * FLOW 2: RETURNING USER LOGIN
 * Landing → Login → Dashboard
 */
export const LOGIN_FLOW = [
  AUTH_ROUTES.LANDING,          // User views landing page
  AUTH_ROUTES.LOGIN,            // User clicks "Sign In"
  DASHBOARD_ROUTES.DASHBOARD,   // Redirected to dashboard after successful login
]

/**
 * FLOW 3: PASSWORD RESET
 * Login → Forgot Password → Check Email → Reset → Login
 */
export const PASSWORD_RESET_FLOW = [
  AUTH_ROUTES.LOGIN,                // User clicks "Forgot?" on login
  AUTH_ROUTES.FORGOT_PASSWORD,      // User enters email
  AUTH_ROUTES.VERIFICATION_PENDING, // User checks email
  AUTH_ROUTES.LOGIN,                // User logs in with new password
]

/**
 * FLOW 4: UPGRADE SUBSCRIPTION (PRICING)
 * Dashboard → Pricing → Checkout → Payment Success → Dashboard
 */
export const UPGRADE_FLOW = [
  DASHBOARD_ROUTES.DASHBOARD,   // User clicks "Upgrade Plan"
  PAYMENT_ROUTES.PRICING,       // User views pricing page
  PAYMENT_ROUTES.CHECKOUT,      // User selects plan and enters payment info
  PAYMENT_ROUTES.SUCCESS,       // Payment processed successfully
  DASHBOARD_ROUTES.DASHBOARD,   // User returns to dashboard
]

/**
 * FLOW 5: ACCOUNT MANAGEMENT
 * Dashboard → Account Settings → Profile/Password/Billing/Security
 */
export const ACCOUNT_MANAGEMENT_FLOW = [
  DASHBOARD_ROUTES.DASHBOARD,   // User views dashboard
  ACCOUNT_ROUTES.ACCOUNT,       // User clicks account settings
  // User can navigate between tabs:
  // - Profile: Update store name, email, phone
  // - Password: Change password
  // - Billing: View subscription and billing history
  // - Security: 2FA, sessions, logout options
]

// ============================================
// COMPONENT NAVIGATION MAPPING
// ============================================

/**
 * Landing Page Navigation
 * - Sign In button → /auth/login
 * - Get Started button → /auth/signup
 * - Upgrade Plan button (footer) → /pricing
 * - Learn More button → scroll to #features
 */

/**
 * Signup Page Navigation
 * - Create Account button → /auth/verify-email (after form submission)
 * - Already have account? → /auth/login
 * - Terms/Privacy links → external
 */

/**
 * Login Page Navigation
 * - Sign In button → /dashboard (after successful auth)
 * - Forgot password? → /auth/forgot-password
 * - Don't have account? → /auth/signup
 */

/**
 * Dashboard Sidebar Navigation
 * - Dashboard → /dashboard
 * - Posting Ideas → /create
 * - Create Post → /create?tab=create
 * - Calendar → /calendar
 * - Analytics → /analytics
 * - Connections → /connections
 * - Settings → /settings
 * - Account → /account
 * - Sign Out → /auth/login (after logout)
 */

/**
 * Dashboard Header Navigation
 * - Title/Logo → /dashboard
 * - Upgrade Plan button → /pricing
 */

/**
 * Account Settings Navigation
 * - Profile tab → Update store information
 * - Password tab → Change password
 * - Billing tab → View subscription, billing history
 * - Security tab → 2FA, sessions, sign out all devices
 * - Footer: Sign Out → /auth/login
 */

/**
 * Payment Pages Navigation
 * - Checkout: Complete Payment → /payment/success or /payment/failure
 * - Success: Go to Dashboard → /dashboard
 * - Success: Download Invoice → Invoice PDF download
 * - Failure: Try Again → /checkout
 * - Failure: Back to Dashboard → /dashboard
 */

// ============================================
// PROTECTED ROUTE REDIRECTS
// ============================================

/**
 * User is logged in but tries to access:
 * - /auth/signup → redirect to /dashboard
 * - /auth/login → redirect to /dashboard
 * - /auth/forgot-password → redirect to /dashboard
 *
 * User is NOT logged in but tries to access:
 * - /dashboard → redirect to /auth/login
 * - /create → redirect to /auth/login
 * - /account → redirect to /auth/login
 * - /pricing → allow access (public page)
 * - / → allow access (landing page)
 */

// ============================================
// QUERY PARAMETERS & STATE MANAGEMENT
// ============================================

/**
 * Account Page Tabs
 * /account?tab=profile
 * /account?tab=password
 * /account?tab=billing
 * /account?tab=security
 *
 * Create Page Tabs
 * /create?tab=create
 * /create?tab=ideas
 *
 * Success Redirect
 * /payment/success?orderId=SH-2024-001&plan=pro
 */

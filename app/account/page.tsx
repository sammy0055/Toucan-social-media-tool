import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { AccountSettings } from "@/components/account/account-settings"

export default function AccountPage() {
  return (
    <DashboardLayout
      title="Account Settings"
      description="Manage your account information and preferences"
    >
      <AccountSettings />
    </DashboardLayout>
  )
}

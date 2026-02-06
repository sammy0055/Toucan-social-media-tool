import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { SettingsPanel } from "@/components/settings/settings-panel"

export default function SettingsPage() {
  return (
    <DashboardLayout
      title="Settings"
      description="Manage your account and preferences"
    >
      <SettingsPanel />
    </DashboardLayout>
  )
}

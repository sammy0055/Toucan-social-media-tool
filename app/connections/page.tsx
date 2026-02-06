import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { SocialConnections } from "@/components/connections/social-connections"

export default function ConnectionsPage() {
  return (
    <DashboardLayout
      title="Social Connections"
      description="Manage your connected social media accounts"
    >
      <SocialConnections />
    </DashboardLayout>
  )
}

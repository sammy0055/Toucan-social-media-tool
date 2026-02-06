import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { AnalyticsDashboard } from "@/components/analytics/analytics-dashboard"

export default function AnalyticsPage() {
  return (
    <DashboardLayout
      title="Analytics"
      description="Track your social media performance"
    >
      <AnalyticsDashboard />
    </DashboardLayout>
  )
}

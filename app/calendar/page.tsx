import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { PostCalendar } from "@/components/calendar/post-calendar"

export default function CalendarPage() {
  return (
    <DashboardLayout
      title="Content Calendar"
      description="Plan and schedule your social media posts"
    >
      <PostCalendar />
    </DashboardLayout>
  )
}

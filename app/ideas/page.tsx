"use client"

import { useRouter } from "next/navigation"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { PostingIdeas } from "@/components/create/posting-ideas"

export default function PostingIdeasPage() {
  const router = useRouter()

  const handleSelectIdea = (idea: {
    postType: string
    tone: string
    text: string
    title: string
  }) => {
    // Store the idea in sessionStorage and redirect to create page
    sessionStorage.setItem("selectedIdea", JSON.stringify(idea))
    router.push("/create?tab=create&fromIdea=true")
  }

  return (
    <DashboardLayout
      title="Posting Ideas"
      description="Get ready-to-post content ideas in under 30 seconds"
    >
      <PostingIdeas onSelectIdea={handleSelectIdea} />
    </DashboardLayout>
  )
}

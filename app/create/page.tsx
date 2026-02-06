"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { PostCreator } from "@/components/create/post-creator"
import { PostingIdeas } from "@/components/create/posting-ideas"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { PenSquare, Lightbulb, Sparkles } from "lucide-react"
import { Suspense } from "react"
import Loading from "./loading"

interface SelectedIdea {
  postType: string
  tone: string
  text: string
  title: string
}

export default function CreatePostPage() {
  const searchParams = useSearchParams()
  const tabParam = searchParams.get("tab")
  const fromIdea = searchParams.get("fromIdea")
  
  const [activeTab, setActiveTab] = useState(tabParam === "create" ? "create" : "ideas")
  const [selectedIdea, setSelectedIdea] = useState<SelectedIdea | null>(null)

  // Check for idea from sessionStorage (when coming from /ideas page)
  useEffect(() => {
    if (fromIdea === "true") {
      const storedIdea = sessionStorage.getItem("selectedIdea")
      if (storedIdea) {
        try {
          const idea = JSON.parse(storedIdea) as SelectedIdea
          setSelectedIdea(idea)
          setActiveTab("create")
          sessionStorage.removeItem("selectedIdea")
        } catch {
          // Ignore parsing errors
        }
      }
    }
  }, [fromIdea])

  // Update tab when URL param changes
  useEffect(() => {
    if (tabParam === "create") {
      setActiveTab("create")
    }
  }, [tabParam])

  const handleSelectIdea = (idea: SelectedIdea) => {
    setSelectedIdea(idea)
    setActiveTab("create")
  }

  return (
    <DashboardLayout
      title="Create & Publish"
      description="Generate ideas with AI or create posts manually"
    >
      <Suspense fallback={<Loading />}>
        <div className="space-y-6">
          {/* Modern Tab Navigation */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full sm:w-auto">
              <TabsList className="grid w-full sm:w-auto grid-cols-2 bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/10">
                <TabsTrigger value="ideas" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent data-[state=active]:text-primary-foreground">
                  <Sparkles className="h-4 w-4" />
                  Get Ideas
                </TabsTrigger>
                <TabsTrigger value="create" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent data-[state=active]:text-primary-foreground">
                  <PenSquare className="h-4 w-4" />
                  Create
                </TabsTrigger>
              </TabsList>
            </Tabs>

            {activeTab === "ideas" && (
              <Badge variant="secondary" className="w-fit gap-1">
                <Lightbulb className="h-3 w-3" />
                AI-Powered
              </Badge>
            )}
          </div>

          {/* Tab Contents */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsContent value="ideas" className="mt-0">
              <PostingIdeas onSelectIdea={handleSelectIdea} />
            </TabsContent>

            <TabsContent value="create" className="mt-0">
              <PostCreator 
                initialText={selectedIdea?.text} 
                initialTone={selectedIdea?.tone}
                ideaTitle={selectedIdea?.title}
                onClearIdea={() => setSelectedIdea(null)}
              />
            </TabsContent>
          </Tabs>
        </div>
      </Suspense>
    </DashboardLayout>
  )
}

"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { ImageLibrary } from "./image-library"
import { PostPreview } from "./post-preview"
import { AICopywriter } from "./ai-copywriter"
import {
  Facebook,
  Instagram,
  Linkedin,
  ImageIcon,
  Sparkles,
  Send,
  Clock,
  AlertCircle,
  Lightbulb,
  X,
  Wand2,
  ChevronRight,
  CheckCircle2,
} from "lucide-react"
import { cn } from "@/lib/utils"

const socialNetworks = [
  {
    id: "facebook",
    name: "Facebook",
    icon: Facebook,
    connected: true,
    maxChars: 63206,
    color: "text-facebook",
  },
  {
    id: "instagram",
    name: "Instagram",
    icon: Instagram,
    connected: true,
    maxChars: 2200,
    color: "text-instagram",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    icon: Linkedin,
    connected: false,
    maxChars: 3000,
    color: "text-linkedin",
  },
]

interface PostCreatorProps {
  initialText?: string
  initialTone?: string
  ideaTitle?: string
  onClearIdea?: () => void
}

export function PostCreator({ initialText, initialTone, ideaTitle, onClearIdea }: PostCreatorProps) {
  const [postText, setPostText] = useState(initialText || "")
  const [selectedNetworks, setSelectedNetworks] = useState<string[]>(["facebook", "instagram"])
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [showImageLibrary, setShowImageLibrary] = useState(false)
  const [showAICopywriter, setShowAICopywriter] = useState(false)
  const [isPublishing, setIsPublishing] = useState(false)

  // Update post text when initial text changes (from idea selection)
  useEffect(() => {
    if (initialText) {
      setPostText(initialText)
    }
  }, [initialText])

  const handleNetworkToggle = (networkId: string) => {
    setSelectedNetworks((prev) =>
      prev.includes(networkId)
        ? prev.filter((id) => id !== networkId)
        : [...prev, networkId]
    )
  }

  const handlePublish = () => {
    setIsPublishing(true)
    // Simulate publishing
    setTimeout(() => {
      setIsPublishing(false)
      alert("Post published successfully! (This is a prototype)")
    }, 1500)
  }

  const handleSchedule = () => {
    alert("Scheduling feature - This would open a date/time picker (prototype)")
  }

  const charCount = postText.length
  const minMaxChars = Math.min(
    ...selectedNetworks
      .map((id) => socialNetworks.find((n) => n.id === id)?.maxChars || 0)
      .filter(Boolean)
  )
  const isOverLimit = charCount > minMaxChars && minMaxChars > 0

  return (
    <div className="space-y-6 pb-20 lg:pb-0">
      {/* Idea Banner */}
      {ideaTitle && (
        <div className="relative overflow-hidden rounded-xl border border-accent/30 bg-gradient-to-r from-accent/10 to-primary/10 px-6 py-4">
          <div className="absolute inset-0 -z-10 opacity-40">
            <div className="absolute inset-0 bg-gradient-to-r from-accent via-primary to-accent opacity-20 blur-2xl" />
          </div>
          
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/20">
                <Sparkles className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-sm font-semibold">Generated from: {ideaTitle}</p>
                {initialTone && (
                  <p className="text-xs text-muted-foreground mt-1">
                    Tone: <span className="font-medium text-foreground capitalize">{initialTone}</span>
                  </p>
                )}
              </div>
            </div>
            {onClearIdea && (
              <Button variant="ghost" size="sm" onClick={onClearIdea} className="h-8 w-8 shrink-0">
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Editor */}
        <div className="space-y-6 lg:col-span-2">
          {/* Network Selection */}
          <Card className="border border-border/50 bg-gradient-to-br from-card via-card to-background">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Send className="h-5 w-5 text-primary" />
                Select Networks
              </CardTitle>
              <CardDescription>
                Choose where to publish your post
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                {socialNetworks.map((network) => (
                  <label
                    key={network.id}
                    className={cn(
                      "flex cursor-pointer items-center gap-3 rounded-lg border-2 px-4 py-3 transition-all",
                      selectedNetworks.includes(network.id)
                        ? "border-primary/50 bg-primary/10"
                        : "border-border/50 hover:border-primary/30",
                      !network.connected && "cursor-not-allowed opacity-50"
                    )}
                  >
                    <div className={cn(
                      "relative flex h-5 w-5 items-center justify-center rounded border",
                      selectedNetworks.includes(network.id)
                        ? "border-primary bg-primary"
                        : "border-muted"
                    )}>
                      {selectedNetworks.includes(network.id) && (
                        <CheckCircle2 className="h-4 w-4 text-white" />
                      )}
                    </div>
                    <network.icon className={cn("h-5 w-5", network.color)} />
                    <div>
                      <p className="font-medium text-sm">{network.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {network.connected ? "Connected" : "Not connected"}
                      </p>
                    </div>
                  </label>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Post Content */}
          <Card className="border border-border/50 bg-gradient-to-br from-card via-card to-background">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wand2 className="h-5 w-5 text-primary" />
                Post Content
              </CardTitle>
              <CardDescription>
                Write your post or use AI to generate content
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Selected Image */}
              {selectedImage && (
                <div className="relative overflow-hidden rounded-lg border border-primary/20">
                  <img
                    src={selectedImage || "/placeholder.svg"}
                    alt="Selected"
                    className="h-48 w-full object-cover"
                  />
                  <Button
                    variant="destructive"
                    size="sm"
                    className="absolute right-2 top-2"
                    onClick={() => setSelectedImage(null)}
                  >
                    Remove
                  </Button>
                </div>
              )}

              {/* Text Area */}
              <div className="space-y-2">
                <Label htmlFor="post-text" className="text-sm font-semibold">Post Text</Label>
                <Textarea
                  id="post-text"
                  placeholder="What's happening at your store today?"
                  value={postText}
                  onChange={(e) => setPostText(e.target.value)}
                  className="min-h-32 resize-none border-border/50 bg-background/50"
                />
                <div className="flex items-center justify-between text-xs">
                  <span
                    className={cn(
                      "text-muted-foreground",
                      isOverLimit && "text-destructive font-semibold"
                    )}
                  >
                    {charCount} / {minMaxChars || "∞"} characters
                  </span>
                  {isOverLimit && (
                    <span className="flex items-center gap-1 text-destructive">
                      <AlertCircle className="h-3 w-3" />
                      Exceeds limit for some networks
                    </span>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-2 sm:flex-row">
                <Button
                  variant="outline"
                  className="gap-2 bg-transparent border-border/50"
                  onClick={() => setShowImageLibrary(true)}
                >
                  <ImageIcon className="h-4 w-4" />
                  Add Image
                </Button>
                <Button
                  variant="outline"
                  className="gap-2 bg-transparent border-border/50"
                  onClick={() => setShowAICopywriter(true)}
                >
                  <Sparkles className="h-4 w-4" />
                  AI Copywriter
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Publish Actions */}
          <Card className="border border-border/50 overflow-hidden bg-gradient-to-r from-primary/5 to-accent/5">
            <CardContent className="flex flex-col gap-3 pt-6 sm:flex-row">
              <Button
                className="flex-1 gap-2 bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/20"
                onClick={handlePublish}
                disabled={
                  isPublishing ||
                  selectedNetworks.length === 0 ||
                  (!postText && !selectedImage)
                }
              >
                <Send className="h-4 w-4" />
                {isPublishing ? "Publishing..." : "Publish Now"}
              </Button>
              <Button
                variant="outline"
                className="flex-1 gap-2 bg-background/50 border-border/50"
                onClick={handleSchedule}
                disabled={
                  selectedNetworks.length === 0 || (!postText && !selectedImage)
                }
              >
                <Clock className="h-4 w-4" />
                Schedule
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Preview Panel */}
        <div className="lg:col-span-1">
          <PostPreview
            text={postText}
            image={selectedImage}
            networks={selectedNetworks}
          />
        </div>
      </div>

      {/* Image Library Modal */}
      <ImageLibrary
        open={showImageLibrary}
        onClose={() => setShowImageLibrary(false)}
        onSelect={(imageUrl) => {
          setSelectedImage(imageUrl)
          setShowImageLibrary(false)
        }}
      />

      {/* AI Copywriter Modal */}
      <AICopywriter
        open={showAICopywriter}
        onClose={() => setShowAICopywriter(false)}
        currentText={postText}
        selectedImage={selectedImage}
        onGenerate={(text) => {
          setPostText(text)
          setShowAICopywriter(false)
        }}
      />
    </div>
  )
}

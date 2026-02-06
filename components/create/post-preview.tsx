"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Facebook, Instagram, Linkedin, Heart, MessageCircle, Share2, Send, Bookmark } from "lucide-react"
import { cn } from "@/lib/utils"

interface PostPreviewProps {
  text: string
  image: string | null
  networks: string[]
}

export function PostPreview({ text, image, networks }: PostPreviewProps) {
  const displayText = text || "Your post preview will appear here..."

  return (
    <Card className="sticky top-8">
      <CardHeader>
        <CardTitle className="text-lg">Preview</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="facebook" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger
              value="facebook"
              disabled={!networks.includes("facebook")}
              className="gap-1"
            >
              <Facebook className="h-3 w-3" />
              <span className="hidden sm:inline">FB</span>
            </TabsTrigger>
            <TabsTrigger
              value="instagram"
              disabled={!networks.includes("instagram")}
              className="gap-1"
            >
              <Instagram className="h-3 w-3" />
              <span className="hidden sm:inline">IG</span>
            </TabsTrigger>
            <TabsTrigger
              value="linkedin"
              disabled={!networks.includes("linkedin")}
              className="gap-1"
            >
              <Linkedin className="h-3 w-3" />
              <span className="hidden sm:inline">LI</span>
            </TabsTrigger>
          </TabsList>

          {/* Facebook Preview */}
          <TabsContent value="facebook" className="mt-4">
            <div className="rounded-lg border border-border bg-card overflow-hidden">
              {/* Header */}
              <div className="flex items-center gap-3 p-3">
                <div className="h-10 w-10 rounded-full bg-facebook/20 flex items-center justify-center">
                  <span className="text-xs font-bold text-facebook">SM</span>
                </div>
                <div>
                  <p className="font-semibold text-sm">Supermarket Paris 15e</p>
                  <p className="text-xs text-muted-foreground">Just now · 🌐</p>
                </div>
              </div>
              {/* Content */}
              <div className="px-3 pb-2">
                <p className={cn("text-sm whitespace-pre-wrap", !text && "text-muted-foreground")}>
                  {displayText}
                </p>
              </div>
              {/* Image */}
              {image && (
                <img src={image || "/placeholder.svg"} alt="Post" className="w-full aspect-video object-cover" />
              )}
              {/* Reactions */}
              <div className="border-t border-border px-3 py-2">
                <div className="flex items-center justify-between text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <div className="flex -space-x-1">
                      <span className="text-xs">👍</span>
                      <span className="text-xs">❤️</span>
                    </div>
                    <span className="text-xs">24</span>
                  </div>
                  <span className="text-xs">3 comments · 2 shares</span>
                </div>
              </div>
              {/* Actions */}
              <div className="border-t border-border flex">
                <button className="flex-1 flex items-center justify-center gap-2 py-2 text-sm text-muted-foreground hover:bg-muted/50">
                  <Heart className="h-4 w-4" /> Like
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 py-2 text-sm text-muted-foreground hover:bg-muted/50">
                  <MessageCircle className="h-4 w-4" /> Comment
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 py-2 text-sm text-muted-foreground hover:bg-muted/50">
                  <Share2 className="h-4 w-4" /> Share
                </button>
              </div>
            </div>
          </TabsContent>

          {/* Instagram Preview */}
          <TabsContent value="instagram" className="mt-4">
            <div className="rounded-lg border border-border bg-card overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between p-3">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 p-0.5">
                    <div className="h-full w-full rounded-full bg-card flex items-center justify-center">
                      <span className="text-xs font-bold">SM</span>
                    </div>
                  </div>
                  <p className="font-semibold text-sm">supermarket_paris15</p>
                </div>
                <span className="text-muted-foreground">•••</span>
              </div>
              {/* Image */}
              <div className="aspect-square bg-muted flex items-center justify-center">
                {image ? (
                  <img src={image || "/placeholder.svg"} alt="Post" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-muted-foreground text-sm">Image preview</span>
                )}
              </div>
              {/* Actions */}
              <div className="p-3 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Heart className="h-6 w-6" />
                  <MessageCircle className="h-6 w-6" />
                  <Send className="h-6 w-6" />
                </div>
                <Bookmark className="h-6 w-6" />
              </div>
              {/* Likes & Caption */}
              <div className="px-3 pb-3 space-y-1">
                <p className="text-sm font-semibold">124 likes</p>
                <p className={cn("text-sm", !text && "text-muted-foreground")}>
                  <span className="font-semibold">supermarket_paris15</span>{" "}
                  {displayText.length > 100 ? displayText.substring(0, 100) + "... more" : displayText}
                </p>
                <p className="text-xs text-muted-foreground uppercase">2 hours ago</p>
              </div>
            </div>
          </TabsContent>

          {/* LinkedIn Preview */}
          <TabsContent value="linkedin" className="mt-4">
            <div className="rounded-lg border border-border bg-card overflow-hidden">
              {/* Header */}
              <div className="flex items-center gap-3 p-3">
                <div className="h-12 w-12 rounded-md bg-linkedin/20 flex items-center justify-center">
                  <span className="text-sm font-bold text-linkedin">SM</span>
                </div>
                <div>
                  <p className="font-semibold text-sm">Supermarket Paris 15e</p>
                  <p className="text-xs text-muted-foreground">1,234 followers</p>
                  <p className="text-xs text-muted-foreground">Just now · 🌐</p>
                </div>
              </div>
              {/* Content */}
              <div className="px-3 pb-2">
                <p className={cn("text-sm whitespace-pre-wrap", !text && "text-muted-foreground")}>
                  {displayText}
                </p>
              </div>
              {/* Image */}
              {image && (
                <img src={image || "/placeholder.svg"} alt="Post" className="w-full aspect-video object-cover" />
              )}
              {/* Reactions */}
              <div className="border-t border-border px-3 py-2">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span>👍 12</span>
                  <span>•</span>
                  <span>2 comments</span>
                </div>
              </div>
              {/* Actions */}
              <div className="border-t border-border flex">
                <button className="flex-1 flex items-center justify-center gap-2 py-2 text-sm text-muted-foreground hover:bg-muted/50">
                  <Heart className="h-4 w-4" /> Like
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 py-2 text-sm text-muted-foreground hover:bg-muted/50">
                  <MessageCircle className="h-4 w-4" /> Comment
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 py-2 text-sm text-muted-foreground hover:bg-muted/50">
                  <Share2 className="h-4 w-4" /> Repost
                </button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}

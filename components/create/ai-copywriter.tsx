"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Sparkles, RefreshCw, Copy, Check } from "lucide-react"
import { cn } from "@/lib/utils"

interface AICopywriterProps {
  open: boolean
  onClose: () => void
  currentText?: string
  selectedImage: string | null
  onGenerate: (text: string) => void
}

const postTypes = [
  {
    id: "promotion",
    label: "Promotion",
    description: "Sales, discounts, special offers",
  },
  {
    id: "news",
    label: "Store News",
    description: "Updates, announcements, new arrivals",
  },
  {
    id: "event",
    label: "Event",
    description: "In-store events, workshops, tastings",
  },
  {
    id: "emotional",
    label: "Emotional",
    description: "Community, team, local pride",
  },
]

const tones = [
  { id: "promotional", label: "Promotional", emoji: "📢" },
  { id: "neutral", label: "Neutral", emoji: "📝" },
  { id: "engaging", label: "Engaging", emoji: "✨" },
]

const generatedExamples: Record<string, Record<string, string>> = {
  promotion: {
    promotional:
      "HOT DEALS ALERT! 🔥 Don't miss our incredible Summer Sale - up to 30% OFF on all fresh produce! Stock up on seasonal fruits and vegetables at unbeatable prices. Visit us today and fill your cart with savings! Limited time only. #SummerSale #FreshDeals #SaveBig",
    neutral:
      "We're pleased to announce our Summer Sale is now on. Enjoy up to 30% off on selected fresh produce. Visit our store to discover quality products at reduced prices. We look forward to serving you.",
    engaging:
      "Guess what? Your favorite summer fruits just got even sweeter! 🍓🍑 Our Summer Sale is HERE with amazing deals you won't want to miss. Tag a friend who needs to know about this! Who's coming shopping with you? 👇",
  },
  news: {
    promotional:
      "EXCITING NEWS! 🎉 We've just expanded our organic section! Discover our NEW range of locally-sourced organic products. Fresh, healthy, and supporting local farmers. Come see what's new! #OrganicLiving #LocalProducts",
    neutral:
      "We are pleased to introduce our expanded organic product range. Our new selection features locally-sourced items that meet our quality standards. Visit us to explore the new additions to our store.",
    engaging:
      "We've been keeping a little secret... 🤫 Our organic section just got a MAJOR upgrade! Can you guess how many new local products we've added? Hint: It's more than 50! Come discover them all! 💚",
  },
  event: {
    promotional:
      "JOIN US! 🎊 This Saturday: FREE Wine & Cheese Tasting Event! Sample premium selections from local producers. Meet the makers, discover new favorites. RSVP now - limited spots available! #TastingEvent #LocalFlavors",
    neutral:
      "We invite you to our Wine & Cheese Tasting event this Saturday from 2pm to 5pm. Local producers will be present to share their products. Entry is free. We hope to see you there.",
    engaging:
      "Who's ready for a treat? 🧀🍷 This Saturday, we're hosting the ultimate tasting experience! Local cheese + local wine + great company = perfect Saturday! Who are you bringing? Tag them below! 👇",
  },
  emotional: {
    promotional:
      "Meet the AMAZING team behind your favorite store! 💪 Every day, our dedicated staff works hard to bring you the best products and service. Thank you for being part of our family! #OurTeam #Community",
    neutral:
      "We'd like to introduce you to the people who make our store special. Our team is committed to providing you with excellent service and quality products. Thank you for your continued support.",
    engaging:
      "Behind every smile at checkout, every perfectly stacked shelf, and every friendly hello - there's a story. 💙 Today we celebrate our incredible team! Drop a ❤️ if they've ever made your day brighter!",
  },
}

export function AICopywriter({
  open,
  onClose,
  currentText = "",
  selectedImage,
  onGenerate,
}: AICopywriterProps) {
  const [postType, setPostType] = useState("promotion")
  const [tone, setTone] = useState("engaging")
  const [generatedText, setGeneratedText] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [copied, setCopied] = useState(false)
  const [showComparison, setShowComparison] = useState(false)

  const handleGenerate = () => {
    setIsGenerating(true)
    // Simulate AI generation with pre-defined examples
    setTimeout(() => {
      const baseText =
        generatedExamples[postType]?.[tone] ||
        "Check out our latest offerings! Visit us today for great deals and quality products. #ShopLocal"
      
      // If there's current text, enhance it based on tone and post type
      let enhancedText = baseText
      if (currentText.trim()) {
        enhancedText = enhanceTextWithContext(currentText, postType, tone)
      }
      
      setGeneratedText(enhancedText)
      setShowComparison(true)
      setIsGenerating(false)
    }, 1200)
  }

  const enhanceTextWithContext = (text: string, type: string, selectedTone: string): string => {
    // Enhance user's text based on post type and tone
    const toneModifiers: Record<string, string> = {
      promotional: "Make this EXCITING and use power words! Add emojis and urgency. Include a clear call-to-action. Use UPPERCASE for key phrases.",
      neutral: "Keep it professional and factual. Organize with clear structure. Maintain a business-appropriate tone.",
      engaging: "Make it conversational and fun! Use questions, emojis, and encourage engagement. Add a personal touch.",
    }

    const typeEnhancers: Record<string, (t: string) => string> = {
      promotion: (t) => `🎉 ${t}\n\nLimited time only! Don't miss out! Shop now and save big! 🛍️`,
      news: (t) => `📢 News Update:\n\n${t}\n\nStay tuned for more updates!`,
      event: (t) => `🎊 Mark Your Calendar!\n\n${t}\n\nWe can't wait to see you there! 📅`,
      emotional: (t) => `💙 From Our Heart to Yours:\n\n${t}\n\nThank you for being part of our community!`,
    }

    const typeKey = Object.keys(typeEnhancers).find(
      (key) => type.toLowerCase().includes(key)
    ) || "promotion"

    return typeEnhancers[typeKey](text.trim())
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedText)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            AI Copywriter
          </DialogTitle>
          <DialogDescription>
            {currentText ? "Enhance your existing post" : "Generate engaging post text"} based on your preferences
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Current Text Preview */}
          {currentText && !showComparison && (
            <div className="rounded-lg border border-primary/20 bg-primary/5 p-4 space-y-2">
              <p className="text-sm font-medium text-foreground">Your current post:</p>
              <p className="text-sm whitespace-pre-wrap text-muted-foreground">{currentText}</p>
            </div>
          )}

          {/* Selected Image Preview */}
          {selectedImage && (
            <div className="space-y-2">
              <Label>Based on selected image</Label>
              <div className="h-24 w-24 overflow-hidden rounded-lg border border-border">
                <img
                  src={selectedImage || "/placeholder.svg"}
                  alt="Selected"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          )}

          {!showComparison ? (
            <>
              {/* Post Type Selection */}
              <div className="space-y-3">
                <Label>Post Type</Label>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {postTypes.map((type) => (
                    <button
                      key={type.id}
                      onClick={() => setPostType(type.id)}
                      className={cn(
                        "rounded-lg border-2 p-3 text-left transition-all",
                        postType === type.id
                          ? "border-primary bg-gradient-to-br from-primary/10 to-accent/10"
                          : "border-border hover:border-muted-foreground/50"
                      )}
                    >
                      <p className="font-medium text-sm">{type.label}</p>
                      <p className="text-xs text-muted-foreground">
                        {type.description}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Tone Selection */}
              <div className="space-y-3">
                <Label>Tone</Label>
                <RadioGroup
                  value={tone}
                  onValueChange={setTone}
                  className="flex gap-4"
                >
                  {tones.map((t) => (
                    <div key={t.id} className="flex items-center space-x-2">
                      <RadioGroupItem value={t.id} id={t.id} />
                      <Label
                        htmlFor={t.id}
                        className="cursor-pointer flex items-center gap-1"
                      >
                        <span>{t.emoji}</span>
                        {t.label}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              {/* Generate Button */}
              <Button
                onClick={handleGenerate}
                disabled={isGenerating}
                className="w-full gap-2 bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/20"
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    {currentText ? "Enhancing..." : "Generating..."}
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    {currentText ? "Enhance Text" : "Generate Text"}
                  </>
                )}
              </Button>
            </>
          ) : (
            <>
              {/* Side-by-Side Comparison */}
              <div className="grid gap-4 md:grid-cols-2">
                {/* Original Text */}
                {currentText && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-muted" />
                      <Label className="font-semibold">Your Original</Label>
                    </div>
                    <div className="rounded-lg border border-border bg-muted/30 p-4 min-h-32">
                      <p className="text-sm whitespace-pre-wrap text-foreground">
                        {currentText}
                      </p>
                    </div>
                  </div>
                )}

                {/* Generated/Enhanced Text */}
                <div className={cn(
                  "space-y-3",
                  !currentText && "md:col-span-2"
                )}>
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-accent" />
                    <Label className="font-semibold">AI Enhanced</Label>
                  </div>
                  <div className="rounded-lg border-2 border-accent/30 bg-gradient-to-br from-accent/10 to-primary/10 p-4 min-h-32">
                    <Textarea
                      value={generatedText}
                      onChange={(e) => setGeneratedText(e.target.value)}
                      className="min-h-24 border-0 bg-transparent p-0 text-sm resize-none focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Character Count */}
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>
                  {generatedText.length} characters
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="flex-1 gap-2 bg-transparent border-border/50"
                  onClick={() => {
                    setShowComparison(false)
                    setGeneratedText("")
                  }}
                >
                  Back
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 gap-2 bg-transparent border-border/50"
                  onClick={handleCopy}
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Copy
                    </>
                  )}
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 gap-2 bg-transparent border-border/50"
                  onClick={handleGenerate}
                >
                  <RefreshCw className="h-4 w-4" />
                  Regenerate
                </Button>
                <Button
                  className="flex-1 gap-2 bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/20"
                  onClick={() => {
                    onGenerate(generatedText)
                    setShowComparison(false)
                    setGeneratedText("")
                  }}
                >
                  <Sparkles className="h-4 w-4" />
                  Use This Text
                </Button>
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}

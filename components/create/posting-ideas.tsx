"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import {
  Sparkles,
  ChevronRight,
  ArrowLeft,
  Zap,
  Brain,
  PartyPopper,
  TrendingUp,
  Gift,
} from "lucide-react"

type PostType = "promotion" | "educational" | "seasonal" | "community" | "recipe"

interface PostingIdea {
  id: string
  title: string
  description: string
  postType: PostType
  icon: typeof Sparkles
  textTemplate: string
}

const postingIdeas: PostingIdea[] = [
  {
    id: "flash-sale",
    title: "Flash Sale Alert",
    description: "Create urgency with limited-time offers",
    postType: "promotion",
    icon: Zap,
    textTemplate: "🚨 FLASH SALE ALERT! 🚨\n\nFor the next 24 hours only, enjoy {offer}% OFF on {category}!\n\n⏰ Don't miss out - offer ends {time}\n👉 Visit us in-store or online: {link}\n\n#FlashSale #LimitedTime #DealsOfTheDay",
  },
  {
    id: "educational",
    title: "Educational Tips",
    description: "Share knowledge and build expertise",
    postType: "educational",
    icon: Brain,
    textTemplate: "💡 Did you know?\n\n{tip}\n\nLearn more about {topic} and how it can help you {benefit}!\n\n📚 Visit our blog: {link}\n\n#Learning #Tips #ExpertAdvice",
  },
  {
    id: "seasonal-campaign",
    title: "Seasonal Campaign",
    description: "Celebrate holidays and special occasions",
    postType: "seasonal",
    icon: PartyPopper,
    textTemplate: "{holiday} is here! 🎉\n\nJoin us in celebrating with special {holiday} offers on {products}!\n\n✨ {special_details}\n🛍️ Shop now: {link}\n\n#HappyHolidays #{holiday} #CelebrationSale",
  },
  {
    id: "store-news",
    title: "Store News & Updates",
    description: "Share important store announcements",
    postType: "seasonal",
    icon: TrendingUp,
    textTemplate: "📢 Big News!\n\n{announcement}\n\nStay tuned for more updates and exciting announcements coming your way!\n\n👉 Learn more: {link}\n\n#StoreNews #Updates #ComingSoon",
  },
  {
    id: "customer-promotion",
    title: "Customer Loyalty Reward",
    description: "Reward your loyal customers",
    postType: "promotion",
    icon: Gift,
    textTemplate: "🎁 THANK YOU, LOYAL CUSTOMERS! 🎁\n\nYour loyalty means everything to us. Here's our gift:\n\n{reward_details}\n\n💳 Valid until {expiration}\n📌 {restrictions}\n\nShow your appreciation: {link}\n\n#LoyaltyReward #ThankYou #ExclusiveOffer",
  },
]

interface PostingIdeasProps {
  onSelectIdea: (idea: SelectedIdea) => void
}

interface SelectedIdea {
  postType: string
  tone: string
  text: string
  title: string
}

export function PostingIdeas({ onSelectIdea }: PostingIdeasProps) {
  const [step, setStep] = useState(1)
  const [selectedIdea, setSelectedIdea] = useState<PostingIdea | null>(null)
  const [generatedText, setGeneratedText] = useState("")

  const handleSelectIdea = (idea: PostingIdea) => {
    setSelectedIdea(idea)
    const postText = idea.textTemplate
    setGeneratedText(postText)
    setStep(2)
  }

  const handleUsePost = () => {
    if (selectedIdea && generatedText) {
      onSelectIdea({
        postType: selectedIdea.postType,
        tone: "default",
        text: generatedText,
        title: selectedIdea.title,
      })
    }
  }

  const handleReset = () => {
    setStep(1)
    setSelectedIdea(null)
    setGeneratedText("")
  }

  // Step 1: Select Idea Type
  if (step === 1) {
    return (
      <div className="space-y-8">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/10 via-accent/5 to-background border border-primary/10 px-8 py-12 lg:px-12 lg:py-16">
          <div className="relative z-10 max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20">
                <Brain className="h-5 w-5 text-primary" />
              </div>
              <span className="text-sm font-semibold text-primary">AI-Powered Ideas</span>
            </div>
            <h1 className="text-4xl font-bold tracking-tight mb-3 text-balance">
              Generate Post Ideas in Seconds
            </h1>
            <p className="text-lg text-muted-foreground">
              Let AI help you create engaging social media content tailored to your audience
            </p>
          </div>
          
          <div className="absolute inset-0 -z-10 opacity-30">
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary opacity-20 blur-3xl" />
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <Label className="text-base font-semibold">Choose an idea type</Label>
            <p className="text-sm text-muted-foreground mt-1">Select what kind of post you'd like to create</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {postingIdeas.map((idea) => {
              const IconComponent = idea.icon
              return (
                <button
                  key={idea.id}
                  onClick={() => handleSelectIdea(idea)}
                  className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 text-left transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:to-accent/5 transition-colors" />
                  
                  <div className="relative z-10 space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                        <IconComponent className="h-6 w-6 text-primary" />
                      </div>
                      <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                    <div>
                      <h3 className="font-semibold leading-tight">{idea.title}</h3>
                      <p className="text-sm text-muted-foreground">{idea.description}</p>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    )
  }

  // Step 2: Review and Use Post
  if (step === 2 && selectedIdea && generatedText) {
    return (
      <div className="space-y-6">
        <button
          onClick={handleReset}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to ideas
        </button>

        <div className="space-y-4">
          <div>
            <Label className="text-base font-semibold">Review Your Post</Label>
            <p className="text-sm text-muted-foreground mt-1">This will be sent to the Create Post editor for final adjustments</p>
          </div>

          <Card className="border-primary/20 overflow-hidden bg-gradient-to-br from-card via-card to-background">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20">
                    {selectedIdea.icon && <selectedIdea.icon className="h-5 w-5 text-primary" />}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{selectedIdea.title}</p>
                    <p className="text-xs text-muted-foreground">{selectedIdea.description}</p>
                  </div>
                </div>
                <Badge variant="secondary" className="gap-1">
                  <Sparkles className="h-3 w-3" />
                  Ready
                </Badge>
              </div>

              <div className="border-t border-border pt-4">
                <div className="prose dark:prose-invert max-w-none text-sm leading-relaxed whitespace-pre-wrap text-foreground">
                  {generatedText}
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="inline-block w-2 h-2 rounded-full bg-primary/50" />
                {generatedText.length} characters
              </div>
            </CardContent>
          </Card>

          <Button
            onClick={handleUsePost}
            size="lg"
            className="w-full h-12 gap-2 bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/20"
          >
            <Sparkles className="h-5 w-5" />
            Send to Create Post
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>
      </div>
    )
  }

  return null
}

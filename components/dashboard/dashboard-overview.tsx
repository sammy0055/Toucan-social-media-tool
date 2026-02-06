"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import {
  TrendingUp,
  Heart,
  MessageCircle,
  Share2,
  Eye,
  PenSquare,
  Calendar,
  Facebook,
  Instagram,
  Linkedin,
  Lightbulb,
  Sparkles,
  ArrowRight,
} from "lucide-react"

const stats = [
  {
    title: "Total Posts",
    value: "47",
    change: "+12%",
    trend: "up",
    icon: PenSquare,
  },
  {
    title: "Total Reach",
    value: "12.4K",
    change: "+8%",
    trend: "up",
    icon: Eye,
  },
  {
    title: "Engagement",
    value: "2.3K",
    change: "+15%",
    trend: "up",
    icon: Heart,
  },
  {
    title: "Comments",
    value: "186",
    change: "+23%",
    trend: "up",
    icon: MessageCircle,
  },
]

const recentPosts = [
  {
    id: 1,
    title: "Summer Sale - 30% Off Fresh Produce",
    networks: ["facebook", "instagram"],
    date: "2 hours ago",
    likes: 124,
    comments: 18,
    shares: 32,
    image: "/placeholder.svg?height=80&width=80",
  },
  {
    id: 2,
    title: "New Organic Products Now Available",
    networks: ["facebook", "instagram", "linkedin"],
    date: "Yesterday",
    likes: 89,
    comments: 12,
    shares: 15,
    image: "/placeholder.svg?height=80&width=80",
  },
  {
    id: 3,
    title: "Weekend Special: Buy 2 Get 1 Free",
    networks: ["facebook"],
    date: "3 days ago",
    likes: 256,
    comments: 45,
    shares: 78,
    image: "/placeholder.svg?height=80&width=80",
  },
]

const scheduledPosts = [
  {
    id: 1,
    title: "Back to School Promotion",
    date: "Tomorrow, 10:00 AM",
    networks: ["facebook", "instagram"],
  },
  {
    id: 2,
    title: "Local Farmers Partnership Announcement",
    date: "Friday, 2:00 PM",
    networks: ["facebook", "instagram", "linkedin"],
  },
  {
    id: 3,
    title: "Customer Appreciation Day",
    date: "Next Monday, 9:00 AM",
    networks: ["facebook"],
  },
]

function NetworkIcon({ network }: { network: string }) {
  switch (network) {
    case "facebook":
      return <Facebook className="h-4 w-4 text-facebook" />
    case "instagram":
      return <Instagram className="h-4 w-4 text-instagram" />
    case "linkedin":
      return <Linkedin className="h-4 w-4 text-linkedin" />
    default:
      return null
  }
}

export function DashboardOverview() {
  return (
    <div className="space-y-6 pb-20 lg:pb-0">
      {/* Suggested Post Card */}
      <Card className="border-2 border-primary/20 bg-gradient-to-r from-primary/5 to-transparent">
        <CardContent className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
              <Lightbulb className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold">Need posting ideas?</h3>
              <p className="text-sm text-muted-foreground">
                Get ready-to-post content ideas in under 30 seconds
              </p>
            </div>
          </div>
          <Button asChild className="gap-2">
            <Link href="/create">
              <Sparkles className="h-4 w-4" />
              Get Ideas
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button asChild size="lg" className="gap-2">
          <Link href="/create">
            <PenSquare className="h-4 w-4" />
            Create New Post
          </Link>
        </Button>
        <Button asChild variant="outline" size="lg" className="gap-2 bg-transparent">
          <Link href="/calendar">
            <Calendar className="h-4 w-4" />
            View Calendar
          </Link>
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="flex items-center gap-1 text-xs text-success">
                <TrendingUp className="h-3 w-3" />
                {stat.change} from last month
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent & Scheduled Posts */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Posts */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Posts</CardTitle>
            <CardDescription>Your latest published content</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentPosts.map((post) => (
              <div
                key={post.id}
                className="flex items-start gap-4 rounded-lg border border-border p-3 transition-colors hover:bg-muted/50"
              >
                <div className="h-16 w-16 flex-shrink-0 rounded-lg bg-muted" />
                <div className="flex-1 space-y-1">
                  <h4 className="font-medium leading-tight text-foreground">
                    {post.title}
                  </h4>
                  <div className="flex items-center gap-2">
                    {post.networks.map((network) => (
                      <NetworkIcon key={network} network={network} />
                    ))}
                    <span className="text-xs text-muted-foreground">
                      {post.date}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Heart className="h-3 w-3" /> {post.likes}
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageCircle className="h-3 w-3" /> {post.comments}
                    </span>
                    <span className="flex items-center gap-1">
                      <Share2 className="h-3 w-3" /> {post.shares}
                    </span>
                  </div>
                </div>
              </div>
            ))}
            <Button variant="ghost" className="w-full" asChild>
              <Link href="/analytics">View All Posts</Link>
            </Button>
          </CardContent>
        </Card>

        {/* Scheduled Posts */}
        <Card>
          <CardHeader>
            <CardTitle>Scheduled Posts</CardTitle>
            <CardDescription>Upcoming content to be published</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {scheduledPosts.map((post) => (
              <div
                key={post.id}
                className="flex items-center justify-between rounded-lg border border-border p-3 transition-colors hover:bg-muted/50"
              >
                <div className="space-y-1">
                  <h4 className="font-medium text-foreground">{post.title}</h4>
                  <div className="flex items-center gap-2">
                    {post.networks.map((network) => (
                      <NetworkIcon key={network} network={network} />
                    ))}
                    <span className="text-xs text-muted-foreground">
                      {post.date}
                    </span>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  Edit
                </Button>
              </div>
            ))}
            <Button variant="ghost" className="w-full" asChild>
              <Link href="/calendar">View Calendar</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Connected Accounts Status */}
      <Card>
        <CardHeader>
          <CardTitle>Connected Accounts</CardTitle>
          <CardDescription>Status of your social media connections</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="flex items-center gap-3 rounded-lg border border-border p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-facebook/10">
                <Facebook className="h-5 w-5 text-facebook" />
              </div>
              <div>
                <p className="font-medium">Facebook</p>
                <p className="text-xs text-success">Connected</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg border border-border p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-instagram/10">
                <Instagram className="h-5 w-5 text-instagram" />
              </div>
              <div>
                <p className="font-medium">Instagram</p>
                <p className="text-xs text-success">Connected</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg border border-border p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-linkedin/10">
                <Linkedin className="h-5 w-5 text-linkedin" />
              </div>
              <div>
                <p className="font-medium">LinkedIn</p>
                <p className="text-xs text-muted-foreground">Not connected</p>
              </div>
            </div>
          </div>
          <Button variant="outline" className="mt-4 bg-transparent" asChild>
            <Link href="/connections">Manage Connections</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}

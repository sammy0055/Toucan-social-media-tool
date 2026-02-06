"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  TrendingUp,
  TrendingDown,
  Heart,
  MessageCircle,
  Share2,
  Eye,
  Users,
  FileText,
  Facebook,
  Instagram,
  Linkedin,
  ArrowUpRight,
} from "lucide-react"
import { cn } from "@/lib/utils"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts"

const overviewStats = [
  {
    title: "Total Posts",
    value: "47",
    change: "+12%",
    trend: "up",
    icon: FileText,
  },
  {
    title: "Total Reach",
    value: "24.5K",
    change: "+18%",
    trend: "up",
    icon: Eye,
  },
  {
    title: "Total Engagement",
    value: "3.2K",
    change: "+23%",
    trend: "up",
    icon: Heart,
  },
  {
    title: "Followers Gained",
    value: "+156",
    change: "+8%",
    trend: "up",
    icon: Users,
  },
]

const engagementData = [
  { name: "Jan 1", facebook: 120, instagram: 85, linkedin: 45 },
  { name: "Jan 5", facebook: 150, instagram: 120, linkedin: 52 },
  { name: "Jan 10", facebook: 180, instagram: 145, linkedin: 48 },
  { name: "Jan 15", facebook: 220, instagram: 190, linkedin: 65 },
  { name: "Jan 20", facebook: 280, instagram: 250, linkedin: 78 },
]

const postPerformance = [
  { name: "Mon", posts: 2, engagement: 450 },
  { name: "Tue", posts: 3, engagement: 680 },
  { name: "Wed", posts: 1, engagement: 320 },
  { name: "Thu", posts: 4, engagement: 890 },
  { name: "Fri", posts: 2, engagement: 520 },
  { name: "Sat", posts: 1, engagement: 280 },
  { name: "Sun", posts: 0, engagement: 0 },
]

const networkBreakdown = [
  { name: "Facebook", value: 45, color: "var(--facebook)" },
  { name: "Instagram", value: 40, color: "var(--instagram)" },
  { name: "LinkedIn", value: 15, color: "var(--linkedin)" },
]

const topPosts = [
  {
    id: 1,
    title: "Summer Sale - 30% Off Fresh Produce",
    network: "facebook",
    date: "Jan 15, 2025",
    reach: 4520,
    likes: 256,
    comments: 45,
    shares: 78,
  },
  {
    id: 2,
    title: "Meet Our Local Farmers",
    network: "instagram",
    date: "Jan 12, 2025",
    reach: 3890,
    likes: 312,
    comments: 67,
    shares: 34,
  },
  {
    id: 3,
    title: "New Organic Products Arrived",
    network: "facebook",
    date: "Jan 10, 2025",
    reach: 3240,
    likes: 189,
    comments: 23,
    shares: 56,
  },
  {
    id: 4,
    title: "Weekend Special Announcement",
    network: "instagram",
    date: "Jan 8, 2025",
    reach: 2980,
    likes: 245,
    comments: 38,
    shares: 29,
  },
]

const networkStats = {
  facebook: {
    followers: 2340,
    followersChange: "+12%",
    reach: 12500,
    reachChange: "+15%",
    engagement: 1850,
    engagementChange: "+22%",
    posts: 24,
  },
  instagram: {
    followers: 1890,
    followersChange: "+18%",
    reach: 9800,
    reachChange: "+25%",
    engagement: 1420,
    engagementChange: "+30%",
    posts: 18,
  },
  linkedin: {
    followers: 450,
    followersChange: "+5%",
    reach: 2200,
    reachChange: "+8%",
    engagement: 230,
    engagementChange: "+12%",
    posts: 5,
  },
}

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

export function AnalyticsDashboard() {
  const [dateRange, setDateRange] = useState("30d")
  const [selectedNetwork, setSelectedNetwork] = useState<"all" | "facebook" | "instagram" | "linkedin">("all")

  return (
    <div className="space-y-6 pb-20 lg:pb-0">
      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Tabs value={selectedNetwork} onValueChange={(v) => setSelectedNetwork(v as typeof selectedNetwork)}>
          <TabsList>
            <TabsTrigger value="all">All Networks</TabsTrigger>
            <TabsTrigger value="facebook" className="gap-1">
              <Facebook className="h-3 w-3" />
              <span className="hidden sm:inline">Facebook</span>
            </TabsTrigger>
            <TabsTrigger value="instagram" className="gap-1">
              <Instagram className="h-3 w-3" />
              <span className="hidden sm:inline">Instagram</span>
            </TabsTrigger>
            <TabsTrigger value="linkedin" className="gap-1">
              <Linkedin className="h-3 w-3" />
              <span className="hidden sm:inline">LinkedIn</span>
            </TabsTrigger>
          </TabsList>
        </Tabs>
        <Select value={dateRange} onValueChange={setDateRange}>
          <SelectTrigger className="w-[140px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7d">Last 7 days</SelectItem>
            <SelectItem value="30d">Last 30 days</SelectItem>
            <SelectItem value="90d">Last 90 days</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Overview Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {overviewStats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div
                className={cn(
                  "flex items-center gap-1 text-xs",
                  stat.trend === "up" ? "text-success" : "text-destructive"
                )}
              >
                {stat.trend === "up" ? (
                  <TrendingUp className="h-3 w-3" />
                ) : (
                  <TrendingDown className="h-3 w-3" />
                )}
                {stat.change} from last period
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Engagement Over Time */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Engagement Over Time</CardTitle>
            <CardDescription>
              Likes, comments, and shares across networks
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={engagementData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="name" className="text-xs" tick={{ fill: 'var(--muted-foreground)' }} />
                  <YAxis className="text-xs" tick={{ fill: 'var(--muted-foreground)' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--card)',
                      borderColor: 'var(--border)',
                      borderRadius: '8px',
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="facebook"
                    stroke="var(--facebook)"
                    strokeWidth={2}
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="instagram"
                    stroke="var(--instagram)"
                    strokeWidth={2}
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="linkedin"
                    stroke="var(--linkedin)"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 flex justify-center gap-6">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-facebook" />
                <span className="text-sm text-muted-foreground">Facebook</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-instagram" />
                <span className="text-sm text-muted-foreground">Instagram</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-linkedin" />
                <span className="text-sm text-muted-foreground">LinkedIn</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Network Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Network Breakdown</CardTitle>
            <CardDescription>Engagement distribution</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={networkBreakdown}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {networkBreakdown.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--card)',
                      borderColor: 'var(--border)',
                      borderRadius: '8px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 space-y-2">
              {networkBreakdown.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <div
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-sm">{item.name}</span>
                  </div>
                  <span className="text-sm font-medium">{item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Post Performance */}
      <Card>
        <CardHeader>
          <CardTitle>Posts by Day of Week</CardTitle>
          <CardDescription>
            Number of posts and engagement by day
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={postPerformance}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="name" tick={{ fill: 'var(--muted-foreground)' }} />
                <YAxis yAxisId="left" tick={{ fill: 'var(--muted-foreground)' }} />
                <YAxis yAxisId="right" orientation="right" tick={{ fill: 'var(--muted-foreground)' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--card)',
                    borderColor: 'var(--border)',
                    borderRadius: '8px',
                  }}
                />
                <Bar yAxisId="left" dataKey="posts" fill="var(--primary)" radius={[4, 4, 0, 0]} />
                <Bar yAxisId="right" dataKey="engagement" fill="var(--accent)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 flex justify-center gap-6">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-primary" />
              <span className="text-sm text-muted-foreground">Posts</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-accent" />
              <span className="text-sm text-muted-foreground">Engagement</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Top Performing Posts */}
      <Card>
        <CardHeader>
          <CardTitle>Top Performing Posts</CardTitle>
          <CardDescription>Your best content this period</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {topPosts.map((post, index) => (
              <div
                key={post.id}
                className="flex items-center gap-4 rounded-lg border border-border p-4"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted font-bold text-muted-foreground">
                  {index + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium truncate">{post.title}</h4>
                    <NetworkIcon network={post.network} />
                  </div>
                  <p className="text-sm text-muted-foreground">{post.date}</p>
                </div>
                <div className="hidden sm:flex items-center gap-6 text-sm">
                  <div className="text-center">
                    <p className="font-medium">{post.reach.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">Reach</p>
                  </div>
                  <div className="text-center">
                    <p className="font-medium flex items-center gap-1">
                      <Heart className="h-3 w-3" /> {post.likes}
                    </p>
                    <p className="text-xs text-muted-foreground">Likes</p>
                  </div>
                  <div className="text-center">
                    <p className="font-medium flex items-center gap-1">
                      <MessageCircle className="h-3 w-3" /> {post.comments}
                    </p>
                    <p className="text-xs text-muted-foreground">Comments</p>
                  </div>
                  <div className="text-center">
                    <p className="font-medium flex items-center gap-1">
                      <Share2 className="h-3 w-3" /> {post.shares}
                    </p>
                    <p className="text-xs text-muted-foreground">Shares</p>
                  </div>
                </div>
                <Button variant="ghost" size="icon">
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Network-Specific Stats */}
      <div className="grid gap-6 lg:grid-cols-3">
        {(["facebook", "instagram", "linkedin"] as const).map((network) => {
          const stats = networkStats[network]
          const Icon = network === "facebook" ? Facebook : network === "instagram" ? Instagram : Linkedin
          const colorClass = network === "facebook" ? "text-facebook" : network === "instagram" ? "text-instagram" : "text-linkedin"
          const bgClass = network === "facebook" ? "bg-facebook/10" : network === "instagram" ? "bg-instagram/10" : "bg-linkedin/10"
          
          return (
            <Card key={network}>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className={cn("flex h-10 w-10 items-center justify-center rounded-full", bgClass)}>
                    <Icon className={cn("h-5 w-5", colorClass)} />
                  </div>
                  <CardTitle className="capitalize">{network}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-2xl font-bold">{stats.followers.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">Followers</p>
                    <Badge variant="secondary" className="mt-1 text-xs text-success">
                      {stats.followersChange}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{stats.reach.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">Reach</p>
                    <Badge variant="secondary" className="mt-1 text-xs text-success">
                      {stats.reachChange}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{stats.engagement.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">Engagement</p>
                    <Badge variant="secondary" className="mt-1 text-xs text-success">
                      {stats.engagementChange}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{stats.posts}</p>
                    <p className="text-xs text-muted-foreground">Posts</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Facebook,
  Instagram,
  Linkedin,
  Clock,
  Check,
  Edit2,
} from "lucide-react"
import { cn } from "@/lib/utils"

const daysOfWeek = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
]

interface ScheduledPost {
  id: number
  title: string
  date: string
  time: string
  networks: string[]
  status: "scheduled" | "published" | "draft"
}

const scheduledPosts: ScheduledPost[] = [
  {
    id: 1,
    title: "Summer Sale Announcement",
    date: "2025-01-20",
    time: "10:00",
    networks: ["facebook", "instagram"],
    status: "scheduled",
  },
  {
    id: 2,
    title: "Fresh Produce Monday",
    date: "2025-01-20",
    time: "14:00",
    networks: ["facebook"],
    status: "scheduled",
  },
  {
    id: 3,
    title: "Weekend Special Preview",
    date: "2025-01-22",
    time: "09:00",
    networks: ["facebook", "instagram", "linkedin"],
    status: "scheduled",
  },
  {
    id: 4,
    title: "Customer Appreciation Day",
    date: "2025-01-24",
    time: "11:00",
    networks: ["facebook", "instagram"],
    status: "scheduled",
  },
  {
    id: 5,
    title: "New Organic Products",
    date: "2025-01-15",
    time: "10:00",
    networks: ["facebook", "instagram"],
    status: "published",
  },
  {
    id: 6,
    title: "Local Farmers Feature",
    date: "2025-01-18",
    time: "15:00",
    networks: ["facebook", "linkedin"],
    status: "published",
  },
  {
    id: 7,
    title: "Back to School Deals",
    date: "2025-01-27",
    time: "08:00",
    networks: ["facebook", "instagram"],
    status: "draft",
  },
]

function NetworkIcon({ network }: { network: string }) {
  switch (network) {
    case "facebook":
      return <Facebook className="h-3 w-3 text-facebook" />
    case "instagram":
      return <Instagram className="h-3 w-3 text-instagram" />
    case "linkedin":
      return <Linkedin className="h-3 w-3 text-linkedin" />
    default:
      return null
  }
}

function getPostsForDate(date: string) {
  return scheduledPosts.filter((post) => post.date === date)
}

function formatDate(year: number, month: number, day: number) {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
}

export function PostCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 0, 1)) // January 2025
  const [selectedDate, setSelectedDate] = useState<string | null>("2025-01-20")

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  const firstDayOfMonth = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const daysInPrevMonth = new Date(year, month, 0).getDate()

  // Adjust for Monday start (0 = Monday, 6 = Sunday)
  const adjustedFirstDay = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1))
  }

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1))
  }

  const today = new Date()
  const todayString = formatDate(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  )

  // Generate calendar days
  const calendarDays: {
    day: number
    month: "prev" | "current" | "next"
    date: string
  }[] = []

  // Previous month days
  for (let i = adjustedFirstDay - 1; i >= 0; i--) {
    const day = daysInPrevMonth - i
    const prevMonthDate = new Date(year, month - 1, day)
    calendarDays.push({
      day,
      month: "prev",
      date: formatDate(
        prevMonthDate.getFullYear(),
        prevMonthDate.getMonth(),
        day
      ),
    })
  }

  // Current month days
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push({
      day,
      month: "current",
      date: formatDate(year, month, day),
    })
  }

  // Next month days
  const remainingDays = 42 - calendarDays.length
  for (let day = 1; day <= remainingDays; day++) {
    const nextMonthDate = new Date(year, month + 1, day)
    calendarDays.push({
      day,
      month: "next",
      date: formatDate(
        nextMonthDate.getFullYear(),
        nextMonthDate.getMonth(),
        day
      ),
    })
  }

  const selectedDatePosts = selectedDate ? getPostsForDate(selectedDate) : []

  return (
    <div className="space-y-6 pb-20 lg:pb-0">
      {/* Quick Actions */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Badge variant="outline" className="gap-1">
            <div className="h-2 w-2 rounded-full bg-primary" />
            Scheduled
          </Badge>
          <Badge variant="outline" className="gap-1">
            <div className="h-2 w-2 rounded-full bg-success" />
            Published
          </Badge>
          <Badge variant="outline" className="gap-1">
            <div className="h-2 w-2 rounded-full bg-muted-foreground" />
            Draft
          </Badge>
        </div>
        <Button asChild className="gap-2">
          <Link href="/create">
            <Plus className="h-4 w-4" />
            New Post
          </Link>
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Calendar */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>
              {months[month]} {year}
            </CardTitle>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon" onClick={prevMonth}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" onClick={nextMonth}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {/* Days header */}
            <div className="grid grid-cols-7 border-b border-border">
              {daysOfWeek.map((day) => (
                <div
                  key={day}
                  className="py-2 text-center text-sm font-medium text-muted-foreground"
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar grid */}
            <div className="grid grid-cols-7">
              {calendarDays.map((item, index) => {
                const posts = getPostsForDate(item.date)
                const isToday = item.date === todayString
                const isSelected = item.date === selectedDate

                return (
                  <button
                    key={index}
                    onClick={() => setSelectedDate(item.date)}
                    className={cn(
                      "min-h-24 border-b border-r border-border p-1 text-left transition-colors hover:bg-muted/50",
                      item.month !== "current" && "bg-muted/30",
                      isSelected && "bg-primary/5 ring-2 ring-primary ring-inset",
                      index % 7 === 6 && "border-r-0"
                    )}
                  >
                    <span
                      className={cn(
                        "inline-flex h-7 w-7 items-center justify-center rounded-full text-sm",
                        item.month !== "current" && "text-muted-foreground",
                        isToday && "bg-primary text-primary-foreground font-bold"
                      )}
                    >
                      {item.day}
                    </span>
                    {/* Post indicators */}
                    <div className="mt-1 space-y-1">
                      {posts.slice(0, 2).map((post) => (
                        <div
                          key={post.id}
                          className={cn(
                            "rounded px-1 py-0.5 text-xs truncate",
                            post.status === "published" &&
                              "bg-success/20 text-success",
                            post.status === "scheduled" &&
                              "bg-primary/20 text-primary",
                            post.status === "draft" &&
                              "bg-muted text-muted-foreground"
                          )}
                        >
                          {post.title}
                        </div>
                      ))}
                      {posts.length > 2 && (
                        <span className="text-xs text-muted-foreground">
                          +{posts.length - 2} more
                        </span>
                      )}
                    </div>
                  </button>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Selected Date Details */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">
              {selectedDate
                ? new Date(selectedDate + "T00:00:00").toLocaleDateString(
                    "en-US",
                    {
                      weekday: "long",
                      month: "long",
                      day: "numeric",
                    }
                  )
                : "Select a date"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {selectedDatePosts.length > 0 ? (
              <div className="space-y-3">
                {selectedDatePosts.map((post) => (
                  <div
                    key={post.id}
                    className="rounded-lg border border-border p-3 space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-medium text-sm leading-tight">
                        {post.title}
                      </h4>
                      <Badge
                        variant={
                          post.status === "published"
                            ? "default"
                            : post.status === "scheduled"
                            ? "secondary"
                            : "outline"
                        }
                        className="shrink-0"
                      >
                        {post.status === "published" && (
                          <Check className="h-3 w-3 mr-1" />
                        )}
                        {post.status === "scheduled" && (
                          <Clock className="h-3 w-3 mr-1" />
                        )}
                        {post.status}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        {post.networks.map((network) => (
                          <NetworkIcon key={network} network={network} />
                        ))}
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {post.time}
                      </span>
                    </div>
                    {post.status !== "published" && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full gap-1 bg-transparent"
                      >
                        <Edit2 className="h-3 w-3" />
                        Edit Post
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <p className="text-muted-foreground mb-4">
                  No posts scheduled for this date
                </p>
                <Button asChild variant="outline" className="gap-2 bg-transparent">
                  <Link href="/create">
                    <Plus className="h-4 w-4" />
                    Create Post
                  </Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Upcoming Posts List */}
      <Card>
        <CardHeader>
          <CardTitle>Upcoming Scheduled Posts</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {scheduledPosts
              .filter((post) => post.status === "scheduled")
              .sort(
                (a, b) =>
                  new Date(a.date + "T" + a.time).getTime() -
                  new Date(b.date + "T" + b.time).getTime()
              )
              .map((post) => (
                <div
                  key={post.id}
                  className="flex items-center justify-between rounded-lg border border-border p-4"
                >
                  <div className="space-y-1">
                    <h4 className="font-medium">{post.title}</h4>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <span>
                        {new Date(post.date + "T00:00:00").toLocaleDateString(
                          "en-US",
                          {
                            weekday: "short",
                            month: "short",
                            day: "numeric",
                          }
                        )}
                      </span>
                      <span>{post.time}</span>
                      <div className="flex items-center gap-1">
                        {post.networks.map((network) => (
                          <NetworkIcon key={network} network={network} />
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                      Edit
                    </Button>
                    <Button variant="ghost" size="sm" className="text-destructive">
                      Cancel
                    </Button>
                  </div>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

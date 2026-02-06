"use client"

import React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

import { Sidebar } from "./sidebar"
import { MobileNav } from "./mobile-nav"
import { Sparkles } from "lucide-react"

interface DashboardLayoutProps {
  children: React.ReactNode
  title: string
  description?: string
}

export function DashboardLayout({ children, title, description }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <Sidebar />
      <MobileNav />
      <main className="lg:pl-64">
        <div className="border-b border-border/50 bg-background/80 backdrop-blur-sm sticky top-0 z-30">
          <div className="px-4 py-4 lg:px-8 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground lg:text-3xl">{title}</h1>
              {description && (
                <p className="mt-1 text-sm text-muted-foreground">{description}</p>
              )}
            </div>
            <Button
              asChild
              className="hidden sm:flex gap-2 bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/20"
            >
              <Link href="/pricing">Upgrade Plan</Link>
            </Button>
          </div>
        </div>
        <div className="px-4 py-8 lg:px-8 lg:py-8">
          {children}
        </div>
      </main>
    </div>
  )
}

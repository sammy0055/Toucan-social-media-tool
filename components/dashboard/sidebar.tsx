"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  PenSquare,
  Calendar,
  BarChart3,
  Link2,
  Settings,
  Store,
  ChevronDown,
  Lightbulb,
} from "lucide-react"
import { useState } from "react"

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Posting Ideas", href: "/create", icon: Lightbulb },
  { name: "Create Post", href: "/create?tab=create", icon: PenSquare },
  { name: "Calendar", href: "/calendar", icon: Calendar },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
  { name: "Connections", href: "/connections", icon: Link2 },
  { name: "Settings", href: "/settings", icon: Settings },
  { name: "Account", href: "/account", icon: Settings },
]

const stores = [
  { id: 1, name: "Supermarket Paris 15e" },
  { id: 2, name: "Supermarket Lyon 3e" },
  { id: 3, name: "Supermarket Marseille" },
]

export function Sidebar() {
  const pathname = usePathname()
  const [selectedStore, setSelectedStore] = useState(stores[0])
  const [storeDropdownOpen, setStoreDropdownOpen] = useState(false)

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 bg-sidebar text-sidebar-foreground">
      <div className="flex h-full flex-col">
        {/* Logo */}
        <div className="flex h-16 items-center gap-2 border-b border-sidebar-border px-6">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <span className="text-sm font-bold text-primary-foreground">SM</span>
          </div>
          <span className="text-lg font-semibold">SocialHub</span>
        </div>

        {/* Store Selector */}
        <div className="border-b border-sidebar-border p-4">
          <button
            onClick={() => setStoreDropdownOpen(!storeDropdownOpen)}
            className="flex w-full items-center justify-between rounded-lg bg-sidebar-accent px-3 py-2 text-sm transition-colors hover:bg-sidebar-accent/80"
          >
            <div className="flex items-center gap-2">
              <Store className="h-4 w-4" />
              <span className="truncate">{selectedStore.name}</span>
            </div>
            <ChevronDown className={cn("h-4 w-4 transition-transform", storeDropdownOpen && "rotate-180")} />
          </button>
          {storeDropdownOpen && (
            <div className="mt-2 rounded-lg bg-sidebar-accent">
              {stores.map((store) => (
                <button
                  key={store.id}
                  onClick={() => {
                    setSelectedStore(store)
                    setStoreDropdownOpen(false)
                  }}
                  className={cn(
                    "flex w-full items-center gap-2 px-3 py-2 text-sm transition-colors hover:bg-sidebar-border first:rounded-t-lg last:rounded-b-lg",
                    selectedStore.id === store.id && "bg-sidebar-border"
                  )}
                >
                  <Store className="h-4 w-4" />
                  <span className="truncate">{store.name}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 p-4">
          {navigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.name}
              </Link>
            )
          })}
        </nav>

        {/* User section */}
        <div className="border-t border-sidebar-border p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-sidebar-accent">
              <span className="text-sm font-medium">JD</span>
            </div>
            <div className="flex-1 truncate">
              <p className="text-sm font-medium">Jean Dupont</p>
              <p className="text-xs text-sidebar-foreground/60">Store Manager</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}

"use client"

import React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import {
  Facebook,
  Instagram,
  Linkedin,
  Check,
  X,
  ExternalLink,
  RefreshCw,
  Trash2,
  Shield,
  AlertTriangle,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface SocialAccount {
  id: string
  name: string
  icon: React.ElementType
  connected: boolean
  accountName?: string
  accountId?: string
  lastSync?: string
  permissions?: string[]
  color: string
  bgColor: string
}

const initialAccounts: SocialAccount[] = [
  {
    id: "facebook",
    name: "Facebook",
    icon: Facebook,
    connected: true,
    accountName: "Supermarket Paris 15e",
    accountId: "1234567890",
    lastSync: "5 minutes ago",
    permissions: ["publish_pages", "read_insights", "manage_pages"],
    color: "text-facebook",
    bgColor: "bg-facebook/10",
  },
  {
    id: "instagram",
    name: "Instagram Business",
    icon: Instagram,
    connected: true,
    accountName: "@supermarket_paris15",
    accountId: "9876543210",
    lastSync: "10 minutes ago",
    permissions: ["instagram_basic", "instagram_content_publish", "instagram_manage_insights"],
    color: "text-instagram",
    bgColor: "bg-instagram/10",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    icon: Linkedin,
    connected: false,
    color: "text-linkedin",
    bgColor: "bg-linkedin/10",
  },
]

export function SocialConnections() {
  const [accounts, setAccounts] = useState(initialAccounts)
  const [disconnectDialog, setDisconnectDialog] = useState<string | null>(null)
  const [isConnecting, setIsConnecting] = useState<string | null>(null)

  const handleConnect = (accountId: string) => {
    setIsConnecting(accountId)
    // Simulate OAuth connection
    setTimeout(() => {
      setAccounts((prev) =>
        prev.map((acc) =>
          acc.id === accountId
            ? {
                ...acc,
                connected: true,
                accountName: accountId === "linkedin" ? "Supermarket Paris" : acc.accountName,
                accountId: accountId === "linkedin" ? "linkedin-123456" : acc.accountId,
                lastSync: "Just now",
                permissions: accountId === "linkedin" 
                  ? ["r_organization_social", "w_organization_social", "r_organization_admin"]
                  : acc.permissions,
              }
            : acc
        )
      )
      setIsConnecting(null)
      alert("Account connected successfully! (This is a prototype)")
    }, 1500)
  }

  const handleDisconnect = (accountId: string) => {
    setAccounts((prev) =>
      prev.map((acc) =>
        acc.id === accountId
          ? {
              ...acc,
              connected: false,
              accountName: undefined,
              accountId: undefined,
              lastSync: undefined,
              permissions: undefined,
            }
          : acc
      )
    )
    setDisconnectDialog(null)
  }

  const handleRefresh = (accountId: string) => {
    setAccounts((prev) =>
      prev.map((acc) =>
        acc.id === accountId
          ? { ...acc, lastSync: "Just now" }
          : acc
      )
    )
    alert("Account data refreshed! (This is a prototype)")
  }

  const connectedCount = accounts.filter((acc) => acc.connected).length

  return (
    <div className="space-y-6 pb-20 lg:pb-0">
      {/* Status Overview */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-muted-foreground">
            {connectedCount} of {accounts.length} accounts connected
          </p>
        </div>
        <Badge
          variant={connectedCount === accounts.length ? "default" : "secondary"}
          className="w-fit"
        >
          {connectedCount === accounts.length
            ? "All accounts connected"
            : `${accounts.length - connectedCount} account(s) need connection`}
        </Badge>
      </div>

      {/* Connection Cards */}
      <div className="grid gap-6 lg:grid-cols-3">
        {accounts.map((account) => (
          <Card
            key={account.id}
            className={cn(
              "transition-all",
              !account.connected && "border-dashed"
            )}
          >
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      "flex h-12 w-12 items-center justify-center rounded-full",
                      account.bgColor
                    )}
                  >
                    <account.icon className={cn("h-6 w-6", account.color)} />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{account.name}</CardTitle>
                    {account.connected ? (
                      <CardDescription className="flex items-center gap-1 text-success">
                        <Check className="h-3 w-3" />
                        Connected
                      </CardDescription>
                    ) : (
                      <CardDescription className="flex items-center gap-1">
                        <X className="h-3 w-3" />
                        Not connected
                      </CardDescription>
                    )}
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {account.connected ? (
                <>
                  {/* Account Info */}
                  <div className="rounded-lg bg-muted/50 p-3 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Account</span>
                      <span className="text-sm font-medium">{account.accountName}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Last sync</span>
                      <span className="text-sm">{account.lastSync}</span>
                    </div>
                  </div>

                  {/* Permissions */}
                  {account.permissions && (
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Shield className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">Permissions</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {account.permissions.map((perm) => (
                          <Badge key={perm} variant="outline" className="text-xs">
                            {perm}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 gap-1 bg-transparent"
                      onClick={() => handleRefresh(account.id)}
                    >
                      <RefreshCw className="h-3 w-3" />
                      Refresh
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-1 text-destructive hover:bg-destructive hover:text-destructive-foreground bg-transparent"
                      onClick={() => setDisconnectDialog(account.id)}
                    >
                      <Trash2 className="h-3 w-3" />
                      Disconnect
                    </Button>
                  </div>
                </>
              ) : (
                <>
                  <p className="text-sm text-muted-foreground">
                    Connect your {account.name} account to publish posts and view analytics.
                  </p>
                  <Button
                    className="w-full gap-2"
                    onClick={() => handleConnect(account.id)}
                    disabled={isConnecting === account.id}
                  >
                    {isConnecting === account.id ? (
                      <>
                        <RefreshCw className="h-4 w-4 animate-spin" />
                        Connecting...
                      </>
                    ) : (
                      <>
                        <ExternalLink className="h-4 w-4" />
                        Connect {account.name}
                      </>
                    )}
                  </Button>
                </>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Toucan Integration */}
      <Card className="border-primary/50 bg-primary/5">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20">
              <span className="text-lg font-bold text-primary">T</span>
            </div>
            <div>
              <CardTitle>Toucan Integration</CardTitle>
              <CardDescription>
                Your internal image and campaign library
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between rounded-lg bg-background/50 p-3">
            <div className="flex items-center gap-3">
              <Check className="h-5 w-5 text-success" />
              <div>
                <p className="font-medium">Connected</p>
                <p className="text-sm text-muted-foreground">
                  Access to 1,234 images across 15 campaigns
                </p>
              </div>
            </div>
            <Badge variant="default" className="bg-success text-success-foreground">
              Active
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            The Toucan integration is managed by your IT team. Contact them if you have any issues.
          </p>
        </CardContent>
      </Card>

      {/* Connection Tips */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-amber-500" />
            Connection Tips
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-muted-foreground shrink-0" />
              Make sure you have admin access to the Facebook Page or Instagram Business account you want to connect.
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-muted-foreground shrink-0" />
              Instagram Business accounts must be connected to a Facebook Page.
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-muted-foreground shrink-0" />
              LinkedIn connections require admin access to your company page.
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-muted-foreground shrink-0" />
              If you experience any issues, try disconnecting and reconnecting your account.
            </li>
          </ul>
        </CardContent>
      </Card>

      {/* Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Notification Settings</CardTitle>
          <CardDescription>
            Configure how you receive notifications about your connected accounts
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Connection alerts</Label>
              <p className="text-sm text-muted-foreground">
                Get notified when an account disconnects
              </p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Publishing confirmations</Label>
              <p className="text-sm text-muted-foreground">
                Receive confirmation when posts are published
              </p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Weekly analytics summary</Label>
              <p className="text-sm text-muted-foreground">
                Get a weekly email with your performance stats
              </p>
            </div>
            <Switch />
          </div>
        </CardContent>
      </Card>

      {/* Disconnect Confirmation Dialog */}
      <AlertDialog
        open={!!disconnectDialog}
        onOpenChange={() => setDisconnectDialog(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Disconnect Account?</AlertDialogTitle>
            <AlertDialogDescription>
              You will no longer be able to publish posts or view analytics for this account until you reconnect it.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => disconnectDialog && handleDisconnect(disconnectDialog)}
            >
              Disconnect
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

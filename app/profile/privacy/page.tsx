"use client"

import Link from "next/link"
import { ArrowLeft, Lock, Eye, Share2, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"

export default function PrivacySettingsPage() {
  return (
    <div className="min-h-screen bg-background pb-8">
      <div className="sticky top-0 z-10 bg-card border-b">
        <div className="flex items-center gap-3 px-4 py-4 max-w-md mx-auto">
          <Link href="/profile">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-lg font-semibold">Privacy Settings</h1>
        </div>
      </div>

      <main className="px-4 py-6 space-y-6 max-w-md mx-auto">
        <Card className="p-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Eye className="h-5 w-5 text-primary" />
              <h2 className="font-semibold">Data Visibility</h2>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="font-medium text-sm">Profile Visibility</p>
                <p className="text-xs text-muted-foreground mt-1">Allow agents to view your profile</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="font-medium text-sm">Activity Status</p>
                <p className="text-xs text-muted-foreground mt-1">Show when you're active</p>
              </div>
              <Switch defaultChecked />
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Share2 className="h-5 w-5 text-primary" />
              <h2 className="font-semibold">Data Sharing</h2>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="font-medium text-sm">Analytics</p>
                <p className="text-xs text-muted-foreground mt-1">Help improve our services</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="font-medium text-sm">Third-Party Sharing</p>
                <p className="text-xs text-muted-foreground mt-1">Share data with partners</p>
              </div>
              <Switch />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="font-medium text-sm">Marketing Communications</p>
                <p className="text-xs text-muted-foreground mt-1">Receive personalized offers</p>
              </div>
              <Switch />
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Download className="h-5 w-5 text-primary" />
              <h2 className="font-semibold">Your Data</h2>
            </div>
            <Separator />
            <Button variant="outline" className="w-full justify-start bg-transparent">
              <Download className="h-4 w-4 mr-2" />
              Download My Data
            </Button>
            <p className="text-xs text-muted-foreground">Request a copy of all your personal data</p>
          </div>
        </Card>

        <Card className="p-4 border-destructive/50">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Lock className="h-5 w-5 text-destructive" />
              <h2 className="font-semibold text-destructive">Danger Zone</h2>
            </div>
            <Separator />
            <Button variant="outline" className="w-full text-destructive hover:text-destructive bg-transparent">
              Delete My Account
            </Button>
            <p className="text-xs text-muted-foreground">Permanently delete your account and all associated data</p>
          </div>
        </Card>
      </main>
    </div>
  )
}

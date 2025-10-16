"use client"

import Link from "next/link"
import { ArrowLeft, Lock, Smartphone, Key, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"

export default function SecuritySettingsPage() {
  return (
    <div className="min-h-screen bg-background pb-8">
      <div className="sticky top-0 z-10 bg-card border-b">
        <div className="flex items-center gap-3 px-4 py-4 max-w-md mx-auto">
          <Link href="/profile">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-lg font-semibold">Security Settings</h1>
        </div>
      </div>

      <main className="px-4 py-6 space-y-6 max-w-md mx-auto">
        <Card className="p-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Lock className="h-5 w-5 text-primary" />
              <h2 className="font-semibold">Change Password</h2>
            </div>
            <Separator />
            <div>
              <Label htmlFor="current-password">Current Password</Label>
              <Input id="current-password" type="password" placeholder="Enter current password" className="mt-2" />
            </div>
            <div>
              <Label htmlFor="new-password">New Password</Label>
              <Input id="new-password" type="password" placeholder="Enter new password" className="mt-2" />
            </div>
            <div>
              <Label htmlFor="confirm-password">Confirm New Password</Label>
              <Input id="confirm-password" type="password" placeholder="Confirm new password" className="mt-2" />
            </div>
            <Button className="w-full">Update Password</Button>
          </div>
        </Card>

        <Card className="p-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Smartphone className="h-5 w-5 text-primary" />
              <h2 className="font-semibold">Two-Factor Authentication</h2>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="font-medium text-sm">SMS Authentication</p>
                <p className="text-xs text-muted-foreground mt-1">Receive verification codes via SMS</p>
              </div>
              <Switch />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="font-medium text-sm">Authenticator App</p>
                <p className="text-xs text-muted-foreground mt-1">Use an authenticator app for codes</p>
              </div>
              <Switch />
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Key className="h-5 w-5 text-primary" />
              <h2 className="font-semibold">Biometric Authentication</h2>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="font-medium text-sm">Face ID / Touch ID</p>
                <p className="text-xs text-muted-foreground mt-1">Use biometrics to unlock the app</p>
              </div>
              <Switch defaultChecked />
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Shield className="h-5 w-5 text-primary" />
              <h2 className="font-semibold">Active Sessions</h2>
            </div>
            <Separator />
            <div className="space-y-3">
              <div className="p-3 bg-muted/50 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-sm">iPhone 14 Pro</p>
                    <p className="text-xs text-muted-foreground mt-1">New York, USA • Active now</p>
                  </div>
                  <Button variant="ghost" size="sm" className="text-destructive">
                    Revoke
                  </Button>
                </div>
              </div>
              <div className="p-3 bg-muted/50 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-sm">MacBook Pro</p>
                    <p className="text-xs text-muted-foreground mt-1">New York, USA • 2 hours ago</p>
                  </div>
                  <Button variant="ghost" size="sm" className="text-destructive">
                    Revoke
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Card>

        <Button variant="outline" className="w-full text-destructive hover:text-destructive bg-transparent">
          Sign Out All Devices
        </Button>
      </main>
    </div>
  )
}

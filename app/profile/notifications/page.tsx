"use client"

import Link from "next/link"
import { ArrowLeft, Mail, MessageSquare, Smartphone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"

export default function NotificationSettingsPage() {
  return (
    <div className="min-h-screen bg-background pb-8">
      <div className="sticky top-0 z-10 bg-card border-b">
        <div className="flex items-center gap-3 px-4 py-4 max-w-md mx-auto">
          <Link href="/profile">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-lg font-semibold">Notification Settings</h1>
        </div>
      </div>

      <main className="px-4 py-6 space-y-6 max-w-md mx-auto">
        <Card className="p-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Smartphone className="h-5 w-5 text-primary" />
              <h2 className="font-semibold">Push Notifications</h2>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="font-medium text-sm">Payment Reminders</p>
                <p className="text-xs text-muted-foreground mt-1">Get notified before payment due dates</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="font-medium text-sm">Policy Updates</p>
                <p className="text-xs text-muted-foreground mt-1">Updates about your policies</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="font-medium text-sm">Claim Status</p>
                <p className="text-xs text-muted-foreground mt-1">Updates on your claim submissions</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="font-medium text-sm">Promotional Offers</p>
                <p className="text-xs text-muted-foreground mt-1">Special offers and promotions</p>
              </div>
              <Switch />
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-primary" />
              <h2 className="font-semibold">Email Notifications</h2>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="font-medium text-sm">Payment Confirmations</p>
                <p className="text-xs text-muted-foreground mt-1">Email receipts for payments</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="font-medium text-sm">Monthly Statements</p>
                <p className="text-xs text-muted-foreground mt-1">Monthly policy statements</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="font-medium text-sm">Newsletter</p>
                <p className="text-xs text-muted-foreground mt-1">Tips and insurance news</p>
              </div>
              <Switch />
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <MessageSquare className="h-5 w-5 text-primary" />
              <h2 className="font-semibold">SMS Notifications</h2>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="font-medium text-sm">Payment Reminders</p>
                <p className="text-xs text-muted-foreground mt-1">SMS reminders for due payments</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="font-medium text-sm">Security Alerts</p>
                <p className="text-xs text-muted-foreground mt-1">Important security notifications</p>
              </div>
              <Switch defaultChecked />
            </div>
          </div>
        </Card>

        <Button className="w-full">Save Preferences</Button>
      </main>
    </div>
  )
}

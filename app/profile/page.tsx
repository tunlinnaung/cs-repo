import Link from "next/link"
import { DashboardHeader } from "@/components/dashboard-header"
import { ProfileInfo } from "@/components/profile-info"
import { ProfileSettings } from "@/components/profile-settings"
import { BottomNav } from "@/components/bottom-nav"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  Shield,
  Bell,
  Lock,
  HelpCircle,
  LogOut,
  FileText,
  Gift,
  MemoryStickIcon as MembershipIcon,
  ClipboardList,
} from "lucide-react"

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <DashboardHeader />

      <main className="px-4 py-6 space-y-6 max-w-md mx-auto">
        <div>
          <h1 className="text-2xl font-bold">Settings</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage your account preferences</p>
        </div>

        <ProfileInfo />

        <div className="space-y-2">
          <h2 className="text-sm font-semibold text-muted-foreground px-1">Account Settings</h2>
          <Card className="divide-y">
            <Link
              href="/profile/security"
              className="w-full p-4 flex items-center gap-3 hover:bg-accent/5 transition-colors"
            >
              <Shield className="h-5 w-5 text-muted-foreground" />
              <div className="flex-1 text-left">
                <p className="font-medium text-sm">Security</p>
                <p className="text-xs text-muted-foreground">Password, 2FA, biometrics</p>
              </div>
            </Link>
            <Link
              href="/profile/notifications"
              className="w-full p-4 flex items-center gap-3 hover:bg-accent/5 transition-colors"
            >
              <Bell className="h-5 w-5 text-muted-foreground" />
              <div className="flex-1 text-left">
                <p className="font-medium text-sm">Notifications</p>
                <p className="text-xs text-muted-foreground">Email, push, SMS preferences</p>
              </div>
            </Link>
            <Link
              href="/profile/privacy"
              className="w-full p-4 flex items-center gap-3 hover:bg-accent/5 transition-colors"
            >
              <Lock className="h-5 w-5 text-muted-foreground" />
              <div className="flex-1 text-left">
                <p className="font-medium text-sm">Privacy</p>
                <p className="text-xs text-muted-foreground">Data sharing and privacy controls</p>
              </div>
            </Link>
            <Link href="/documents" className="w-full p-4 flex items-center gap-3 hover:bg-accent/5 transition-colors">
              <FileText className="h-5 w-5 text-muted-foreground" />
              <div className="flex-1 text-left">
                <p className="font-medium text-sm">Documents</p>
                <p className="text-xs text-muted-foreground">Policy documents and forms</p>
              </div>
            </Link>
            <Link href="/e-claim" className="w-full p-4 flex items-center gap-3 hover:bg-accent/5 transition-colors">
              <ClipboardList className="h-5 w-5 text-muted-foreground" />
              <div className="flex-1 text-left">
                <p className="font-medium text-sm">E-Claim</p>
                <p className="text-xs text-muted-foreground">Request, track, and manage claims</p>
              </div>
            </Link>
          </Card>
        </div>

        <div className="space-y-2">
          <h2 className="text-sm font-semibold text-muted-foreground px-1">Benefits</h2>
          <Card className="divide-y">
            <Link href="/rewards" className="w-full p-4 flex items-center gap-3 hover:bg-accent/5 transition-colors">
              <Gift className="h-5 w-5 text-muted-foreground" />
              <div className="flex-1 text-left">
                <p className="font-medium text-sm">Rewards</p>
                <p className="text-xs text-muted-foreground">Points and redemption options</p>
              </div>
            </Link>
            <Link href="/membership" className="w-full p-4 flex items-center gap-3 hover:bg-accent/5 transition-colors">
              <MembershipIcon className="h-5 w-5 text-muted-foreground" />
              <div className="flex-1 text-left">
                <p className="font-medium text-sm">Membership</p>
                <p className="text-xs text-muted-foreground">Benefits and member card</p>
              </div>
            </Link>
          </Card>
        </div>

        <div className="space-y-2">
          <h2 className="text-sm font-semibold text-muted-foreground px-1">Support</h2>
          <Card className="divide-y">
            <Link href="/support" className="w-full p-4 flex items-center gap-3 hover:bg-accent/5 transition-colors">
              <HelpCircle className="h-5 w-5 text-muted-foreground" />
              <div className="flex-1 text-left">
                <p className="font-medium text-sm">Help Center</p>
                <p className="text-xs text-muted-foreground">FAQs and support articles</p>
              </div>
            </Link>
          </Card>
        </div>

        <ProfileSettings />

        <Button variant="outline" className="w-full text-destructive hover:text-destructive bg-transparent">
          <LogOut className="h-4 w-4 mr-2" />
          Log Out
        </Button>
      </main>

      <BottomNav />
    </div>
  )
}

"use client"

import { X, Bell, FileText, CreditCard, Gift, Shield, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

interface NotificationModalProps {
  isOpen: boolean
  onClose: () => void
}

const notifications = [
  {
    id: 1,
    icon: CheckCircle2,
    title: "Payment Successful",
    message: "Your premium payment of 247,500 MMK has been processed successfully.",
    time: "2 hours ago",
    read: false,
    href: "/payments",
  },
  {
    id: 2,
    icon: FileText,
    title: "New Document Available",
    message: "Your policy renewal document is now available for download.",
    time: "1 day ago",
    read: false,
    href: "/documents",
  },
  {
    id: 3,
    icon: Gift,
    title: "Rewards Update",
    message: "You've earned 2,475 reward points! Check your rewards balance.",
    time: "2 days ago",
    read: true,
    href: "/rewards",
  },
  {
    id: 4,
    icon: Shield,
    title: "Policy Renewal Reminder",
    message: "Your Term Life Insurance policy will renew on Nov 15, 2025.",
    time: "3 days ago",
    read: true,
    href: "/policies",
  },
  {
    id: 5,
    icon: CreditCard,
    title: "Payment Due Soon",
    message: "Your next premium payment of 247,500 MMK is due on Nov 15.",
    time: "5 days ago",
    read: true,
    href: "/payments",
  },
]

export function NotificationModal({ isOpen, onClose }: NotificationModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center">
      <div className="bg-background w-full max-w-md h-full overflow-y-auto">
        <div className="sticky top-0 bg-background border-b border-border z-10">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold">Notifications</h2>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <div className="p-4 space-y-2">
          {notifications.map((notification) => (
            <Link key={notification.id} href={notification.href} onClick={onClose}>
              <div
                className={`p-4 rounded-lg border transition-colors cursor-pointer ${
                  notification.read
                    ? "bg-background hover:bg-muted/50"
                    : "bg-primary/5 border-primary/20 hover:bg-primary/10"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg ${notification.read ? "bg-muted" : "bg-primary/10"}`}>
                    <notification.icon
                      className={`h-4 w-4 ${notification.read ? "text-muted-foreground" : "text-primary"}`}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-medium text-sm">{notification.title}</p>
                      {!notification.read && (
                        <Badge className="bg-accent text-accent-foreground border-0 text-xs px-2 py-0">New</Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{notification.message}</p>
                    <p className="text-xs text-muted-foreground mt-2">{notification.time}</p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="p-4 border-t border-border">
          <Button variant="outline" className="w-full bg-transparent" onClick={onClose}>
            Mark All as Read
          </Button>
        </div>
      </div>
    </div>
  )
}

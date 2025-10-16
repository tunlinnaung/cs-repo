"use client"

import Link from "next/link"
import { X, User, LogOut, Shield, Bell, Lock, HelpCircle, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"

interface HamburgerMenuProps {
  isOpen: boolean
  onClose: () => void
}

export function HamburgerMenu({ isOpen, onClose }: HamburgerMenuProps) {
  if (!isOpen) return null

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-50" onClick={onClose} />
      <div className="fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-card z-50 shadow-xl animate-in slide-in-from-right">
        <div className="flex flex-col h-full">
          <div className="p-4 flex items-center justify-between border-b">
            <h2 className="font-semibold">Menu</h2>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-5 w-5" />
            </Button>
          </div>

          <div className="p-4 border-b">
            <div className="flex items-center gap-3">
              <Avatar className="h-12 w-12">
                <AvatarImage src="/placeholder.svg?height=48&width=48" alt="User" />
                <AvatarFallback className="bg-primary text-primary-foreground">JD</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold">John Doe</p>
                <p className="text-sm text-muted-foreground">john.doe@email.com</p>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-1">
            <Link
              href="/profile/edit"
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent/10 transition-colors"
              onClick={onClose}
            >
              <User className="h-5 w-5 text-muted-foreground" />
              <span className="font-medium">Edit Profile</span>
            </Link>

            <Separator className="my-2" />

            <Link
              href="/profile/security"
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent/10 transition-colors"
              onClick={onClose}
            >
              <Shield className="h-5 w-5 text-muted-foreground" />
              <span className="font-medium">Security Settings</span>
            </Link>

            <Link
              href="/profile/notifications"
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent/10 transition-colors"
              onClick={onClose}
            >
              <Bell className="h-5 w-5 text-muted-foreground" />
              <span className="font-medium">Notification Settings</span>
            </Link>

            <Link
              href="/profile/privacy"
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent/10 transition-colors"
              onClick={onClose}
            >
              <Lock className="h-5 w-5 text-muted-foreground" />
              <span className="font-medium">Privacy Settings</span>
            </Link>

            <Separator className="my-2" />

            <Link
              href="/documents"
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent/10 transition-colors"
              onClick={onClose}
            >
              <FileText className="h-5 w-5 text-muted-foreground" />
              <span className="font-medium">My Documents</span>
            </Link>

            <Link
              href="/support"
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent/10 transition-colors"
              onClick={onClose}
            >
              <HelpCircle className="h-5 w-5 text-muted-foreground" />
              <span className="font-medium">Help & Support</span>
            </Link>
          </div>

          <div className="p-4 border-t">
            <Button variant="outline" className="w-full text-destructive hover:text-destructive bg-transparent">
              <LogOut className="h-4 w-4 mr-2" />
              Log Out
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}

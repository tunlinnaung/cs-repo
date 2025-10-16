"use client"

import Link from "next/link"
import { ArrowLeft, Camera } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function EditProfilePage() {
  return (
    <div className="min-h-screen bg-background pb-8">
      <div className="sticky top-0 z-10 bg-card border-b">
        <div className="flex items-center gap-3 px-4 py-4 max-w-md mx-auto">
          <Link href="/profile">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-lg font-semibold">Edit Profile</h1>
        </div>
      </div>

      <main className="px-4 py-6 space-y-6 max-w-md mx-auto">
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <Avatar className="h-24 w-24">
              <AvatarImage src="/placeholder.svg?height=96&width=96" alt="User" />
              <AvatarFallback className="bg-primary text-primary-foreground text-2xl">JD</AvatarFallback>
            </Avatar>
            <Button size="icon" className="absolute bottom-0 right-0 rounded-full h-8 w-8">
              <Camera className="h-4 w-4" />
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">Change profile photo</p>
        </div>

        <Card className="p-4">
          <div className="space-y-4">
            <div>
              <Label htmlFor="full-name">Full Name</Label>
              <Input id="full-name" type="text" defaultValue="John Doe" className="mt-2" />
            </div>

            <div>
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" type="email" defaultValue="john.doe@email.com" className="mt-2" />
            </div>

            <div>
              <Label htmlFor="phone">Phone Number</Label>
              <Input id="phone" type="tel" defaultValue="+1 (555) 123-4567" className="mt-2" />
            </div>

            <div>
              <Label htmlFor="dob">Date of Birth</Label>
              <Input id="dob" type="date" defaultValue="1985-06-15" className="mt-2" />
            </div>

            <div>
              <Label htmlFor="address">Address</Label>
              <Input id="address" type="text" defaultValue="123 Main Street" className="mt-2" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="city">City</Label>
                <Input id="city" type="text" defaultValue="New York" className="mt-2" />
              </div>
              <div>
                <Label htmlFor="zip">ZIP Code</Label>
                <Input id="zip" type="text" defaultValue="10001" className="mt-2" />
              </div>
            </div>

            <div>
              <Label htmlFor="state">State</Label>
              <Input id="state" type="text" defaultValue="New York" className="mt-2" />
            </div>
          </div>
        </Card>

        <div className="flex gap-3">
          <Link href="/profile" className="flex-1">
            <Button variant="outline" className="w-full bg-transparent">
              Cancel
            </Button>
          </Link>
          <Button className="flex-1">Save Changes</Button>
        </div>
      </main>
    </div>
  )
}

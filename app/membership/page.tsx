"use client"

import Link from "next/link"
import { ArrowLeft, CreditCard, CheckCircle2, QrCode, Sparkles, Building2, Heart, Stethoscope } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { DashboardHeader } from "@/components/dashboard-header"
import { BottomNav } from "@/components/bottom-nav"
import { useState } from "react"

const membershipBenefits = [
  {
    category: "Healthcare Discounts",
    icon: Stethoscope,
    items: [
      { name: "Yangon General Hospital", discount: "15% off consultations" },
      { name: "Asia Royal Hospital", discount: "20% off lab tests" },
      { name: "Victoria Hospital", discount: "10% off procedures" },
      { name: "Grand Hantha Hospital", discount: "15% off pharmacy" },
    ],
  },
  {
    category: "Wellness Centers",
    icon: Heart,
    items: [
      { name: "Fitness First Gym", discount: "25% off membership" },
      { name: "Spa Sanctuary", discount: "20% off treatments" },
      { name: "Yoga Studio", discount: "15% off classes" },
    ],
  },
  {
    category: "Partner Merchants",
    icon: Building2,
    items: [
      { name: "Restaurants & Cafes", discount: "10-15% off" },
      { name: "Hotels & Resorts", discount: "20% off stays" },
      { name: "Travel Agencies", discount: "15% off bookings" },
    ],
  },
]

export default function MembershipPage() {
  const [showQR, setShowQR] = useState(false)

  return (
    <div className="min-h-screen bg-background pb-20">
      <DashboardHeader />

      <main className="px-4 py-6 space-y-6 max-w-md mx-auto">
        <div className="flex items-center gap-3">
          <Link href="/profile">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold">Membership</h1>
            <p className="text-sm text-muted-foreground">Your benefits & rewards</p>
          </div>
        </div>

        <Card className="p-6 bg-gradient-to-br from-primary via-primary/90 to-accent text-primary-foreground relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12" />

          <div className="relative z-10">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5" />
                <span className="text-sm font-semibold">PREMIUM MEMBER</span>
              </div>
              <CreditCard className="h-6 w-6" />
            </div>

            <div className="space-y-1 mb-6">
              <p className="text-2xl font-bold">John Doe</p>
              <p className="text-sm opacity-90">Member since 2023</p>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs opacity-75">Member ID</p>
                <p className="font-mono font-semibold">LIP-2024-8901</p>
              </div>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => setShowQR(true)}
                className="bg-white/20 hover:bg-white/30 text-white border-white/30"
              >
                <QrCode className="h-4 w-4 mr-2" />
                Show QR
              </Button>
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-accent/5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <CheckCircle2 className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-sm">Active Membership</h3>
              <p className="text-xs text-muted-foreground">Valid until Dec 31, 2024</p>
            </div>
          </div>
        </Card>

        <div>
          <h2 className="text-lg font-semibold mb-3">Member Benefits</h2>
          <div className="space-y-4">
            {membershipBenefits.map((benefit, index) => (
              <Card key={index} className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <benefit.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold">{benefit.category}</h3>
                </div>
                <div className="space-y-2 ml-13">
                  {benefit.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <div className="flex-1">
                        <p className="text-sm font-medium">{item.name}</p>
                        <p className="text-xs text-muted-foreground">{item.discount}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>

        <Card className="p-4 bg-gradient-to-br from-accent/10 to-primary/5">
          <h3 className="font-semibold text-sm mb-2">How to Use Your Benefits</h3>
          <ol className="text-xs text-muted-foreground space-y-1 ml-4">
            <li>1. Show your member QR code at partner locations</li>
            <li>2. Staff will scan and verify your membership</li>
            <li>3. Discount will be applied automatically</li>
            <li>4. Enjoy your savings!</li>
          </ol>
        </Card>
      </main>

      <BottomNav />

      {showQR && (
        <>
          <div className="fixed inset-0 bg-black/50 z-50" onClick={() => setShowQR(false)} />
          <div className="fixed inset-x-4 top-1/2 -translate-y-1/2 z-50 bg-card rounded-2xl shadow-xl max-w-md mx-auto p-6">
            <div className="text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                <QrCode className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Member QR Code</h3>
                <p className="text-sm text-muted-foreground mt-1">Show this at partner locations</p>
              </div>
              <Card className="p-6 bg-white">
                <img src="/membership-qr-code.jpg" alt="Member QR Code" className="w-full h-auto" />
              </Card>
              <div className="text-center">
                <p className="text-xs text-muted-foreground">Member ID</p>
                <p className="font-mono font-semibold">LIP-2024-8901</p>
              </div>
              <Button onClick={() => setShowQR(false)} className="w-full">
                Close
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

"use client"

import Link from "next/link"
import { ArrowLeft, Gift, TrendingUp, ShoppingBag, Utensils, DollarSign } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DashboardHeader } from "@/components/dashboard-header"
import { BottomNav } from "@/components/bottom-nav"
import { useState } from "react"

const rewardCategories = [
  {
    id: "restaurants",
    name: "Restaurants",
    icon: Utensils,
    items: [
      { name: "Golden Palace Restaurant", points: 500, value: "500 MMK" },
      { name: "Shan Noodle House", points: 300, value: "300 MMK" },
      { name: "Thai Garden", points: 1000, value: "1000 MMK" },
    ],
  },
  {
    id: "shopping",
    name: "Shopping",
    icon: ShoppingBag,
    items: [
      { name: "City Mall Voucher", points: 2000, value: "2000 MMK" },
      { name: "Fashion Store Credit", points: 1500, value: "1500 MMK" },
      { name: "Electronics Discount", points: 3000, value: "3000 MMK" },
    ],
  },
  {
    id: "cash",
    name: "Cash Back",
    icon: DollarSign,
    items: [
      { name: "Convert to MMK", points: 100, value: "100 MMK", description: "1 point = 1 MMK" },
      { name: "Premium Payment Credit", points: 500, value: "500 MMK", description: "Use for policy payments" },
    ],
  },
]

export default function RewardsPage() {
  const [points] = useState(2450)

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
            <h1 className="text-2xl font-bold">Rewards</h1>
            <p className="text-sm text-muted-foreground">Redeem your points</p>
          </div>
        </div>

        <Card className="p-6 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 text-muted-foreground mb-1">
                <Gift className="h-4 w-4" />
                <span className="text-sm">Available Points</span>
              </div>
              <p className="text-4xl font-bold">{points.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground mt-1">≈ {points.toLocaleString()} MMK</p>
            </div>
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
              <TrendingUp className="h-8 w-8 text-primary" />
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-accent/5">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Gift className="h-5 w-5 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-sm">How to Earn Points</h3>
              <ul className="text-xs text-muted-foreground mt-2 space-y-1">
                <li>• Pay premiums on time: 10 points per 1,000 MMK</li>
                <li>• Refer a friend: 500 points</li>
                <li>• Complete health checkup: 200 points</li>
                <li>• Annual policy renewal: 1000 points</li>
              </ul>
            </div>
          </div>
        </Card>

        <div>
          <h2 className="text-lg font-semibold mb-3">Redeem Points</h2>
          <Tabs defaultValue="restaurants" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="restaurants">
                <Utensils className="h-4 w-4 mr-1" />
                Food
              </TabsTrigger>
              <TabsTrigger value="shopping">
                <ShoppingBag className="h-4 w-4 mr-1" />
                Shop
              </TabsTrigger>
              <TabsTrigger value="cash">
                <DollarSign className="h-4 w-4 mr-1" />
                Cash
              </TabsTrigger>
            </TabsList>

            {rewardCategories.map((category) => (
              <TabsContent key={category.id} value={category.id} className="space-y-3 mt-4">
                {category.items.map((item, index) => (
                  <Card key={index} className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold text-sm">{item.name}</h3>
                        {item.description && <p className="text-xs text-muted-foreground mt-1">{item.description}</p>}
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-xs font-medium text-primary">{item.points} points</span>
                          <span className="text-xs text-muted-foreground">= {item.value}</span>
                        </div>
                      </div>
                      <Button size="sm" disabled={points < item.points}>
                        Redeem
                      </Button>
                    </div>
                  </Card>
                ))}
              </TabsContent>
            ))}
          </Tabs>
        </div>

        <Card className="p-4">
          <h3 className="font-semibold text-sm mb-3">Recent Transactions</h3>
          <div className="space-y-3">
            {[
              { type: "earned", desc: "Premium Payment", points: "+247", date: "Feb 1, 2024" },
              { type: "redeemed", desc: "Restaurant Voucher", points: "-500", date: "Jan 28, 2024" },
              { type: "earned", desc: "Health Checkup Bonus", points: "+200", date: "Jan 15, 2024" },
            ].map((transaction, index) => (
              <div key={index} className="flex items-center justify-between py-2 border-b last:border-0">
                <div>
                  <p className="text-sm font-medium">{transaction.desc}</p>
                  <p className="text-xs text-muted-foreground">{transaction.date}</p>
                </div>
                <span
                  className={`text-sm font-semibold ${
                    transaction.type === "earned" ? "text-green-500" : "text-muted-foreground"
                  }`}
                >
                  {transaction.points}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </main>

      <BottomNav />
    </div>
  )
}

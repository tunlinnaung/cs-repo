"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Shield, Heart, Users, ChevronRight } from "lucide-react"
import { useState, useEffect } from "react"
import Link from "next/link"

const products = [
  {
    id: "term-life",
    icon: Shield,
    title: "Term Life Insurance",
    description: "Affordable protection for your family's future",
    color: "from-primary/20 to-primary/5",
    iconColor: "text-primary",
  },
  {
    id: "health",
    icon: Heart,
    title: "Health Insurance",
    description: "Comprehensive medical coverage for you and your loved ones",
    color: "from-accent/20 to-accent/5",
    iconColor: "text-accent",
  },
  {
    id: "family",
    icon: Users,
    title: "Family Protection Plan",
    description: "Complete coverage for your entire family",
    color: "from-secondary/20 to-secondary/5",
    iconColor: "text-secondary",
  },
]

export function ProductBanner() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % products.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-muted-foreground">Explore Our Products</h2>
        <div className="flex gap-1">
          {products.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-1.5 rounded-full transition-all ${
                index === currentIndex ? "w-6 bg-primary" : "w-1.5 bg-muted"
              }`}
            />
          ))}
        </div>
      </div>

      <Card
        className={`bg-gradient-to-br ${products[currentIndex].color} border border-border/50 overflow-hidden shadow-sm relative`}
      >
        <div className="p-5">
          <div className="flex items-start gap-4">
            <div className={`p-3 rounded-xl bg-card shadow-sm ${products[currentIndex].iconColor}`}>
              {(() => {
                const Icon = products[currentIndex].icon
                return <Icon className="h-6 w-6" />
              })()}
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-base text-foreground">{products[currentIndex].title}</h3>
              <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{products[currentIndex].description}</p>
              <Link href={`/products/${products[currentIndex].id}`}>
                <Button size="sm" className="mt-3 h-9 shadow-sm">
                  Learn More
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}

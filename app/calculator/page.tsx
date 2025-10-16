"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Calculator } from "lucide-react"
import { BottomNav } from "@/components/bottom-nav"

export default function PremiumCalculatorPage() {
  const [age, setAge] = useState("")
  const [coverage, setCoverage] = useState("")
  const [term, setTerm] = useState("")
  const [productType, setProductType] = useState("")
  const [premium, setPremium] = useState<number | null>(null)

  const calculatePremium = () => {
    if (!age || !coverage || !term || !productType) return

    const ageNum = Number.parseInt(age)
    const coverageNum = Number.parseInt(coverage)
    const termNum = Number.parseInt(term)

    let baseRate = 0.001
    if (productType === "term-life") baseRate = 0.0008
    if (productType === "health") baseRate = 0.0012
    if (productType === "family") baseRate = 0.0015

    const ageFactor = 1 + (ageNum - 25) * 0.02
    const termFactor = 1 - (termNum - 10) * 0.01

    const monthlyPremium = (coverageNum * baseRate * ageFactor * termFactor) / 12

    setPremium(Math.round(monthlyPremium))
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="bg-gradient-to-br from-primary to-primary/80 text-white">
        <div className="max-w-md mx-auto px-4 py-6">
          <Link href="/">
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/20 mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
          </Link>
          <div className="flex items-center gap-3">
            <Calculator className="h-8 w-8" />
            <div>
              <h1 className="text-2xl font-bold">Premium Calculator</h1>
              <p className="text-white/90 text-sm mt-1">Calculate your insurance premium</p>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-md mx-auto px-4 py-6 space-y-6">
        <Card className="p-5">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="product-type">Product Type</Label>
              <Select value={productType} onValueChange={setProductType}>
                <SelectTrigger id="product-type">
                  <SelectValue placeholder="Select product type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="term-life">Term Life Insurance</SelectItem>
                  <SelectItem value="health">Health Insurance</SelectItem>
                  <SelectItem value="family">Family Protection Plan</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="age">Your Age</Label>
              <Input
                id="age"
                type="number"
                placeholder="Enter your age"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                min="18"
                max="65"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="coverage">Coverage Amount (MMK)</Label>
              <Input
                id="coverage"
                type="number"
                placeholder="e.g., 10000000"
                value={coverage}
                onChange={(e) => setCoverage(e.target.value)}
                min="1000000"
                step="1000000"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="term">Policy Term (Years)</Label>
              <Select value={term} onValueChange={setTerm}>
                <SelectTrigger id="term">
                  <SelectValue placeholder="Select term" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="10">10 Years</SelectItem>
                  <SelectItem value="15">15 Years</SelectItem>
                  <SelectItem value="20">20 Years</SelectItem>
                  <SelectItem value="25">25 Years</SelectItem>
                  <SelectItem value="30">30 Years</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button onClick={calculatePremium} className="w-full">
              <Calculator className="h-4 w-4 mr-2" />
              Calculate Premium
            </Button>
          </div>
        </Card>

        {premium !== null && (
          <Card className="p-5 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2">Estimated Monthly Premium</p>
              <p className="text-4xl font-bold text-primary mb-1">{premium.toLocaleString()} MMK</p>
              <p className="text-xs text-muted-foreground mb-4">Annual: {(premium * 12).toLocaleString()} MMK</p>
              <div className="space-y-2 text-left bg-background/50 rounded-lg p-3 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Coverage:</span>
                  <span className="font-medium">{Number.parseInt(coverage).toLocaleString()} MMK</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Term:</span>
                  <span className="font-medium">{term} Years</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Age:</span>
                  <span className="font-medium">{age} Years</span>
                </div>
              </div>
              <Button className="w-full">Apply Now</Button>
              <p className="text-xs text-muted-foreground mt-3">
                This is an estimate. Final premium may vary based on medical examination and other factors.
              </p>
            </div>
          </Card>
        )}

        <Card className="p-4 bg-accent/50">
          <p className="text-sm text-muted-foreground mb-3">
            <strong>Note:</strong> This calculator provides an estimate only. Actual premiums depend on various factors
            including medical history, lifestyle, and underwriting assessment.
          </p>
          <Link href="/support">
            <Button variant="outline" className="w-full bg-transparent">
              Speak with an Advisor
            </Button>
          </Link>
        </Card>
      </main>

      <BottomNav />
    </div>
  )
}

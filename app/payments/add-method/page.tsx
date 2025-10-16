"use client"

import Link from "next/link"
import { ArrowLeft, CreditCard, Smartphone, Building2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useState } from "react"

const myanmarBanks = [
  { id: "kpay", name: "KBZ Pay" },
  { id: "ayapay", name: "AYA Pay" },
  { id: "wavepay", name: "Wave Pay" },
  { id: "cbpay", name: "CB Pay" },
  { id: "okdollar", name: "OK Dollar" },
  { id: "mpitesan", name: "MPitesan" },
]

export default function AddPaymentMethodPage() {
  const [selectedBank, setSelectedBank] = useState("")

  return (
    <div className="min-h-screen bg-background pb-8">
      <div className="sticky top-0 z-10 bg-card border-b">
        <div className="flex items-center gap-3 px-4 py-4 max-w-md mx-auto">
          <Link href="/payments">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-lg font-semibold">Add Payment Method</h1>
        </div>
      </div>

      <main className="px-4 py-6 max-w-md mx-auto">
        <Tabs defaultValue="mobile" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="mobile">
              <Smartphone className="h-4 w-4 mr-2" />
              Mobile
            </TabsTrigger>
            <TabsTrigger value="card">
              <CreditCard className="h-4 w-4 mr-2" />
              Card
            </TabsTrigger>
            <TabsTrigger value="bank">
              <Building2 className="h-4 w-4 mr-2" />
              Bank
            </TabsTrigger>
          </TabsList>

          <TabsContent value="mobile" className="space-y-4 mt-6">
            <Card className="p-4">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="bank-select">Select Mobile Banking Provider</Label>
                  <select
                    id="bank-select"
                    value={selectedBank}
                    onChange={(e) => setSelectedBank(e.target.value)}
                    className="w-full mt-2 p-3 border rounded-lg bg-background"
                  >
                    <option value="">Choose a provider...</option>
                    {myanmarBanks.map((bank) => (
                      <option key={bank.id} value={bank.id}>
                        {bank.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" type="tel" placeholder="09xxxxxxxxx" className="mt-2" />
                </div>

                <div>
                  <Label htmlFor="account-name">Account Name</Label>
                  <Input id="account-name" type="text" placeholder="John Doe" className="mt-2" />
                </div>

                <Button className="w-full" disabled={!selectedBank}>
                  Add Mobile Banking
                </Button>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="card" className="space-y-4 mt-6">
            <Card className="p-4">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="card-number">Card Number</Label>
                  <Input id="card-number" type="text" placeholder="1234 5678 9012 3456" className="mt-2" />
                </div>

                <div>
                  <Label htmlFor="card-name">Cardholder Name</Label>
                  <Input id="card-name" type="text" placeholder="John Doe" className="mt-2" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="expiry">Expiry Date</Label>
                    <Input id="expiry" type="text" placeholder="MM/YY" className="mt-2" />
                  </div>
                  <div>
                    <Label htmlFor="cvv">CVV</Label>
                    <Input id="cvv" type="text" placeholder="123" className="mt-2" />
                  </div>
                </div>

                <Button className="w-full">Add Card</Button>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="bank" className="space-y-4 mt-6">
            <Card className="p-4">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="bank-name">Bank Name</Label>
                  <Input id="bank-name" type="text" placeholder="Enter bank name" className="mt-2" />
                </div>

                <div>
                  <Label htmlFor="account-number">Account Number</Label>
                  <Input id="account-number" type="text" placeholder="Enter account number" className="mt-2" />
                </div>

                <div>
                  <Label htmlFor="routing">Routing Number</Label>
                  <Input id="routing" type="text" placeholder="Enter routing number" className="mt-2" />
                </div>

                <div>
                  <Label htmlFor="holder-name">Account Holder Name</Label>
                  <Input id="holder-name" type="text" placeholder="John Doe" className="mt-2" />
                </div>

                <Button className="w-full">Add Bank Account</Button>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}

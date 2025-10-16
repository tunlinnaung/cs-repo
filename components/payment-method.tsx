"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CreditCard, Plus } from "lucide-react"

export function PaymentMethod() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Payment Method</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
          <div className="p-2 bg-primary/10 rounded-lg">
            <CreditCard className="h-5 w-5 text-primary" />
          </div>
          <div className="flex-1">
            <p className="font-medium">•••• •••• •••• 4242</p>
            <p className="text-xs text-muted-foreground mt-0.5">Expires 12/26</p>
          </div>
          <Link href="/payments/add-method">
            <Button variant="ghost" size="sm">
              Edit
            </Button>
          </Link>
        </div>

        <Link href="/payments/add-method">
          <Button variant="outline" className="w-full bg-transparent">
            <Plus className="h-4 w-4 mr-2" />
            Add Payment Method
          </Button>
        </Link>
      </CardContent>
    </Card>
  )
}

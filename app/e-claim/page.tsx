"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, Plus, FileText, Clock, CheckCircle, XCircle, AlertCircle } from "lucide-react"
import { BottomNav } from "@/components/bottom-nav"

const claims = [
  {
    id: "CLM-2024-001",
    type: "Medical Claim",
    amount: "450,000 MMK",
    status: "approved",
    date: "2024-01-15",
    hospital: "Yangon General Hospital",
  },
  {
    id: "CLM-2024-002",
    type: "Hospitalization",
    amount: "1,200,000 MMK",
    status: "processing",
    date: "2024-01-20",
    hospital: "Asia Royal Hospital",
  },
  {
    id: "CLM-2023-089",
    type: "Outpatient",
    amount: "85,000 MMK",
    status: "rejected",
    date: "2023-12-10",
    hospital: "City Clinic",
    reason: "Pre-existing condition not covered",
  },
]

const forms = [
  { id: 1, name: "Claim Request Form", description: "Submit a new insurance claim", icon: FileText },
  { id: 2, name: "Policy Status Change", description: "Request changes to your policy", icon: FileText },
  { id: 3, name: "Beneficiary Update", description: "Update beneficiary information", icon: FileText },
  { id: 4, name: "Address Change Form", description: "Update your contact details", icon: FileText },
]

export default function EClaimPage() {
  const [activeTab, setActiveTab] = useState("claims")

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved":
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case "processing":
        return <Clock className="h-5 w-5 text-yellow-600" />
      case "rejected":
        return <XCircle className="h-5 w-5 text-red-600" />
      default:
        return <AlertCircle className="h-5 w-5 text-gray-600" />
    }
  }

  const getStatusBadge = (status: string) => {
    const variants: Record<string, string> = {
      approved: "bg-green-100 text-green-700",
      processing: "bg-yellow-100 text-yellow-700",
      rejected: "bg-red-100 text-red-700",
    }
    return (
      <Badge className={variants[status] || "bg-gray-100 text-gray-700"}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    )
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="bg-gradient-to-br from-primary to-primary/80 text-white">
        <div className="max-w-md mx-auto px-4 py-6">
          <Link href="/profile">
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/20 mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
          </Link>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">E-Claim</h1>
              <p className="text-white/90 text-sm mt-1">Manage your insurance claims</p>
            </div>
            <Link href="/e-claim/new">
              <Button size="sm" variant="secondary">
                <Plus className="h-4 w-4 mr-2" />
                New Claim
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <main className="max-w-md mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="claims">Claims</TabsTrigger>
            <TabsTrigger value="forms">Forms</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          <TabsContent value="claims" className="space-y-3">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-sm font-semibold text-muted-foreground">Active Claims</h2>
              <Badge variant="outline">{claims.filter((c) => c.status === "processing").length} Pending</Badge>
            </div>
            {claims
              .filter((claim) => claim.status !== "rejected")
              .map((claim) => (
                <Link key={claim.id} href={`/e-claim/${claim.id}`}>
                  <Card className="p-4 hover:bg-accent/5 transition-colors">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-start gap-3">
                        {getStatusIcon(claim.status)}
                        <div>
                          <p className="font-semibold text-sm">{claim.id}</p>
                          <p className="text-xs text-muted-foreground">{claim.type}</p>
                        </div>
                      </div>
                      {getStatusBadge(claim.status)}
                    </div>
                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Amount:</span>
                        <span className="font-medium">{claim.amount}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Hospital:</span>
                        <span className="font-medium">{claim.hospital}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Date:</span>
                        <span className="font-medium">{claim.date}</span>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
          </TabsContent>

          <TabsContent value="forms" className="space-y-3">
            <h2 className="text-sm font-semibold text-muted-foreground mb-2">Request Forms</h2>
            {forms.map((form) => {
              const Icon = form.icon
              return (
                <Link key={form.id} href={`/e-claim/forms/${form.id}`}>
                  <Card className="p-4 hover:bg-accent/5 transition-colors">
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-sm">{form.name}</p>
                        <p className="text-xs text-muted-foreground mt-1">{form.description}</p>
                      </div>
                    </div>
                  </Card>
                </Link>
              )
            })}
          </TabsContent>

          <TabsContent value="history" className="space-y-3">
            <h2 className="text-sm font-semibold text-muted-foreground mb-2">Claim History</h2>
            {claims.map((claim) => (
              <Link key={claim.id} href={`/e-claim/${claim.id}`}>
                <Card className="p-4 hover:bg-accent/5 transition-colors">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start gap-3">
                      {getStatusIcon(claim.status)}
                      <div>
                        <p className="font-semibold text-sm">{claim.id}</p>
                        <p className="text-xs text-muted-foreground">{claim.type}</p>
                      </div>
                    </div>
                    {getStatusBadge(claim.status)}
                  </div>
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Amount:</span>
                      <span className="font-medium">{claim.amount}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Date:</span>
                      <span className="font-medium">{claim.date}</span>
                    </div>
                    {claim.reason && (
                      <div className="mt-2 p-2 bg-red-50 rounded text-red-700">
                        <p className="text-xs">
                          <strong>Reason:</strong> {claim.reason}
                        </p>
                      </div>
                    )}
                  </div>
                </Card>
              </Link>
            ))}
          </TabsContent>
        </Tabs>
      </main>

      <BottomNav />
    </div>
  )
}

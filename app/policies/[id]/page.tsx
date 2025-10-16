import Link from "next/link"
import { ArrowLeft, Shield, Download, Calendar, DollarSign, User, Phone, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

const policyDetails = {
  1: {
    id: 1,
    type: "Term Life Insurance",
    policyNumber: "TL-2024-8901",
    coverage: "500M MMK",
    premium: "147,500 MMK",
    status: "Active",
    startDate: "Jan 15, 2024",
    endDate: "Jan 15, 2044",
    beneficiaries: [
      { name: "Jane Doe", relationship: "Spouse", percentage: "60%" },
      { name: "John Doe Jr.", relationship: "Child", percentage: "40%" },
    ],
    paymentFrequency: "Monthly",
    nextPayment: "March 15, 2024",
    agent: {
      name: "Sarah Johnson",
      phone: "+1 (555) 123-4567",
      email: "sarah.johnson@lifeinsurance.com",
    },
  },
  2: {
    id: 2,
    type: "Whole Life Insurance",
    policyNumber: "WL-2023-4567",
    coverage: "350M MMK",
    premium: "100,000 MMK",
    status: "Active",
    startDate: "Mar 10, 2023",
    endDate: "Lifetime",
    beneficiaries: [{ name: "Jane Doe", relationship: "Spouse", percentage: "100%" }],
    paymentFrequency: "Monthly",
    nextPayment: "March 10, 2024",
    agent: {
      name: "Michael Chen",
      phone: "+1 (555) 987-6543",
      email: "michael.chen@lifeinsurance.com",
    },
  },
}

export default function PolicyDetailPage({ params }: { params: { id: string } }) {
  const policy = policyDetails[params.id as keyof typeof policyDetails]

  if (!policy) {
    return <div>Policy not found</div>
  }

  return (
    <div className="min-h-screen bg-background pb-8">
      <div className="sticky top-0 z-10 bg-card border-b">
        <div className="flex items-center gap-3 px-4 py-4 max-w-md mx-auto">
          <Link href="/policies">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-lg font-semibold">Policy Details</h1>
        </div>
      </div>

      <main className="px-4 py-6 space-y-6 max-w-md mx-auto">
        <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
          <CardContent className="pt-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-3">
                <div className="p-3 bg-primary/20 rounded-lg">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-bold">{policy.type}</h2>
                  <p className="text-sm text-muted-foreground mt-1">{policy.policyNumber}</p>
                </div>
              </div>
              <Badge className="bg-accent text-accent-foreground border-0">{policy.status}</Badge>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-6">
              <div>
                <p className="text-sm text-muted-foreground">Coverage Amount</p>
                <p className="text-2xl font-bold mt-1">{policy.coverage}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Monthly Premium</p>
                <p className="text-2xl font-bold mt-1">{policy.premium}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Policy Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <Calendar className="h-5 w-5 text-muted-foreground" />
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Policy Period</p>
                <p className="font-medium">
                  {policy.startDate} - {policy.endDate}
                </p>
              </div>
            </div>

            <Separator />

            <div className="flex items-center gap-3">
              <DollarSign className="h-5 w-5 text-muted-foreground" />
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Payment Frequency</p>
                <p className="font-medium">{policy.paymentFrequency}</p>
              </div>
            </div>

            <Separator />

            <div className="flex items-center gap-3">
              <Calendar className="h-5 w-5 text-muted-foreground" />
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Next Payment Due</p>
                <p className="font-medium">{policy.nextPayment}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Beneficiaries</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {policy.beneficiaries.map((beneficiary, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <User className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{beneficiary.name}</p>
                    <p className="text-xs text-muted-foreground">{beneficiary.relationship}</p>
                  </div>
                </div>
                <Badge variant="secondary">{beneficiary.percentage}</Badge>
              </div>
            ))}
            <Button variant="outline" className="w-full mt-2 bg-transparent">
              Update Beneficiaries
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Your Agent</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-3">
              <User className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="font-medium">{policy.agent.name}</p>
                <p className="text-xs text-muted-foreground">Insurance Agent</p>
              </div>
            </div>
            <Separator />
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-muted-foreground" />
              <p className="text-sm">{policy.agent.phone}</p>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-muted-foreground" />
              <p className="text-sm">{policy.agent.email}</p>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline" className="bg-transparent">
            <Download className="h-4 w-4 mr-2" />
            Download Policy
          </Button>
          <Button>Make Payment</Button>
        </div>
      </main>
    </div>
  )
}

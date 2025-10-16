import Link from "next/link"
import { ArrowLeft, Download, Calendar, CreditCard, CheckCircle, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

const paymentDetails = {
  1: {
    id: 1,
    date: "Oct 15, 2025",
    amount: "247,500 MMK",
    status: "Paid",
    method: "Visa •••• 4242",
    transactionId: "TXN-2025-10-15-8901",
    policies: [
      { name: "Term Life Insurance", policyNumber: "TL-2024-8901", amount: "147,500 MMK" },
      { name: "Whole Life Insurance", policyNumber: "WL-2023-4567", amount: "100,000 MMK" },
    ],
    paymentMethod: {
      type: "Credit Card",
      last4: "4242",
      brand: "Visa",
    },
  },
}

export default function PaymentDetailPage({ params }: { params: { id: string } }) {
  const payment = paymentDetails[params.id as keyof typeof paymentDetails]

  if (!payment) {
    return <div>Payment not found</div>
  }

  return (
    <div className="min-h-screen bg-background pb-8">
      <div className="sticky top-0 z-10 bg-card border-b">
        <div className="flex items-center gap-3 px-4 py-4 max-w-md mx-auto">
          <Link href="/payments">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-lg font-semibold">Payment Details</h1>
        </div>
      </div>

      <main className="px-4 py-6 space-y-6 max-w-md mx-auto">
        <Card className="bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-center mb-4">
              <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center">
                <CheckCircle className="h-8 w-8 text-accent" />
              </div>
            </div>
            <div className="text-center">
              <Badge className="bg-accent text-accent-foreground border-0 mb-3">{payment.status}</Badge>
              <p className="text-3xl font-bold">{payment.amount}</p>
              <p className="text-sm text-muted-foreground mt-2">{payment.date}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Transaction Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <FileText className="h-5 w-5 text-muted-foreground" />
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Transaction ID</p>
                <p className="font-medium text-sm">{payment.transactionId}</p>
              </div>
            </div>

            <Separator />

            <div className="flex items-center gap-3">
              <Calendar className="h-5 w-5 text-muted-foreground" />
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Payment Date</p>
                <p className="font-medium">{payment.date}</p>
              </div>
            </div>

            <Separator />

            <div className="flex items-center gap-3">
              <CreditCard className="h-5 w-5 text-muted-foreground" />
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Payment Method</p>
                <p className="font-medium">{payment.method}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Policies Covered</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {payment.policies.map((policy, index) => (
              <div key={index} className="p-3 bg-muted/50 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-sm">{policy.name}</p>
                    <p className="text-xs text-muted-foreground mt-1">{policy.policyNumber}</p>
                  </div>
                  <p className="font-semibold">{policy.amount}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline" className="bg-transparent">
            <Download className="h-4 w-4 mr-2" />
            Download Receipt
          </Button>
          <Button>Contact Support</Button>
        </div>
      </main>
    </div>
  )
}

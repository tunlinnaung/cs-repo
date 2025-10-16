import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ChevronRight } from "lucide-react"

const payments = [
  {
    id: 1,
    date: "Oct 15, 2025",
    amount: "247,500 MMK",
    status: "Paid",
    method: "Visa •••• 4242",
  },
  {
    id: 2,
    date: "Sep 15, 2025",
    amount: "247,500 MMK",
    status: "Paid",
    method: "Visa •••• 4242",
  },
  {
    id: 3,
    date: "Aug 15, 2025",
    amount: "247,500 MMK",
    status: "Paid",
    method: "Visa •••• 4242",
  },
  {
    id: 4,
    date: "Jul 15, 2025",
    amount: "247,500 MMK",
    status: "Paid",
    method: "Visa •••• 4242",
  },
]

export function PaymentHistory() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Payment History</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {payments.map((payment) => (
          <Link key={payment.id} href={`/payments/${payment.id}`}>
            <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-medium">{payment.amount}</p>
                  <Badge variant="secondary" className="bg-accent/10 text-accent border-0 text-xs">
                    {payment.status}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground mt-1">{payment.date}</p>
                <p className="text-xs text-muted-foreground">{payment.method}</p>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </div>
          </Link>
        ))}
      </CardContent>
    </Card>
  )
}

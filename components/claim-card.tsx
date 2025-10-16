import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { FileText, ChevronRight } from "lucide-react"

interface ClaimCardProps {
  claim: {
    id: number
    claimNumber: string
    type: string
    status: string
    submittedDate: string
    amount: string
    policyNumber: string
  }
}

export function ClaimCard({ claim }: ClaimCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Approved":
        return "bg-green-500/10 text-green-700 dark:text-green-400"
      case "In Review":
        return "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400"
      case "Completed":
        return "bg-blue-500/10 text-blue-700 dark:text-blue-400"
      default:
        return "bg-gray-500/10 text-gray-700 dark:text-gray-400"
    }
  }

  return (
    <Card className="p-4">
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <FileText className="h-5 w-5 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-semibold text-sm leading-tight">{claim.type}</h3>
              <p className="text-xs text-muted-foreground mt-1">{claim.claimNumber}</p>
            </div>
            <Badge variant="secondary" className={getStatusColor(claim.status)}>
              {claim.status}
            </Badge>
          </div>
          <div className="mt-3 space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Submitted</span>
              <span className="font-medium">{claim.submittedDate}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Amount</span>
              <span className="font-medium">{claim.amount}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Policy</span>
              <span className="font-medium">{claim.policyNumber}</span>
            </div>
          </div>
          <Button variant="ghost" className="w-full mt-3 h-8 text-xs" size="sm">
            View Details
            <ChevronRight className="h-3 w-3 ml-1" />
          </Button>
        </div>
      </div>
    </Card>
  )
}

import Link from "next/link"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ChevronRight, Shield } from "lucide-react"

interface PolicyCardProps {
  policy: {
    id: number
    type: string
    policyNumber: string
    coverage: string
    premium: string
    status: string
    startDate: string
    endDate: string
  }
}

export function PolicyCard({ policy }: PolicyCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Shield className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold">{policy.type}</h3>
              <p className="text-xs text-muted-foreground mt-0.5">{policy.policyNumber}</p>
            </div>
          </div>
          <Badge variant="secondary" className="bg-accent/10 text-accent border-0">
            {policy.status}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-muted-foreground">Coverage Amount</p>
            <p className="text-lg font-semibold mt-1">{policy.coverage}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Monthly Premium</p>
            <p className="text-lg font-semibold mt-1">{policy.premium}</p>
          </div>
        </div>

        <div className="pt-3 border-t border-border">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>
              {policy.startDate} - {policy.endDate}
            </span>
          </div>
        </div>

        <Link href={`/policies/${policy.id}`}>
          <Button variant="ghost" className="w-full justify-between">
            View Details
            <ChevronRight className="h-4 w-4" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  )
}

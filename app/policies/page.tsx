import { DashboardHeader } from "@/components/dashboard-header"
import { PolicyCard } from "@/components/policy-card"
import { BottomNav } from "@/components/bottom-nav"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Plus, TrendingUp } from "lucide-react"

const policies = [
  {
    id: 1,
    type: "Term Life Insurance",
    policyNumber: "TL-2024-8901",
    coverage: "500M MMK",
    premium: "147,500 MMK",
    status: "Active",
    startDate: "Jan 15, 2024",
    endDate: "Jan 15, 2044",
  },
  {
    id: 2,
    type: "Whole Life Insurance",
    policyNumber: "WL-2023-4567",
    coverage: "350M MMK",
    premium: "100,000 MMK",
    status: "Active",
    startDate: "Mar 10, 2023",
    endDate: "Lifetime",
  },
]

export default function PoliciesPage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <DashboardHeader />

      <main className="px-4 py-6 space-y-6 max-w-md mx-auto">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">My Policies</h1>
            <p className="text-sm text-muted-foreground mt-1">{policies.length} active policies</p>
          </div>
          <Button size="icon" className="rounded-full">
            <Plus className="h-5 w-5" />
          </Button>
        </div>

        <Card className="p-4 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Coverage</p>
              <p className="text-2xl font-bold mt-1">850M MMK</p>
              <p className="text-xs text-muted-foreground mt-1">Monthly Premium: 247,500 MMK</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
              <TrendingUp className="h-6 w-6 text-primary" />
            </div>
          </div>
        </Card>

        <div className="space-y-4">
          {policies.map((policy) => (
            <PolicyCard key={policy.id} policy={policy} />
          ))}
        </div>

        <Button variant="outline" className="w-full bg-transparent">
          Get a Quote for Additional Coverage
        </Button>
      </main>

      <BottomNav />
    </div>
  )
}

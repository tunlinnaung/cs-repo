import { DashboardHeader } from "@/components/dashboard-header"
import { ClaimCard } from "@/components/claim-card"
import { BottomNav } from "@/components/bottom-nav"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const claims = [
  {
    id: 1,
    claimNumber: "CLM-2024-1234",
    type: "Medical Examination",
    status: "In Review",
    submittedDate: "Feb 10, 2024",
    amount: "250,000 MMK",
    policyNumber: "TL-2024-8901",
  },
  {
    id: 2,
    claimNumber: "CLM-2023-9876",
    type: "Policy Adjustment",
    status: "Approved",
    submittedDate: "Dec 5, 2023",
    amount: "0 MMK",
    policyNumber: "WL-2023-4567",
  },
]

const pastClaims = [
  {
    id: 3,
    claimNumber: "CLM-2023-5432",
    type: "Beneficiary Update",
    status: "Completed",
    submittedDate: "Aug 15, 2023",
    amount: "0 MMK",
    policyNumber: "TL-2024-8901",
  },
]

export default function ClaimsPage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <DashboardHeader />

      <main className="px-4 py-6 space-y-6 max-w-md mx-auto">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Claims</h1>
            <p className="text-sm text-muted-foreground mt-1">Track and manage your claims</p>
          </div>
          <Button size="icon" className="rounded-full">
            <Plus className="h-5 w-5" />
          </Button>
        </div>

        <Tabs defaultValue="active" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="active">Active</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>
          <TabsContent value="active" className="space-y-3 mt-4">
            {claims.map((claim) => (
              <ClaimCard key={claim.id} claim={claim} />
            ))}
          </TabsContent>
          <TabsContent value="history" className="space-y-3 mt-4">
            {pastClaims.map((claim) => (
              <ClaimCard key={claim.id} claim={claim} />
            ))}
          </TabsContent>
        </Tabs>
      </main>

      <BottomNav />
    </div>
  )
}

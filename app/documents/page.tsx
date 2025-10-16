import { DashboardHeader } from "@/components/dashboard-header"
import { DocumentCard } from "@/components/document-card"
import { BottomNav } from "@/components/bottom-nav"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, Filter } from "lucide-react"

const documents = [
  {
    id: 1,
    name: "Policy Agreement - Term Life",
    type: "Policy Document",
    date: "Jan 15, 2024",
    size: "2.4 MB",
    policyNumber: "TL-2024-8901",
  },
  {
    id: 2,
    name: "Annual Statement 2024",
    type: "Statement",
    date: "Jan 1, 2024",
    size: "856 KB",
    policyNumber: "TL-2024-8901",
  },
  {
    id: 3,
    name: "Beneficiary Form",
    type: "Form",
    date: "Dec 20, 2023",
    size: "124 KB",
    policyNumber: "WL-2023-4567",
  },
  {
    id: 4,
    name: "Policy Agreement - Whole Life",
    type: "Policy Document",
    date: "Mar 10, 2023",
    size: "3.1 MB",
    policyNumber: "WL-2023-4567",
  },
  {
    id: 5,
    name: "Premium Payment Receipt",
    type: "Receipt",
    date: "Feb 1, 2024",
    size: "89 KB",
    policyNumber: "TL-2024-8901",
  },
]

export default function DocumentsPage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <DashboardHeader />

      <main className="px-4 py-6 space-y-6 max-w-md mx-auto">
        <div>
          <h1 className="text-2xl font-bold">Documents</h1>
          <p className="text-sm text-muted-foreground mt-1">Access your policy documents</p>
        </div>

        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search documents..." className="pl-9" />
          </div>
          <Button variant="outline" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
        </div>

        <div className="space-y-3">
          {documents.map((doc) => (
            <DocumentCard key={doc.id} document={doc} />
          ))}
        </div>
      </main>

      <BottomNav />
    </div>
  )
}

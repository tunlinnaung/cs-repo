"use client"
import Link from "next/link"
import { useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, CheckCircle, Clock, XCircle, Download, FileText, User, Calendar } from "lucide-react"

// Mock data - in real app, fetch based on ID
const claimDetails = {
  "CLM-2024-001": {
    id: "CLM-2024-001",
    type: "Medical Claim",
    amount: "450,000 MMK",
    status: "approved",
    submittedDate: "2024-01-15",
    processedDate: "2024-01-18",
    hospital: "Yangon General Hospital",
    policyNumber: "POL-2023-12345",
    description: "Routine medical checkup and blood tests as per annual health screening benefit",
    documents: ["Medical Bill.pdf", "Lab Report.pdf", "Doctor's Note.pdf"],
    approvedBy: "Dr. Aung Kyaw",
    approverRole: "Claims Manager",
    approverComments: "All documents verified. Claim approved as per policy terms.",
    timeline: [
      { date: "2024-01-15", status: "Submitted", description: "Claim submitted by policyholder" },
      { date: "2024-01-16", status: "Under Review", description: "Documents verification in progress" },
      { date: "2024-01-17", status: "Approved", description: "Claim approved by claims manager" },
      { date: "2024-01-18", status: "Processed", description: "Payment initiated to bank account" },
    ],
  },
  "CLM-2024-002": {
    id: "CLM-2024-002",
    type: "Hospitalization",
    amount: "1,200,000 MMK",
    status: "processing",
    submittedDate: "2024-01-20",
    processedDate: null,
    hospital: "Asia Royal Hospital",
    policyNumber: "POL-2023-12345",
    description: "Emergency hospitalization for appendicitis surgery",
    documents: ["Hospital Bill.pdf", "Surgery Report.pdf", "Discharge Summary.pdf"],
    approvedBy: null,
    approverRole: null,
    approverComments: null,
    timeline: [
      { date: "2024-01-20", status: "Submitted", description: "Claim submitted by policyholder" },
      { date: "2024-01-21", status: "Under Review", description: "Medical team reviewing case" },
    ],
  },
  "CLM-2023-089": {
    id: "CLM-2023-089",
    type: "Outpatient",
    amount: "85,000 MMK",
    status: "rejected",
    submittedDate: "2023-12-10",
    processedDate: "2023-12-12",
    hospital: "City Clinic",
    policyNumber: "POL-2023-12345",
    description: "Treatment for chronic back pain",
    documents: ["Medical Bill.pdf", "Prescription.pdf"],
    approvedBy: "Ma Thandar Win",
    approverRole: "Senior Claims Officer",
    approverComments:
      "Pre-existing condition not covered under current policy. As per policy terms, conditions existing before policy inception are excluded from coverage.",
    timeline: [
      { date: "2023-12-10", status: "Submitted", description: "Claim submitted by policyholder" },
      { date: "2023-12-11", status: "Under Review", description: "Medical history verification" },
      { date: "2023-12-12", status: "Rejected", description: "Claim rejected - pre-existing condition" },
    ],
  },
}

export default function ClaimDetailPage() {
  const params = useParams()
  const claimId = params.id as string
  const claim = claimDetails[claimId as keyof typeof claimDetails]

  if (!claim) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="p-6 text-center">
          <p className="text-muted-foreground">Claim not found</p>
          <Link href="/e-claim">
            <Button className="mt-4">Back to Claims</Button>
          </Link>
        </Card>
      </div>
    )
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved":
        return <CheckCircle className="h-6 w-6 text-green-600" />
      case "processing":
        return <Clock className="h-6 w-6 text-yellow-600" />
      case "rejected":
        return <XCircle className="h-6 w-6 text-red-600" />
      default:
        return <Clock className="h-6 w-6 text-gray-600" />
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
    <div className="min-h-screen bg-background pb-8">
      <div className="bg-gradient-to-br from-primary to-primary/80 text-white">
        <div className="max-w-md mx-auto px-4 py-6">
          <Link href="/e-claim">
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/20 mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
          </Link>
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold">{claim.id}</h1>
              <p className="text-white/90 text-sm mt-1">{claim.type}</p>
            </div>
            {getStatusIcon(claim.status)}
          </div>
        </div>
      </div>

      <main className="max-w-md mx-auto px-4 py-6 space-y-4">
        {/* Status Card */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">Claim Status</h2>
            {getStatusBadge(claim.status)}
          </div>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Claim Amount:</span>
              <span className="font-semibold">{claim.amount}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Submitted:</span>
              <span className="font-medium">{claim.submittedDate}</span>
            </div>
            {claim.processedDate && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Processed:</span>
                <span className="font-medium">{claim.processedDate}</span>
              </div>
            )}
          </div>
        </Card>

        {/* Claim Details */}
        <Card className="p-5">
          <h2 className="font-semibold mb-4">Claim Details</h2>
          <div className="space-y-3 text-sm">
            <div>
              <p className="text-muted-foreground mb-1">Policy Number</p>
              <p className="font-medium">{claim.policyNumber}</p>
            </div>
            <Separator />
            <div>
              <p className="text-muted-foreground mb-1">Hospital/Clinic</p>
              <p className="font-medium">{claim.hospital}</p>
            </div>
            <Separator />
            <div>
              <p className="text-muted-foreground mb-1">Description</p>
              <p className="font-medium leading-relaxed">{claim.description}</p>
            </div>
          </div>
        </Card>

        {/* Documents */}
        <Card className="p-5">
          <h2 className="font-semibold mb-4">Uploaded Documents</h2>
          <div className="space-y-2">
            {claim.documents.map((doc, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-accent/5 rounded-lg">
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-primary" />
                  <span className="text-sm font-medium">{doc}</span>
                </div>
                <Button variant="ghost" size="sm">
                  <Download className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </Card>

        {/* Approval/Rejection Details */}
        {(claim.status === "approved" || claim.status === "rejected") && claim.approvedBy && (
          <Card className="p-5">
            <h2 className="font-semibold mb-4">
              {claim.status === "approved" ? "Approval Details" : "Rejection Details"}
            </h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-full bg-primary/10">
                  <User className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm">{claim.approvedBy}</p>
                  <p className="text-xs text-muted-foreground">{claim.approverRole}</p>
                </div>
              </div>
              <Separator />
              <div>
                <p className="text-sm text-muted-foreground mb-2">Comments:</p>
                <p
                  className={`text-sm leading-relaxed p-3 rounded-lg ${
                    claim.status === "approved" ? "bg-green-50 text-green-900" : "bg-red-50 text-red-900"
                  }`}
                >
                  {claim.approverComments}
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* Timeline */}
        <Card className="p-5">
          <h2 className="font-semibold mb-4">Claim Timeline</h2>
          <div className="space-y-4">
            {claim.timeline.map((event, index) => (
              <div key={index} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-3 h-3 rounded-full ${
                      index === claim.timeline.length - 1 ? "bg-primary" : "bg-muted-foreground"
                    }`}
                  />
                  {index < claim.timeline.length - 1 && <div className="w-0.5 h-full bg-border mt-1" />}
                </div>
                <div className="flex-1 pb-4">
                  <div className="flex items-center gap-2 mb-1">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">{event.date}</span>
                  </div>
                  <p className="font-medium text-sm">{event.status}</p>
                  <p className="text-xs text-muted-foreground mt-1">{event.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {claim.status === "processing" && (
          <Card className="p-4 bg-blue-50 border-blue-200">
            <p className="text-sm text-blue-900">
              <strong>Note:</strong> Your claim is currently being reviewed. We'll notify you once a decision is made.
              Expected processing time: 3-5 business days.
            </p>
          </Card>
        )}
      </main>
    </div>
  )
}

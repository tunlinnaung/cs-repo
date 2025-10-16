"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { ArrowLeft, Upload, CheckCircle, Info } from "lucide-react"

const formTemplates = {
  "1": {
    title: "Claim Request Form",
    description: "Submit a new insurance claim",
    fields: [
      { id: "claimType", label: "Claim Type", type: "select", required: true },
      { id: "policyNumber", label: "Policy Number", type: "text", required: true },
      { id: "incidentDate", label: "Date of Incident", type: "date", required: true },
      { id: "hospital", label: "Hospital/Clinic Name", type: "text", required: true },
      { id: "amount", label: "Claim Amount (MMK)", type: "number", required: true },
      { id: "description", label: "Detailed Description", type: "textarea", required: true },
      { id: "documents", label: "Supporting Documents", type: "file", required: true },
    ],
  },
  "2": {
    title: "Policy Status Change",
    description: "Request changes to your policy status",
    fields: [
      { id: "policyNumber", label: "Policy Number", type: "text", required: true },
      { id: "changeType", label: "Type of Change", type: "select", required: true },
      { id: "effectiveDate", label: "Effective Date", type: "date", required: true },
      { id: "reason", label: "Reason for Change", type: "textarea", required: true },
    ],
  },
  "3": {
    title: "Beneficiary Update",
    description: "Update beneficiary information",
    fields: [
      { id: "policyNumber", label: "Policy Number", type: "text", required: true },
      { id: "beneficiaryName", label: "Beneficiary Full Name", type: "text", required: true },
      { id: "relationship", label: "Relationship", type: "select", required: true },
      { id: "beneficiaryPhone", label: "Beneficiary Phone", type: "tel", required: true },
      { id: "beneficiaryEmail", label: "Beneficiary Email", type: "email", required: false },
      { id: "allocation", label: "Allocation Percentage", type: "number", required: true },
    ],
  },
  "4": {
    title: "Address Change Form",
    description: "Update your contact details",
    fields: [
      { id: "policyNumber", label: "Policy Number", type: "text", required: true },
      { id: "newAddress", label: "New Address", type: "textarea", required: true },
      { id: "city", label: "City/Township", type: "text", required: true },
      { id: "state", label: "State/Region", type: "text", required: true },
      { id: "postalCode", label: "Postal Code", type: "text", required: false },
      { id: "phone", label: "Contact Phone", type: "tel", required: true },
    ],
  },
}

export default function FormPage() {
  const params = useParams()
  const router = useRouter()
  const formId = params.id as string
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState<Record<string, string>>({})
  const [agreed, setAgreed] = useState(false)

  const form = formTemplates[formId as keyof typeof formTemplates]

  if (!form) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="p-6 text-center">
          <p className="text-muted-foreground">Form not found</p>
          <Link href="/e-claim">
            <Button className="mt-4">Back to E-Claim</Button>
          </Link>
        </Card>
      </div>
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!agreed) {
      alert("Please agree to the terms and conditions")
      return
    }
    setSubmitted(true)
    setTimeout(() => {
      router.push("/e-claim")
    }, 3000)
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <Card className="p-8 max-w-md w-full text-center">
          <div className="flex justify-center mb-4">
            <div className="p-4 rounded-full bg-green-100">
              <CheckCircle className="h-12 w-12 text-green-600" />
            </div>
          </div>
          <h2 className="text-2xl font-bold mb-2">Form Submitted!</h2>
          <p className="text-muted-foreground mb-4">
            Your {form.title.toLowerCase()} has been successfully submitted. We'll process your request and get back to
            you within 2-3 business days.
          </p>
          <p className="text-sm text-muted-foreground mb-6">
            Reference ID: REF-2024-{Math.floor(Math.random() * 1000)}
          </p>
          <Button onClick={() => router.push("/e-claim")} className="w-full">
            Back to E-Claim
          </Button>
        </Card>
      </div>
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
          <h1 className="text-2xl font-bold">{form.title}</h1>
          <p className="text-white/90 text-sm mt-1">{form.description}</p>
        </div>
      </div>

      <main className="max-w-md mx-auto px-4 py-6">
        <Card className="p-4 bg-blue-50 border-blue-200 mb-6">
          <div className="flex gap-3">
            <Info className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-blue-900">
              <p className="font-medium mb-1">Important Information</p>
              <p className="text-xs leading-relaxed">
                Please ensure all information is accurate. Fields marked with * are required. Processing time is
                typically 2-3 business days.
              </p>
            </div>
          </div>
        </Card>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Card className="p-5">
            <div className="space-y-5">
              {form.fields.map((field) => (
                <div key={field.id} className="space-y-2">
                  <Label htmlFor={field.id} className="text-sm font-medium">
                    {field.label}
                    {field.required && <span className="text-destructive ml-1">*</span>}
                  </Label>

                  {field.type === "select" && (
                    <Select
                      value={formData[field.id] || ""}
                      onValueChange={(value) => setFormData({ ...formData, [field.id]: value })}
                      required={field.required}
                    >
                      <SelectTrigger id={field.id}>
                        <SelectValue placeholder={`Select ${field.label.toLowerCase()}`} />
                      </SelectTrigger>
                      <SelectContent>
                        {field.id === "claimType" && (
                          <>
                            <SelectItem value="medical">Medical Claim</SelectItem>
                            <SelectItem value="hospitalization">Hospitalization</SelectItem>
                            <SelectItem value="outpatient">Outpatient</SelectItem>
                            <SelectItem value="accident">Accident</SelectItem>
                            <SelectItem value="critical-illness">Critical Illness</SelectItem>
                          </>
                        )}
                        {field.id === "changeType" && (
                          <>
                            <SelectItem value="suspend">Suspend Policy</SelectItem>
                            <SelectItem value="reinstate">Reinstate Policy</SelectItem>
                            <SelectItem value="cancel">Cancel Policy</SelectItem>
                          </>
                        )}
                        {field.id === "relationship" && (
                          <>
                            <SelectItem value="spouse">Spouse</SelectItem>
                            <SelectItem value="child">Child</SelectItem>
                            <SelectItem value="parent">Parent</SelectItem>
                            <SelectItem value="sibling">Sibling</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </>
                        )}
                      </SelectContent>
                    </Select>
                  )}

                  {field.type === "textarea" && (
                    <Textarea
                      id={field.id}
                      placeholder={`Enter ${field.label.toLowerCase()}`}
                      value={formData[field.id] || ""}
                      onChange={(e) => setFormData({ ...formData, [field.id]: e.target.value })}
                      rows={4}
                      required={field.required}
                      className="resize-none"
                    />
                  )}

                  {field.type === "file" && (
                    <Card className="p-4 border-dashed">
                      <div className="text-center">
                        <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                        <p className="text-sm text-muted-foreground mb-2">
                          Upload supporting documents (PDF, JPG, PNG)
                        </p>
                        <p className="text-xs text-muted-foreground mb-3">Maximum file size: 5MB per file</p>
                        <Button type="button" variant="outline" size="sm">
                          Choose Files
                        </Button>
                      </div>
                    </Card>
                  )}

                  {!["select", "textarea", "file"].includes(field.type) && (
                    <Input
                      id={field.id}
                      type={field.type}
                      placeholder={`Enter ${field.label.toLowerCase()}`}
                      value={formData[field.id] || ""}
                      onChange={(e) => setFormData({ ...formData, [field.id]: e.target.value })}
                      required={field.required}
                    />
                  )}
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-start gap-3">
              <Checkbox id="terms" checked={agreed} onCheckedChange={(checked) => setAgreed(checked as boolean)} />
              <div className="flex-1">
                <label htmlFor="terms" className="text-sm leading-relaxed cursor-pointer">
                  I confirm that all information provided is accurate and complete. I understand that providing false
                  information may result in claim rejection or policy cancellation.
                </label>
              </div>
            </div>
          </Card>

          <Button type="submit" className="w-full" size="lg" disabled={!agreed}>
            Submit Form
          </Button>
        </form>
      </main>
    </div>
  )
}

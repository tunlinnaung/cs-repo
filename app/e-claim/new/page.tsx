"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Upload, CheckCircle, X, FileText, Info } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export default function NewClaimPage() {
  const router = useRouter()
  const [submitted, setSubmitted] = useState(false)
  const [currentStep, setCurrentStep] = useState(1)
  const [claimType, setClaimType] = useState("")
  const [policyNumber, setPolicyNumber] = useState("")
  const [amount, setAmount] = useState("")
  const [description, setDescription] = useState("")
  const [hospital, setHospital] = useState("")
  const [treatmentDate, setTreatmentDate] = useState("")
  const [files, setFiles] = useState<string[]>([])

  const handleFileUpload = () => {
    // Simulate file upload
    setFiles([...files, `Document_${files.length + 1}.pdf`])
  }

  const removeFile = (index: number) => {
    setFiles(files.filter((_, i) => i !== index))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      router.push("/e-claim")
    }, 3000)
  }

  const nextStep = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1)
  }

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1)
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
          <h2 className="text-2xl font-bold mb-2">Claim Submitted Successfully!</h2>
          <p className="text-muted-foreground mb-4">
            Your claim has been successfully submitted. We'll review it and get back to you within 3-5 business days.
          </p>
          <div className="bg-accent/50 rounded-lg p-4 mb-6">
            <p className="text-sm text-muted-foreground mb-1">Your Claim Reference Number</p>
            <p className="text-xl font-bold text-primary">CLM-2024-{Math.floor(Math.random() * 1000)}</p>
          </div>
          <Button onClick={() => router.push("/e-claim")} className="w-full">
            View My Claims
          </Button>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background pb-6">
      <div className="bg-gradient-to-br from-primary to-primary/80 text-white">
        <div className="max-w-md mx-auto px-4 py-6">
          <Link href="/e-claim">
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/20 mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
          </Link>
          <h1 className="text-2xl font-bold">New Claim Request</h1>
          <p className="text-white/90 text-sm mt-1">Submit your insurance claim in 3 easy steps</p>

          <div className="flex items-center gap-2 mt-6">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex-1">
                <div
                  className={`h-2 rounded-full transition-all ${step <= currentStep ? "bg-white" : "bg-white/30"}`}
                />
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-xs text-white/80">
            <span>Claim Info</span>
            <span>Details</span>
            <span>Documents</span>
          </div>
        </div>
      </div>

      <main className="max-w-md mx-auto px-4 py-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Step 1: Basic Information */}
          {currentStep === 1 && (
            <Card className="p-5">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 rounded-lg bg-primary/10">
                  <FileText className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h2 className="font-semibold">Claim Information</h2>
                  <p className="text-xs text-muted-foreground">Basic details about your claim</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="claim-type">
                    Claim Type <span className="text-destructive">*</span>
                  </Label>
                  <Select value={claimType} onValueChange={setClaimType} required>
                    <SelectTrigger id="claim-type">
                      <SelectValue placeholder="Select claim type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="medical">Medical Claim</SelectItem>
                      <SelectItem value="hospitalization">Hospitalization</SelectItem>
                      <SelectItem value="outpatient">Outpatient Treatment</SelectItem>
                      <SelectItem value="accident">Accident</SelectItem>
                      <SelectItem value="critical-illness">Critical Illness</SelectItem>
                      <SelectItem value="surgery">Surgery</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground flex items-start gap-1">
                    <Info className="h-3 w-3 mt-0.5 flex-shrink-0" />
                    Choose the type that best matches your situation
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="policy-number">
                    Policy Number <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="policy-number"
                    placeholder="e.g., POL-2024-001"
                    value={policyNumber}
                    onChange={(e) => setPolicyNumber(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="amount">
                    Claim Amount (MMK) <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="amount"
                    type="number"
                    placeholder="Enter amount in MMK"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    required
                  />
                  <p className="text-xs text-muted-foreground">Enter the total amount you're claiming</p>
                </div>
              </div>
            </Card>
          )}

          {/* Step 2: Treatment Details */}
          {currentStep === 2 && (
            <Card className="p-5">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 rounded-lg bg-primary/10">
                  <FileText className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h2 className="font-semibold">Treatment Details</h2>
                  <p className="text-xs text-muted-foreground">Information about your treatment</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="hospital">
                    Hospital/Clinic Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="hospital"
                    placeholder="Enter hospital or clinic name"
                    value={hospital}
                    onChange={(e) => setHospital(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="treatment-date">
                    Treatment Date <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="treatment-date"
                    type="date"
                    value={treatmentDate}
                    onChange={(e) => setTreatmentDate(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">
                    Description <span className="text-destructive">*</span>
                  </Label>
                  <Textarea
                    id="description"
                    placeholder="Describe your medical condition, treatment received, and any other relevant details..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={5}
                    required
                    className="resize-none"
                  />
                  <p className="text-xs text-muted-foreground">
                    Provide as much detail as possible to help us process your claim faster
                  </p>
                </div>
              </div>
            </Card>
          )}

          {/* Step 3: Document Upload */}
          {currentStep === 3 && (
            <Card className="p-5">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Upload className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h2 className="font-semibold">Upload Documents</h2>
                  <p className="text-xs text-muted-foreground">Required documents for claim processing</p>
                </div>
              </div>

              <div className="space-y-4">
                <Card className="p-4 border-dashed bg-accent/30">
                  <div className="text-center">
                    <Upload className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
                    <p className="text-sm font-medium mb-1">Upload Required Documents</p>
                    <p className="text-xs text-muted-foreground mb-4">
                      Medical bills, prescriptions, lab reports, discharge summary
                    </p>
                    <Button type="button" variant="outline" size="sm" onClick={handleFileUpload}>
                      Choose Files
                    </Button>
                    <p className="text-xs text-muted-foreground mt-3">
                      Supported formats: PDF, JPG, PNG (Max 5MB each)
                    </p>
                  </div>
                </Card>

                {files.length > 0 && (
                  <div className="space-y-2">
                    <Label>Uploaded Files ({files.length})</Label>
                    {files.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-accent/50 rounded-lg">
                        <div className="flex items-center gap-2">
                          <FileText className="h-4 w-4 text-primary" />
                          <span className="text-sm">{file}</span>
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFile(index)}
                          className="h-8 w-8 p-0"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}

                <Card className="p-4 bg-blue-50 border-blue-200">
                  <div className="flex gap-2">
                    <Info className="h-4 w-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div className="text-xs text-blue-900">
                      <p className="font-medium mb-1">Required Documents:</p>
                      <ul className="list-disc list-inside space-y-0.5 text-blue-800">
                        <li>Original medical bills and receipts</li>
                        <li>Doctor's prescription</li>
                        <li>Diagnostic reports and lab results</li>
                        <li>Hospital discharge summary (if applicable)</li>
                      </ul>
                    </div>
                  </div>
                </Card>
              </div>
            </Card>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-3">
            {currentStep > 1 && (
              <Button type="button" variant="outline" onClick={prevStep} className="flex-1 bg-transparent">
                Previous
              </Button>
            )}
            {currentStep < 3 ? (
              <Button type="button" onClick={nextStep} className="flex-1">
                Next Step
              </Button>
            ) : (
              <Button type="submit" className="flex-1">
                Submit Claim
              </Button>
            )}
          </div>

          {/* Summary Card */}
          {currentStep > 1 && (
            <Card className="p-4 bg-accent/30">
              <p className="text-xs font-semibold text-muted-foreground mb-2">Claim Summary</p>
              <div className="space-y-1 text-xs">
                {claimType && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Type:</span>
                    <Badge variant="outline" className="text-xs">
                      {claimType}
                    </Badge>
                  </div>
                )}
                {amount && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Amount:</span>
                    <span className="font-medium">{Number(amount).toLocaleString()} MMK</span>
                  </div>
                )}
                {hospital && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Hospital:</span>
                    <span className="font-medium">{hospital}</span>
                  </div>
                )}
              </div>
            </Card>
          )}
        </form>
      </main>
    </div>
  )
}

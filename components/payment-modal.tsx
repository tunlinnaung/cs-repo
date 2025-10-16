"use client"

import { X, Smartphone, CheckCircle2, QrCode } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { useState } from "react"

interface PaymentModalProps {
  isOpen: boolean
  onClose: () => void
}

const myanmarBanks = [
  { id: "kpay", name: "KBZ Pay", icon: "/kbz-pay-logo.jpg" },
  { id: "ayapay", name: "AYA Pay", icon: "/aya-pay-logo.jpg" },
  { id: "wavepay", name: "Wave Pay", icon: "/wave-pay-logo.jpg" },
  { id: "cbpay", name: "CB Pay", icon: "/cb-pay-logo.jpg" },
  { id: "okdollar", name: "OK Dollar", icon: "/ok-dollar-logo.jpg" },
  { id: "mpitesan", name: "MPitesan", icon: "/mpitesan-logo.jpg" },
]

export function PaymentModal({ isOpen, onClose }: PaymentModalProps) {
  const [selectedBank, setSelectedBank] = useState<string | null>(null)
  const [paymentStep, setPaymentStep] = useState<"select" | "qr" | "success">("select")

  if (!isOpen) return null

  const handleProceedToPayment = () => {
    setPaymentStep("qr")
    setTimeout(() => {
      setPaymentStep("success")
    }, 3000)
  }

  const handleClose = () => {
    setPaymentStep("select")
    setSelectedBank(null)
    onClose()
  }

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-50" onClick={handleClose} />
      <div className="fixed inset-0 z-50 bg-background overflow-y-auto">
        {paymentStep === "select" && (
          <>
            <div className="sticky top-0 bg-background border-b z-10">
              <div className="flex items-center justify-between p-4">
                <h2 className="text-lg font-semibold">Select Payment Method</h2>
                <Button variant="ghost" size="icon" onClick={handleClose}>
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </div>

            <div className="p-4 space-y-6">
              <Card className="p-4 bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Amount to Pay</p>
                  <p className="text-3xl font-bold mt-1">247,500 MMK</p>
                  <p className="text-xs text-muted-foreground mt-2">Due: March 15, 2024</p>
                </div>
              </Card>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Smartphone className="h-5 w-5 text-primary" />
                  <h3 className="font-semibold">Mobile Banking</h3>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {myanmarBanks.map((bank) => (
                    <button
                      key={bank.id}
                      onClick={() => setSelectedBank(bank.id)}
                      className={`p-3 rounded-lg border-2 transition-all ${
                        selectedBank === bank.id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <div className="flex flex-col items-center gap-2">
                        <img
                          src={bank.icon || "/placeholder.svg"}
                          alt={bank.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <p className="text-xs font-medium text-center leading-tight">{bank.name}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <Separator />

              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">247,500 MMK</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Processing Fee</span>
                  <span className="font-medium">0 MMK</span>
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <span className="font-semibold">Total</span>
                  <span className="text-xl font-bold">247,500 MMK</span>
                </div>
              </div>

              <Button className="w-full" size="lg" disabled={!selectedBank} onClick={handleProceedToPayment}>
                Proceed to Payment
              </Button>
            </div>
          </>
        )}

        {paymentStep === "qr" && (
          <div className="flex flex-col items-center justify-center min-h-screen p-6">
            <div className="text-center space-y-6 max-w-sm">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                <QrCode className="h-8 w-8 text-primary" />
              </div>

              <div>
                <h2 className="text-2xl font-bold">Scan QR Code</h2>
                <p className="text-sm text-muted-foreground mt-2">
                  Open {myanmarBanks.find((b) => b.id === selectedBank)?.name} app and scan this QR code to complete
                  payment
                </p>
              </div>

              <Card className="p-6 bg-card">
                <div className="aspect-square bg-white rounded-lg p-4 flex items-center justify-center">
                  <img src="/qr-code-payment.png" alt="Payment QR Code" className="w-full h-full" />
                </div>
              </Card>

              <Card className="p-4 bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Amount</p>
                  <p className="text-2xl font-bold mt-1">247,500 MMK</p>
                </div>
              </Card>

              <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span>Waiting for payment confirmation...</span>
              </div>

              <Button variant="outline" onClick={handleClose} className="w-full bg-transparent">
                Cancel Payment
              </Button>
            </div>
          </div>
        )}

        {paymentStep === "success" && (
          <div className="flex flex-col items-center justify-center min-h-screen p-6">
            <div className="text-center space-y-6 max-w-sm">
              <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center mx-auto">
                <CheckCircle2 className="h-12 w-12 text-green-500" />
              </div>

              <div>
                <h2 className="text-2xl font-bold">Payment Successful!</h2>
                <p className="text-sm text-muted-foreground mt-2">
                  Your premium payment has been processed successfully
                </p>
              </div>

              <Card className="p-6 space-y-4 text-left">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Amount Paid</span>
                  <span className="font-semibold">247,500 MMK</span>
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Payment Method</span>
                  <span className="font-medium text-sm">{myanmarBanks.find((b) => b.id === selectedBank)?.name}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Transaction ID</span>
                  <span className="font-mono text-xs">
                    TXN-2024-{Math.random().toString(36).substr(2, 9).toUpperCase()}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Date & Time</span>
                  <span className="text-sm">{new Date().toLocaleString()}</span>
                </div>
              </Card>

              <div className="space-y-2">
                <Button onClick={handleClose} className="w-full">
                  Done
                </Button>
                <Button variant="outline" className="w-full bg-transparent">
                  Download Receipt
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  )
}

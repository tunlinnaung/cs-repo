"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, Smartphone, CheckCircle2, QrCode, Shield, Clock } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const myanmarBanks = [
  { id: "kpay", name: "KBZ Pay", icon: "/kbz-pay-logo.jpg" },
  { id: "ayapay", name: "AYA Pay", icon: "/aya-pay-logo.jpg" },
  { id: "wavepay", name: "Wave Pay", icon: "/wave-pay-logo.jpg" },
  { id: "cbpay", name: "CB Pay", icon: "/cb-pay-logo.jpg" },
  { id: "okdollar", name: "OK Dollar", icon: "/ok-dollar-logo.jpg" },
  { id: "mpitesan", name: "MPitesan", icon: "/mpitesan-logo.jpg" },
]

export default function PaymentPage() {
  const router = useRouter()
  const { t } = useLanguage()
  const [selectedBank, setSelectedBank] = useState<string | null>(null)
  const [paymentStep, setPaymentStep] = useState<"select" | "qr" | "success">("select")

  const handleProceedToPayment = () => {
    setPaymentStep("qr")
    setTimeout(() => {
      setPaymentStep("success")
    }, 3000)
  }

  const handleClose = () => {
    router.back()
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 to-background">
      {paymentStep === "select" && (
        <>
          {/* Header with Daiichi branding */}
          <div className="sticky top-0 bg-primary text-white z-10 shadow-md">
            <div className="flex items-center gap-3 p-4">
              <Button variant="ghost" size="icon" onClick={handleClose} className="text-white hover:bg-white/20">
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <img src="/daiichi-life-logo-white.jpg" alt="Daiichi Life" className="h-8 w-8" />
              <div className="flex-1">
                <h2 className="text-lg font-semibold">{t("selectPaymentMethod")}</h2>
                <p className="text-xs text-white/80">{t("securePayment")}</p>
              </div>
            </div>
          </div>

          <div className="p-4 space-y-6 max-w-md mx-auto">
            {/* Amount Card with Daiichi styling */}
            <Card className="p-6 bg-gradient-to-br from-primary via-primary to-primary/90 text-white border-0 shadow-xl relative overflow-hidden">
              <div className="absolute inset-0 opacity-10">
                <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path d="M0,50 Q25,40 50,50 T100,50 L100,100 L0,100 Z" fill="white" />
                </svg>
              </div>

              <div className="relative z-10 text-center">
                <p className="text-sm text-white/80 mb-2">{t("amountToPay")}</p>
                <p className="text-4xl font-bold mb-1">247,500 MMK</p>
                <div className="flex items-center justify-center gap-2 text-xs text-white/80 mt-3">
                  <Clock className="h-3 w-3" />
                  <span>{t("dueDate")}: March 15, 2024</span>
                </div>
              </div>
            </Card>

            {/* Trust indicators */}
            <div className="flex items-center justify-center gap-6 py-2">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Shield className="h-4 w-4 text-primary" />
                <span>{t("securePayment")}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                <span>{t("instantConfirmation")}</span>
              </div>
            </div>

            {/* Mobile Banking Selection */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Smartphone className="h-5 w-5 text-primary" />
                <h3 className="font-semibold text-lg">{t("mobileBanking")}</h3>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {myanmarBanks.map((bank) => (
                  <button
                    key={bank.id}
                    onClick={() => setSelectedBank(bank.id)}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      selectedBank === bank.id
                        ? "border-primary bg-primary/10 shadow-md scale-105"
                        : "border-border hover:border-primary/50 hover:shadow-sm"
                    }`}
                  >
                    <div className="flex flex-col items-center gap-2">
                      <img
                        src={bank.icon || "/placeholder.svg"}
                        alt={bank.name}
                        className="w-12 h-12 rounded-full object-cover shadow-sm"
                      />
                      <p className="text-xs font-medium text-center leading-tight">{bank.name}</p>
                      {selectedBank === bank.id && <CheckCircle2 className="h-4 w-4 text-primary" />}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <Separator />

            {/* Payment Summary */}
            <Card className="p-4">
              <h4 className="font-semibold mb-3">{t("paymentSummary")}</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{t("premiumAmount")}</span>
                  <span className="font-medium">247,500 MMK</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{t("processingFee")}</span>
                  <span className="font-medium text-green-600">0 MMK</span>
                </div>
                <Separator />
                <div className="flex items-center justify-between pt-1">
                  <span className="font-semibold">{t("totalAmount")}</span>
                  <span className="text-xl font-bold text-primary">247,500 MMK</span>
                </div>
              </div>
            </Card>

            {/* Action Button */}
            <Button
              className="w-full bg-primary hover:bg-primary/90 text-white shadow-lg"
              size="lg"
              disabled={!selectedBank}
              onClick={handleProceedToPayment}
            >
              {t("proceedToPayment")}
            </Button>

            <p className="text-xs text-center text-muted-foreground">
              {t("byProceeding")} <span className="text-primary">{t("termsAndConditions")}</span>
            </p>
          </div>
        </>
      )}

      {paymentStep === "qr" && (
        <div className="flex flex-col items-center justify-center min-h-screen p-6">
          <div className="text-center space-y-6 max-w-sm">
            {/* Daiichi Logo */}
            <img src="/daiichi-life-logo.jpg" alt="Daiichi Life" className="h-16 w-16 mx-auto mb-2" />

            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto animate-pulse">
              <QrCode className="h-10 w-10 text-primary" />
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary">{t("scanQRCode")}</h2>
              <p className="text-sm text-muted-foreground mt-2">
                {t("openApp")} {myanmarBanks.find((b) => b.id === selectedBank)?.name} {t("andScanQR")}
              </p>
            </div>

            <Card className="p-6 bg-white shadow-xl">
              <div className="aspect-square bg-gradient-to-br from-primary/5 to-accent/5 rounded-xl p-6 flex items-center justify-center">
                <img src="/qr-code-payment.png" alt="Payment QR Code" className="w-full h-full" />
              </div>
            </Card>

            <Card className="p-5 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-1">{t("amount")}</p>
                <p className="text-3xl font-bold text-primary">247,500 MMK</p>
              </div>
            </Card>

            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span>{t("waitingForPayment")}</span>
            </div>

            <Button variant="outline" onClick={handleClose} className="w-full bg-transparent">
              {t("cancelPayment")}
            </Button>
          </div>
        </div>
      )}

      {paymentStep === "success" && (
        <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-gradient-to-b from-green-50 to-background">
          <div className="text-center space-y-6 max-w-sm">
            {/* Success Animation */}
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-green-500/20 flex items-center justify-center mx-auto animate-pulse">
                <div className="w-20 h-20 rounded-full bg-green-500/30 flex items-center justify-center">
                  <CheckCircle2 className="h-12 w-12 text-green-600" />
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-green-600">{t("paymentSuccessful")}</h2>
              <p className="text-sm text-muted-foreground mt-2">{t("premiumPaymentProcessed")}</p>
            </div>

            {/* Daiichi Branding */}
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <img src="/daiichi-life-logo.jpg" alt="Daiichi Life" className="h-6 w-6" />
              <span className="font-medium">Daiichi Life Insurance</span>
            </div>

            <Card className="p-6 space-y-4 text-left shadow-lg">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{t("amountPaid")}</span>
                <span className="font-bold text-lg text-green-600">247,500 MMK</span>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{t("paymentMethod")}</span>
                <span className="font-medium text-sm">{myanmarBanks.find((b) => b.id === selectedBank)?.name}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{t("transactionID")}</span>
                <span className="font-mono text-xs">
                  TXN-2024-{Math.random().toString(36).substr(2, 9).toUpperCase()}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{t("dateTime")}</span>
                <span className="text-sm">{new Date().toLocaleString()}</span>
              </div>
            </Card>

            <div className="space-y-3">
              <Button onClick={handleClose} className="w-full bg-primary hover:bg-primary/90 shadow-md" size="lg">
                {t("backToPayments")}
              </Button>
              <Button variant="outline" className="w-full bg-transparent">
                {t("downloadReceipt")}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

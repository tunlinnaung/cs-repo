"use client"
import { DashboardHeader } from "@/components/dashboard-header"
import { PaymentHistory } from "@/components/payment-history"
import { PaymentMethod } from "@/components/payment-method"
import { BottomNav } from "@/components/bottom-nav"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, DollarSign } from "lucide-react"
import { useRouter } from "next/navigation"
import { useLanguage } from "@/lib/language-context"

export default function PaymentsPage() {
  const router = useRouter()
  const { t } = useLanguage()

  return (
    <>
      <div className="min-h-screen bg-background pb-20">
        <DashboardHeader />

        <main className="px-4 py-6 space-y-6 max-w-md mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <img src="/daiichi-life-logo.jpg" alt="Daiichi Life" className="h-10 w-10" />
            <div>
              <h1 className="text-2xl font-bold text-primary">{t("payments")}</h1>
              <p className="text-xs text-muted-foreground">{t("managePaymentsBilling")}</p>
            </div>
          </div>

          <Card className="p-5 bg-gradient-to-br from-primary via-primary to-primary/90 text-white border-0 shadow-lg relative overflow-hidden">
            {/* Wave pattern background */}
            <div className="absolute inset-0 opacity-10">
              <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M0,50 Q25,40 50,50 T100,50 L100,100 L0,100 Z" fill="white" />
              </svg>
            </div>

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <Calendar className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-white/80">{t("nextPaymentDue")}</p>
                    <p className="text-lg font-bold">March 15, 2024</p>
                  </div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 mb-4">
                <p className="text-xs text-white/80 mb-1">{t("amountDue")}</p>
                <p className="text-3xl font-bold">247,500 MMK</p>
              </div>

              <Button
                className="w-full bg-white text-primary hover:bg-white/90 font-semibold shadow-md"
                size="lg"
                onClick={() => router.push("/payments/pay")}
              >
                <DollarSign className="h-5 w-5 mr-2" />
                {t("payNow")}
              </Button>
            </div>
          </Card>

          <PaymentMethod />
          <PaymentHistory />
        </main>

        <BottomNav />
      </div>
    </>
  )
}

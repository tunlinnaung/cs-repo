"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, Shield } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function PolicyOverview() {
  const { t } = useLanguage()

  return (
    <Link href="/policies">
      <Card className="bg-gradient-to-br from-primary via-primary to-secondary text-primary-foreground border-0 hover:shadow-lg transition-all cursor-pointer shadow-md relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 100% 150%, white 24%, transparent 24%), radial-gradient(circle at 0% 150%, white 24%, transparent 24%)`,
            backgroundSize: "3em 3em",
          }}
        />

        <CardHeader className="pb-3 relative z-10">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <Shield className="h-5 w-5" />
              {t("total_coverage")}
            </CardTitle>
            <TrendingUp className="h-4 w-4 opacity-90" />
          </div>
        </CardHeader>
        <CardContent className="space-y-4 relative z-10">
          <div>
            <p className="text-4xl font-bold tracking-tight">850M MMK</p>
            <p className="text-sm opacity-95 mt-1 font-medium">{t("active_policies")}</p>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-primary-foreground/30">
            <div>
              <p className="text-xs opacity-90 font-medium">Monthly Premium</p>
              <p className="text-lg font-bold">247,500 MMK</p>
            </div>
            <div className="text-right">
              <p className="text-xs opacity-90 font-medium">Next Payment</p>
              <p className="text-lg font-bold">Nov 15</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}

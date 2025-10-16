"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, Clock, FileText, CreditCard, ChevronRight } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function RecentActivity() {
  const { t } = useLanguage()

  const activities = [
    {
      icon: CheckCircle2,
      title: t("premium_paid"),
      date: "Oct 15, 2025",
      amount: "247,500 MMK",
      status: "success",
      href: "/payments",
    },
    {
      icon: FileText,
      title: t("document_uploaded"),
      date: "Oct 10, 2025",
      status: "info",
      href: "/documents",
    },
    {
      icon: Clock,
      title: t("policy_renewed"),
      date: "Oct 5, 2025",
      status: "pending",
      href: "/policies",
    },
    {
      icon: CreditCard,
      title: "Payment Method Updated",
      date: "Sep 28, 2025",
      status: "info",
      href: "/profile",
    },
  ]

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg">{t("recent_activity")}</CardTitle>
        <Link href="/policies" className="text-xs text-primary font-medium hover:underline">
          {t("view_all")}
        </Link>
      </CardHeader>
      <CardContent className="space-y-2">
        {activities.map((activity, index) => (
          <Link
            key={index}
            href={activity.href}
            className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors -mx-3"
          >
            <div
              className={`p-2 rounded-lg ${
                activity.status === "success"
                  ? "bg-accent/10 text-accent"
                  : activity.status === "pending"
                    ? "bg-orange-500/10 text-orange-600"
                    : "bg-primary/10 text-primary"
              }`}
            >
              <activity.icon className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium">{activity.title}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{activity.date}</p>
            </div>
            {activity.amount && <p className="text-sm font-semibold">{activity.amount}</p>}
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </Link>
        ))}
      </CardContent>
    </Card>
  )
}

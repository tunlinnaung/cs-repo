"use client"

import Link from "next/link"
import { FileText, DollarSign, Phone, UserCircle } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function QuickActions() {
  const { t } = useLanguage()

  const actions = [
    { icon: FileText, label: t("view_documents"), color: "bg-blue-500/10 text-blue-600", href: "/policies" },
    { icon: DollarSign, label: t("pay_premium"), color: "bg-accent/10 text-accent", href: "/payments" },
    { icon: Phone, label: t("contact_support"), color: "bg-purple-500/10 text-purple-600", href: "/support" },
    { icon: UserCircle, label: t("profile"), color: "bg-orange-500/10 text-orange-600", href: "/profile" },
  ]

  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">{t("quick_actions")}</h2>
      <div className="grid grid-cols-4 gap-3">
        {actions.map((action) => (
          <Link
            key={action.label}
            href={action.href}
            className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-muted/50 transition-colors"
          >
            <div className={`p-3 rounded-xl ${action.color}`}>
              <action.icon className="h-5 w-5" />
            </div>
            <span className="text-xs font-medium text-center leading-tight">{action.label}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}

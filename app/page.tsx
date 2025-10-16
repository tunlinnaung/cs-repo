import { DashboardHeader } from "@/components/dashboard-header"
import { PolicyOverview } from "@/components/policy-overview"
import { QuickActions } from "@/components/quick-actions"
import { RecentActivity } from "@/components/recent-activity"
import { BottomNav } from "@/components/bottom-nav"
import { ProductBanner } from "@/components/product-banner"

export default function HomePage() {
  return (
    <div className="min-h-screen wave-pattern pb-20">
      <DashboardHeader />

      <main className="px-4 py-6 space-y-6 max-w-md mx-auto">
        <PolicyOverview />
        <ProductBanner />
        <QuickActions />
        <RecentActivity />
      </main>

      <BottomNav />
    </div>
  )
}

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { LucideIcon } from "lucide-react"

interface SupportCardProps {
  option: {
    id: number
    icon: LucideIcon
    title: string
    description: string
    action: string
    available: string
  }
}

export function SupportCard({ option }: SupportCardProps) {
  const Icon = option.icon

  return (
    <Card className="p-4">
      <div className="flex gap-4">
        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
          <Icon className="h-6 w-6 text-primary" />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold">{option.title}</h3>
          <p className="text-sm text-muted-foreground mt-1">{option.description}</p>
          <div className="flex items-center justify-between mt-3">
            <div>
              <p className="text-sm font-medium text-primary">{option.action}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{option.available}</p>
            </div>
            <Button size="sm" variant="outline">
              Contact
            </Button>
          </div>
        </div>
      </div>
    </Card>
  )
}

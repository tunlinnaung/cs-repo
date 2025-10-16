import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChevronRight, Bell, Lock, FileText, HelpCircle, LogOut } from "lucide-react"

const settings = [
  { icon: Bell, label: "Notifications", color: "text-blue-600" },
  { icon: Lock, label: "Security & Privacy", color: "text-purple-600" },
  { icon: FileText, label: "Documents", color: "text-accent" },
  { icon: HelpCircle, label: "Help & Support", color: "text-orange-600" },
  { icon: LogOut, label: "Log Out", color: "text-destructive" },
]

export function ProfileSettings() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Settings</CardTitle>
      </CardHeader>
      <CardContent className="space-y-1">
        {settings.map((setting) => (
          <button
            key={setting.label}
            className="flex items-center justify-between w-full p-3 rounded-lg hover:bg-muted/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <setting.icon className={`h-5 w-5 ${setting.color}`} />
              <span className="font-medium">{setting.label}</span>
            </div>
            <ChevronRight className="h-5 w-5 text-muted-foreground" />
          </button>
        ))}
      </CardContent>
    </Card>
  )
}

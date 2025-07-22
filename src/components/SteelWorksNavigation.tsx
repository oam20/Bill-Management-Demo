import { cn } from "@/lib/utils"
import { 
  LayoutDashboard, 
  Settings, 
  FileText, 
  Receipt, 
  CreditCard, 
  Users, 
  Bell, 
  LogOut 
} from "lucide-react"

interface NavigationProps {
  className?: string
  activeTab?: string
  onTabChange?: (tab: string) => void
}

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'masters', label: 'Masters', icon: Settings },
  { id: 'invoices', label: 'Invoices', icon: FileText },
  { id: 'gst', label: 'GST', icon: Receipt },
  { id: 'payments', label: 'Payments', icon: CreditCard },
  { id: 'quotations', label: 'Quotations', icon: FileText },
  { id: 'labourer', label: 'Labourer', icon: Users },
  { id: 'reminders', label: 'Reminders', icon: Bell },
  { id: 'logout', label: 'Logout', icon: LogOut },
]

export function SteelWorksNavigation({ className, activeTab = 'reminders', onTabChange }: NavigationProps) {
  return (
    <nav className={cn("bg-background border-b border-border", className)}>
      <div className="px-6">
        <div className="flex space-x-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onTabChange?.(item.id)}
              className={cn(
                "flex items-center space-x-2 py-4 px-2 text-sm font-medium border-b-2 transition-colors",
                activeTab === item.id
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground hover:border-gray-300"
              )}
            >
              <item.icon className="w-4 h-4" />
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}
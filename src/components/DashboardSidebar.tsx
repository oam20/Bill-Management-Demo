import { cn } from "@/lib/utils"
import { 
  Home, 
  BarChart3, 
  Settings, 
  Users, 
  Activity, 
  Database,
  GitBranch,
  Code,
  Monitor
} from "lucide-react"

interface SidebarProps {
  className?: string
}

const navigation = [
  { name: 'Dashboard', href: '#', icon: Home, current: true },
  { name: 'Analytics', href: '#', icon: BarChart3, current: false },
  { name: 'Projects', href: '#', icon: GitBranch, current: false },
  { name: 'Code Quality', href: '#', icon: Code, current: false },
  { name: 'Performance', href: '#', icon: Activity, current: false },
  { name: 'Database', href: '#', icon: Database, current: false },
  { name: 'Monitoring', href: '#', icon: Monitor, current: false },
  { name: 'Users', href: '#', icon: Users, current: false },
  { name: 'Settings', href: '#', icon: Settings, current: false },
]

export function DashboardSidebar({ className }: SidebarProps) {
  return (
    <div className={cn("flex h-full w-64 flex-col bg-card border-r border-border", className)}>
      <div className="flex h-16 shrink-0 items-center px-6 border-b border-border">
        <div className="flex items-center space-x-2">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-sm font-bold text-primary-foreground">OS</span>
          </div>
          <span className="text-lg font-semibold text-foreground">OSSW Dashboard</span>
        </div>
      </div>
      <nav className="flex-1 space-y-1 px-4 py-4">
        {navigation.map((item) => (
          <a
            key={item.name}
            href={item.href}
            className={cn(
              "flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors",
              item.current
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground hover:bg-accent"
            )}
          >
            <item.icon className="mr-3 h-5 w-5" />
            {item.name}
          </a>
        ))}
      </nav>
    </div>
  )
}
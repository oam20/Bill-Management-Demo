import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Activity, Users, GitBranch, Bug } from "lucide-react"
import { cn } from "@/lib/utils"

interface StatCardProps {
  title: string
  value: string
  change: string
  trend: 'up' | 'down'
  icon: React.ElementType
}

function StatCard({ title, value, change, trend, icon: Icon }: StatCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className={cn(
          "text-xs flex items-center mt-1",
          trend === 'up' ? "text-success" : "text-destructive"
        )}>
          {trend === 'up' ? (
            <TrendingUp className="h-3 w-3 mr-1" />
          ) : (
            <TrendingDown className="h-3 w-3 mr-1" />
          )}
          {change}
        </p>
      </CardContent>
    </Card>
  )
}

export function DashboardStats() {
  const stats = [
    {
      title: "Active Projects",
      value: "24",
      change: "+12% from last month",
      trend: 'up' as const,
      icon: GitBranch
    },
    {
      title: "Code Quality Score",
      value: "94.2%",
      change: "+2.1% from last week",
      trend: 'up' as const,
      icon: Activity
    },
    {
      title: "Active Contributors",
      value: "128",
      change: "+8 new this month",
      trend: 'up' as const,
      icon: Users
    },
    {
      title: "Open Issues",
      value: "42",
      change: "-15% from last week",
      trend: 'up' as const,
      icon: Bug
    }
  ]

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <StatCard key={stat.title} {...stat} />
      ))}
    </div>
  )
}
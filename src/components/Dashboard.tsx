import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ReminderPage } from "@/components/ReminderPage"
import { cn } from "@/lib/utils"

const dashboardOptions = [
  { id: 'companies', label: 'Companies' },
  { id: 'bank-details', label: 'Bank Details' },
  { id: 'expenses', label: 'Expenses' },
]

export function Dashboard() {
  const [activeOption, setActiveOption] = useState<string | null>(null)

  const renderContent = () => {
    if (!activeOption) {
      return <ReminderPage />
    }

    switch (activeOption) {
      case 'companies':
        return (
          <Card>
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold mb-4">Companies</h2>
              <p className="text-muted-foreground">Companies management content will be implemented here.</p>
            </CardContent>
          </Card>
        )
      case 'bank-details':
        return (
          <Card>
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold mb-4">Bank Details</h2>
              <p className="text-muted-foreground">Bank details management content will be implemented here.</p>
            </CardContent>
          </Card>
        )
      case 'expenses':
        return (
          <Card>
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold mb-4">Expenses</h2>
              <p className="text-muted-foreground">Expenses management content will be implemented here.</p>
            </CardContent>
          </Card>
        )
      default:
        return <ReminderPage />
    }
  }

  return (
    <div className="flex gap-6">
      {/* Sidebar Navigation */}
      <div className="w-48 flex-shrink-0">
        <Card>
          <CardContent className="p-4">
            <h3 className="font-medium text-sm text-muted-foreground mb-3 flex items-center">
              <span className="w-4 h-4 bg-blue-500 rounded-full mr-2"></span>
              Dashboard
            </h3>
            <div className="space-y-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setActiveOption(null)}
                className={cn(
                  "w-full justify-start text-sm font-normal",
                  !activeOption ? "bg-muted" : ""
                )}
              >
                Reminder
              </Button>
              {dashboardOptions.map((option) => (
                <Button
                  key={option.id}
                  variant="ghost"
                  size="sm"
                  onClick={() => setActiveOption(option.id)}
                  className={cn(
                    "w-full justify-start text-sm font-normal",
                    activeOption === option.id ? "bg-muted" : ""
                  )}
                >
                  {option.label}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        {renderContent()}
      </div>
    </div>
  )
}
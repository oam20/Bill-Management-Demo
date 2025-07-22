import { useState } from "react"
import { SteelWorksHeader } from "@/components/SteelWorksHeader"
import { SteelWorksNavigation } from "@/components/SteelWorksNavigation"
import { ReminderPage } from "@/components/ReminderPage"
import { SteelWorksFooter } from "@/components/SteelWorksFooter"

const Index = () => {
  const [activeTab, setActiveTab] = useState("reminders")

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <SteelWorksHeader />
      <SteelWorksNavigation activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="flex-1 p-6">
        {activeTab === "reminders" && <ReminderPage />}
        {activeTab === "dashboard" && (
          <div className="text-center text-muted-foreground py-12">
            Dashboard content will be implemented here
          </div>
        )}
        {activeTab !== "reminders" && activeTab !== "dashboard" && (
          <div className="text-center text-muted-foreground py-12">
            {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} page coming soon...
          </div>
        )}
      </main>
      
      <SteelWorksFooter />
    </div>
  );
};

export default Index;

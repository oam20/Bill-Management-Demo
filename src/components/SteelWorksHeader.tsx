import { cn } from "@/lib/utils"

interface HeaderProps {
  className?: string
}

export function SteelWorksHeader({ className }: HeaderProps) {
  return (
    <header className={cn("h-16 bg-primary text-primary-foreground px-6 flex items-center justify-between", className)}>
      <div className="flex items-center space-x-3">
        <div className="flex items-center justify-center w-10 h-10 bg-white/20 rounded-full">
          <span className="text-sm font-bold">OM</span>
        </div>
        <div>
          <h1 className="text-lg font-semibold">OM Sanjay</h1>
          <p className="text-sm opacity-90">Steel Works</p>
        </div>
      </div>
      
      <div className="flex items-center space-x-4">
        <span className="text-sm">Sanjay Badgujar</span>
        <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
          <span className="text-xs font-medium">SB</span>
        </div>
      </div>
    </header>
  )
}
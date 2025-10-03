"use client"

import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"
import type { DayPlan } from "@/types"

interface SidebarProps {
  allPlans: DayPlan[]
  selectedDay: number
  setSelectedDay: (day: number) => void
}

export default function Sidebar({
  allPlans,
  selectedDay,
  setSelectedDay,
}: SidebarProps) {
  return (
    <div className="h-full bg-background text-card-foreground border-r">
      <div className="p-4">
        <h2 className="text-lg font-semibold">60-Day Plan</h2>
        <p className="text-sm text-muted-foreground">Select a day to begin.</p>
      </div>
      <ScrollArea className="h-[calc(100%-88px)]">
        <div className="p-4 space-y-1">
          {allPlans.map((plan) => (
            <button
              key={plan.day}
              onClick={() => setSelectedDay(plan.day)}
              className={cn(
                "w-full text-left p-2 rounded-md transition-colors flex items-center justify-between text-sm font-medium",
                selectedDay === plan.day
                  ? "bg-primary text-primary-foreground"
                  : "bg-transparent hover:bg-accent"
              )}
            >
              <span>Day {plan.day}</span>
              <span className="text-xs text-muted-foreground">{plan.dsa.problems[0].title.substring(0,15)}...</span>
            </button>
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}

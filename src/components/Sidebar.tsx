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
    <div className="h-full bg-card text-card-foreground">
      <div className="p-2">
        <h2 className="text-4xl">60-Day Plan</h2>
        <p className="text-sm text-muted-foreground">Select a day!</p>
      </div>
      <ScrollArea className="h-[calc(100%-76px)]">
        <div className="p-2 space-y-1">
          {allPlans.map((plan) => (
            <button
              key={plan.day}
              onClick={() => setSelectedDay(plan.day)}
              className={cn(
                "w-full text-left p-2 rounded-none transition-colors flex items-center justify-between border-2 border-border font-bold",
                selectedDay === plan.day
                  ? "bg-primary text-primary-foreground shadow-[2px_2px_0px_hsl(var(--border))]"
                  : "bg-card hover:bg-accent/20"
              )}
            >
              <span>Day {plan.day}</span>
            </button>
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}

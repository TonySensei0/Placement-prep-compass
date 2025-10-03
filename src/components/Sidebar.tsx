"use client"

import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"
import type { DayPlan } from "@/types"
import { CheckCircle2 } from "lucide-react"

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
    <div className="h-full bg-card text-card-foreground border-r">
      <div className="p-4">
        <h2 className="text-2xl font-bold font-headline">60-Day Plan</h2>
        <p className="text-sm text-muted-foreground">Select a day to view tasks.</p>
      </div>
      <ScrollArea className="h-[calc(100%-88px)]">
        <div className="p-4 space-y-2">
          {allPlans.map((plan) => (
            <button
              key={plan.day}
              onClick={() => setSelectedDay(plan.day)}
              className={cn(
                "w-full text-left p-3 rounded-lg transition-colors flex items-center justify-between",
                selectedDay === plan.day
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-accent hover:text-accent-foreground"
              )}
            >
              <span className="font-medium">Day {plan.day}</span>
              {/* Placeholder for completion status */}
              {/* <CheckCircle2 className="h-5 w-5 text-green-500" /> */}
            </button>
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}

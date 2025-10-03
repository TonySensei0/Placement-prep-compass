'use client';

import type { DayPlan, UserProgress, Task, AptitudeTask } from '@/types';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import TaskCategoryCard from './TaskCategoryCard';
import { AptitudeIcon, DsaIcon, MernIcon } from './icons';

interface TasksDisplayProps {
  selectedDay: number;
  setSelectedDay: (day: number) => void;
  plan: DayPlan;
  allPlans: DayPlan[];
  progress: UserProgress[string];
  onTaskToggle: (day: number, taskId: string) => void;
  onNotesChange: (day: number, notes: string) => void;
}

export default function TasksDisplay({
  selectedDay,
  setSelectedDay,
  plan,
  allPlans,
  progress,
  onTaskToggle,
  onNotesChange,
}: TasksDisplayProps) {

  const handleDayChange = (day: string) => {
    setSelectedDay(parseInt(day, 10));
  };
  
  return (
    <div className="flex flex-col gap-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <h2 className="font-headline text-3xl font-bold tracking-tight">Day {selectedDay}</h2>
            <Select onValueChange={handleDayChange} value={String(selectedDay)}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Select Day" />
              </SelectTrigger>
              <SelectContent>
                {allPlans.map(p => (
                  <SelectItem key={p.day} value={String(p.day)}>
                    Day {p.day}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
        </div>
      
      <div className="grid gap-6">
        <TaskCategoryCard
          title="Aptitude"
          icon={<AptitudeIcon className="h-6 w-6" />}
          tasks={[plan.aptitude]}
          color="hsl(var(--chart-1))"
          day={selectedDay}
          completedTasks={progress.completedTasks}
          onTaskToggle={onTaskToggle}
          isAptitude={true}
        />
        <TaskCategoryCard
          title="Data Structures & Algorithms"
          icon={<DsaIcon className="h-6 w-6" />}
          tasks={plan.dsa}
          color="hsl(var(--chart-2))"
          day={selectedDay}
          completedTasks={progress.completedTasks}
          onTaskToggle={onTaskToggle}
        />
        <TaskCategoryCard
          title="MERN Stack"
          icon={<MernIcon className="h-6 w-6" />}
          tasks={plan.mern}
          color="hsl(var(--chart-3))"
          day={selectedDay}
          completedTasks={progress.completedTasks}
          onTaskToggle={onTaskToggle}
        />
      </div>
      
      <div>
        <h3 className="font-headline text-2xl font-semibold mb-3">Notes & Revisions</h3>
        <Textarea
          placeholder="Jot down concepts you struggled with or things to revise..."
          value={progress.notes}
          onChange={(e) => onNotesChange(selectedDay, e.target.value)}
          className="min-h-[150px] bg-card"
        />
      </div>
    </div>
  );
}

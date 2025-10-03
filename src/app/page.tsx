'use client';

import { useState } from 'react';
import useLocalStorage from '@/hooks/use-local-storage';
import { placementPlan } from '@/lib/data';
import type { UserProgress } from '@/types';
import { Skeleton } from '@/components/ui/skeleton';
import TasksDisplay from '@/components/TasksDisplay';
import ProgressTracker from '@/components/ProgressTracker';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"

const defaultProgress: UserProgress = {};

export default function Home() {
  const [progress, setProgress] = useLocalStorage<UserProgress>('user-progress', defaultProgress);
  const [selectedDay, setSelectedDay] = useState(1);
  const [isClient, setIsClient] = useState(false);

  useState(() => {
    setIsClient(true);
  }, []);

  const handleTaskToggle = (day: number, taskId: string) => {
    setProgress(prev => {
      const newProgress = { ...prev };
      const dayKey = `day-${day}`;
      const dayProgress = newProgress[dayKey] || { completedTasks: [], notes: '' };
      const taskIndex = dayProgress.completedTasks.indexOf(taskId);

      if (taskIndex > -1) {
        dayProgress.completedTasks.splice(taskIndex, 1);
      } else {
        dayProgress.completedTasks.push(taskId);
      }
      newProgress[dayKey] = dayProgress;
      return newProgress;
    });
  };

  const handleNotesChange = (day: number, notes: string) => {
    setProgress(prev => {
      const newProgress = { ...prev };
      const dayKey = `day-${day}`;
      const dayProgress = newProgress[dayKey] || { completedTasks: [], notes: '' };
      dayProgress.notes = notes;
      newProgress[dayKey] = dayProgress;
      return newProgress;
    });
  };
  
  if (!isClient) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Skeleton className="h-12 w-12 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-[250px]" />
            <Skeleton className="h-4 w-[200px]" />
          </div>
        </div>
      </div>
    );
  }

  const currentPlan = placementPlan.find(p => p.day === selectedDay)!;
  const currentProgress = progress[`day-${selectedDay}`] || { completedTasks: [], notes: '' };

  return (
    <div className="flex h-screen w-full flex-col bg-muted/40">
      <Header />
      <main className="flex-1">
         <ResizablePanelGroup direction="horizontal" className="h-full">
          <ResizablePanel defaultSize={20} minSize={15} maxSize={25}>
            <Sidebar 
              allPlans={placementPlan}
              selectedDay={selectedDay}
              setSelectedDay={setSelectedDay}
            />
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize={55}>
             <TasksDisplay
                plan={currentPlan}
                progress={currentProgress}
                onTaskToggle={handleTaskToggle}
                onNotesChange={handleNotesChange}
              />
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize={25} minSize={20} maxSize={30}>
            <ProgressTracker progress={progress} allPlans={placementPlan} />
          </ResizablePanel>
        </ResizablePanelGroup>
      </main>
    </div>
  );
}

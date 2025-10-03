'use client';

import { useState, useCallback } from 'react';
import useLocalStorage from '@/hooks/use-local-storage';
import { placementPlan } from '@/lib/data';
import type { UserProgress } from '@/types';
import { Skeleton } from '@/components/ui/skeleton';
import TasksDisplay from './TasksDisplay';
import ProgressTracker from './ProgressTracker';

const defaultProgress: UserProgress = {};

export default function Dashboard() {
  const [progress, setProgress] = useLocalStorage<UserProgress>('user-progress', defaultProgress);
  const [selectedDay, setSelectedDay] = useState(1);
  const [isClient, setIsClient] = useState(false);

  useState(() => {
    setIsClient(true);
  }, []);

  const handleTaskToggle = useCallback((day: number, taskId: string) => {
    setProgress(prev => {
      const newProgress = { ...prev };
      const dayProgress = newProgress[day] || { completedTasks: [], notes: '' };
      const taskIndex = dayProgress.completedTasks.indexOf(taskId);

      if (taskIndex > -1) {
        dayProgress.completedTasks.splice(taskIndex, 1);
      } else {
        dayProgress.completedTasks.push(taskId);
      }
      newProgress[day] = dayProgress;
      return newProgress;
    });
  }, [setProgress]);

  const handleNotesChange = useCallback((day: number, notes: string) => {
    setProgress(prev => {
      const newProgress = { ...prev };
      const dayProgress = newProgress[day] || { completedTasks: [], notes: '' };
      dayProgress.notes = notes;
      newProgress[day] = dayProgress;
      return newProgress;
    });
  }, [setProgress]);
  
  if (!isClient) {
    return (
      <div className="grid w-full gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Skeleton className="h-10 w-48" />
          <Skeleton className="mt-4 h-96 w-full" />
        </div>
        <div className="lg:col-span-1">
          <Skeleton className="h-80 w-full" />
        </div>
      </div>
    );
  }

  return (
    <div className="grid w-full items-start gap-8 lg:grid-cols-3">
      <div className="grid auto-rows-max items-start gap-8 lg:col-span-2">
        <TasksDisplay
          selectedDay={selectedDay}
          setSelectedDay={setSelectedDay}
          plan={placementPlan.find(p => p.day === selectedDay)!}
          allPlans={placementPlan}
          progress={progress[selectedDay] || { completedTasks: [], notes: '' }}
          onTaskToggle={handleTaskToggle}
          onNotesChange={handleNotesChange}
        />
      </div>
      <div className="grid auto-rows-max items-start gap-8 lg:col-span-1">
        <ProgressTracker progress={progress} allPlans={placementPlan} />
      </div>
    </div>
  );
}

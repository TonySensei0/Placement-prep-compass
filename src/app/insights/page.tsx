'use client';

import { useState, useEffect } from 'react';
import useLocalStorage from '@/hooks/use-local-storage';
import { placementPlan } from '@/lib/data';
import type { UserProgress } from '@/types';
import { Skeleton } from '@/components/ui/skeleton';
import ProgressTracker from '@/components/ProgressTracker';

const defaultProgress: UserProgress = {};

export default function InsightsPage() {
  const [progress, setProgress] = useLocalStorage<UserProgress>('user-progress', defaultProgress);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return (
      <div className="flex h-[calc(100vh-4rem)] w-full items-center justify-center">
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

  return (
    <div className="p-4 sm:p-6 md:p-8 h-full">
      <h1 className="text-3xl font-bold tracking-tight mb-4">Your Progress Insights</h1>
      <p className="text-muted-foreground mb-8">
        Visualize your journey, track your growth, and get A.I. powered feedback.
      </p>
      <ProgressTracker progress={progress} allPlans={placementPlan} />
    </div>
  );
}

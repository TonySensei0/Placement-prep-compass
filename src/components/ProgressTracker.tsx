'use client';

import { useMemo } from 'react';
import type { UserProgress, DayPlan } from '@/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import AiReportDialog from './AiReportDialog';
import { Progress } from './ui/progress';

interface ProgressTrackerProps {
  progress: UserProgress;
  allPlans: DayPlan[];
}

export default function ProgressTracker({ progress, allPlans }: ProgressTrackerProps) {
  
  const overallProgress = useMemo(() => {
    const totalTasks = allPlans.reduce((acc, day) => {
        return acc + 1 + day.dsa.problems.length + (day.mern ? 1 : 0);
    }, 0);

    const completedTasks = Object.values(progress).reduce((acc, dayProgress) => {
        return acc + dayProgress.completedTasks.length;
    }, 0);
    
    return totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;
  }, [progress, allPlans]);

  const categoryProgress = useMemo(() => {
    let totals = { aptitude: 0, dsa: 0, mern: 0 };
    let completed = { aptitude: 0, dsa: 0, mern: 0 };

    allPlans.forEach(dayPlan => {
      const dayProgress = progress[`day-${dayPlan.day}`];
      
      totals.aptitude += 1;
      totals.dsa += dayPlan.dsa.problems.length;
      if (dayPlan.mern) totals.mern += 1;

      if (dayProgress) {
        if (dayProgress.completedTasks.includes(`apt-${dayPlan.day}`)) {
          completed.aptitude++;
        }
        dayPlan.dsa.problems.forEach(task => {
          if (dayProgress.completedTasks.includes(task.title.toLowerCase().replace(/ /g, '-'))) {
            completed.dsa++;
          }
        });
        if (dayPlan.mern && dayProgress.completedTasks.includes(`mern-${dayPlan.day}`)) {
            completed.mern++;
        }
      }
    });

    return {
      aptitude: totals.aptitude > 0 ? (completed.aptitude / totals.aptitude) * 100 : 0,
      dsa: totals.dsa > 0 ? (completed.dsa / totals.dsa) * 100 : 0,
      mern: totals.mern > 0 ? (completed.mern / totals.mern) * 100 : 0,
    }
  }, [progress, allPlans]);

  return (
    <div className="h-full bg-background p-4 flex flex-col gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Overall Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
             <Progress value={overallProgress} className="h-3" />
             <span className="font-bold text-lg">{Math.round(overallProgress)}%</span>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Category Breakdown</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
                <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-green-400">Aptitude</span>
                    <span className="text-sm font-semibold">{Math.round(categoryProgress.aptitude)}%</span>
                </div>
                <Progress value={categoryProgress.aptitude} className="h-2 [&>*]:bg-green-400" />
            </div>
            <div className="flex flex-col gap-1">
                <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-blue-400">DSA</span>
                    <span className="text-sm font-semibold">{Math.round(categoryProgress.dsa)}%</span>
                </div>
                <Progress value={categoryProgress.dsa} className="h-2 [&>*]:bg-blue-400" />
            </div>
            <div className="flex flex-col gap-1">
                <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-orange-400">MERN</span>
                    <span className="text-sm font-semibold">{Math.round(categoryProgress.mern)}%</span>
                </div>
                <Progress value={categoryProgress.mern} className="h-2 [&>*]:bg-orange-400" />
            </div>
        </CardContent>
      </Card>

      <Card className="flex-1 flex flex-col">
        <CardHeader>
          <CardTitle>AI-Powered Insights</CardTitle>
          <CardDescription>Get a personalized report on your performance.</CardDescription>
        </CardHeader>
        <CardContent className="flex-1 flex items-end">
          <AiReportDialog progress={progress} allPlans={allPlans} />
        </CardContent>
      </Card>
    </div>
  );
}

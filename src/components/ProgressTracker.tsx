'use client';

import { useMemo } from 'react';
import type { UserProgress, DayPlan } from '@/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import AiReportDialog from './AiReportDialog';
import { Progress } from './ui/progress';

interface ProgressTrackerProps {
  progress: UserProgress;
  allPlans: DayPlan[];
}

const chartConfig = {
  aptitude: {
    label: 'Aptitude',
    color: 'hsl(var(--chart-1))',
  },
  dsa: {
    label: 'DSA',
    color: 'hsl(var(--chart-2))',
  },
  mern: {
    label: 'MERN',
    color: 'hsl(var(--chart-3))',
  },
};

export default function ProgressTracker({ progress, allPlans }: ProgressTrackerProps) {
    const overallProgress = useMemo(() => {
    const totalTasks = allPlans.reduce((acc, day) => {
      return acc + 1 + (day.dsa?.problems?.length || 0) + (day.mern ? 1 : 0);
    }, 0);

    const completedTasks = Object.values(progress).reduce((acc, dayProgress) => {
      return acc + dayProgress.completedTasks.length;
    }, 0);

    return totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;
  }, [progress, allPlans]);
  
  const categoryProgress = useMemo(() => {
    const { totals, completed } = allPlans.reduce(
      (acc, dayPlan) => {
        const dayProgress = progress[dayPlan.day];

        // Aptitude
        acc.totals.aptitude += 1;
        if (dayProgress?.completedTasks.includes(`apt-${dayPlan.day}`)) {
          acc.completed.aptitude++;
        }

        // DSA
        if (dayPlan.dsa?.problems) {
          acc.totals.dsa += dayPlan.dsa.problems.length;
          dayPlan.dsa.problems.forEach(task => {
            const taskId = task.title.toLowerCase().replace(/ /g, '-');
            if (dayProgress?.completedTasks.includes(taskId)) {
              acc.completed.dsa++;
            }
          });
        }

        // MERN
        if (dayPlan.mern) {
            acc.totals.mern += 1;
            const taskId = `mern-${dayPlan.day}`;
            if (dayProgress?.completedTasks.includes(taskId)) {
                acc.completed.mern++;
            }
        }


        return acc;
      },
      {
        totals: { aptitude: 0, dsa: 0, mern: 0 },
        completed: { aptitude: 0, dsa: 0, mern: 0 },
      }
    );

    return [
      { name: 'Aptitude', value: totals.aptitude > 0 ? (completed.aptitude / totals.aptitude) * 100 : 0, fill: 'var(--color-aptitude)' },
      { name: 'DSA', value: totals.dsa > 0 ? (completed.dsa / totals.dsa) * 100 : 0, fill: 'var(--color-dsa)' },
      { name: 'MERN', value: totals.mern > 0 ? (completed.mern / totals.mern) * 100 : 0, fill: 'var(--color-mern)' }
    ];
  }, [progress, allPlans]);


  return (
    <div className="h-full bg-background/50 p-4 flex flex-col gap-6">
      <Card className="bg-transparent border-0 shadow-none">
        <CardHeader className="p-0">
          <CardTitle className="text-lg font-semibold">Overall Progress</CardTitle>
        </CardHeader>
        <CardContent className="p-0 pt-4">
          <div className="flex items-center gap-4">
             <Progress value={overallProgress} className="h-2" />
             <span className="font-semibold text-lg text-muted-foreground">{Math.round(overallProgress)}%</span>
          </div>
        </CardContent>
      </Card>
      
      <Card className="bg-transparent border-0 shadow-none">
        <CardHeader className="p-0">
          <CardTitle className="text-lg font-semibold">Category Breakdown</CardTitle>
           <CardDescription className="text-sm">Tasks completed in each category.</CardDescription>
        </CardHeader>
        <CardContent className="p-0 pt-4">
          <ChartContainer config={chartConfig} className="h-[120px] w-full">
              <BarChart accessibilityLayer data={categoryProgress} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
                  <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false}/>
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}%`}/>
                  <Tooltip 
                      content={<ChartTooltipContent 
                          formatter={(value) => `${Math.round(Number(value))}%`} 
                          cursor={false}
                          className="bg-background"
                      />} 
                  />
                  <Bar dataKey="value" radius={4} />
              </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card className="bg-transparent border-0 shadow-none flex-1 flex flex-col">
        <CardHeader className="p-0">
          <CardTitle className="text-lg font-semibold">A.I. Insights</CardTitle>
          <CardDescription>Your personalized performance report.</CardDescription>
        </CardHeader>
        <CardContent className="p-0 pt-4 flex-1 flex items-end">
          <AiReportDialog progress={progress} allPlans={allPlans} />
        </CardContent>
      </Card>
    </div>
  );
}

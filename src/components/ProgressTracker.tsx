'use client';

import { useMemo } from 'react';
import type { UserProgress, DayPlan } from '@/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import AiReportDialog from './AiReportDialog';

interface ProgressTrackerProps {
  progress: UserProgress;
  allPlans: DayPlan[];
}

const chartConfig = {
  value: {
    label: "Completed",
  },
  aptitude: {
    label: "Aptitude",
    color: "hsl(var(--chart-1))",
  },
  dsa: {
    label: "DSA",
    color: "hsl(var(--chart-2))",
  },
  mern: {
    label: "MERN",
    color: "hsl(var(--chart-3))",
  },
}

export default function ProgressTracker({ progress, allPlans }: ProgressTrackerProps) {
  const chartData = useMemo(() => {
    let totals = { aptitude: 0, dsa: 0, mern: 0 };
    let completed = { aptitude: 0, dsa: 0, mern: 0 };

    allPlans.forEach(dayPlan => {
      const dayProgress = progress[dayPlan.day];
      
      totals.aptitude += 1;
      totals.dsa += dayPlan.dsa.length;
      totals.mern += dayPlan.mern.length;

      if (dayProgress) {
        if (dayProgress.completedTasks.includes(dayPlan.aptitude.id)) {
          completed.aptitude++;
        }
        dayPlan.dsa.forEach(task => {
          if (dayProgress.completedTasks.includes(task.id)) {
            completed.dsa++;
          }
        });
        dayPlan.mern.forEach(task => {
          if (dayProgress.completedTasks.includes(task.id)) {
            completed.mern++;
          }
        });
      }
    });

    return [
      { name: 'Aptitude', value: totals.aptitude > 0 ? (completed.aptitude / totals.aptitude) * 100 : 0, fill: "hsl(var(--chart-1))" },
      { name: 'DSA', value: totals.dsa > 0 ? (completed.dsa / totals.dsa) * 100 : 0, fill: "hsl(var(--chart-2))" },
      { name: 'MERN', value: totals.mern > 0 ? (completed.mern / totals.mern) * 100 : 0, fill: "hsl(var(--chart-3))" },
    ];
  }, [progress, allPlans]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Your Progress</CardTitle>
        <CardDescription>A visual overview of your 60-day journey.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-6">
        <div className="h-[200px] w-full">
          <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}%`} />
                <ChartTooltip
                  cursor={{ fill: 'hsl(var(--muted))' }}
                  content={<ChartTooltipContent
                      formatter={(value) => `${Math.round(Number(value))}%`}
                      hideLabel
                  />}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>
        <AiReportDialog progress={progress} allPlans={allPlans} />
      </CardContent>
    </Card>
  );
}

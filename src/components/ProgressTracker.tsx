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
        return acc + 1 + day.dsa.problems.length + (day.mern ? day.mern.length : 0);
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
      const dayProgress = progress[dayPlan.day];
      
      totals.aptitude += 1; // Assuming 1 aptitude task per day
      totals.dsa += dayPlan.dsa.problems.length;
      if (dayPlan.mern) totals.mern += dayPlan.mern.length;

      if (dayProgress) {
        if (dayProgress.completedTasks.includes(`apt-${dayPlan.day}`)) {
          completed.aptitude++;
        }
        dayPlan.dsa.problems.forEach(task => {
          if (dayProgress.completedTasks.includes(task.title.toLowerCase().replace(/ /g, '-'))) {
            completed.dsa++;
          }
        });
        if (dayPlan.mern) {
            dayPlan.mern.forEach(task => {
                if(dayProgress.completedTasks.includes(task.id)){
                    completed.mern++;
                }
            })
        }
      }
    });

    return [
        { name: 'Aptitude', value: totals.aptitude > 0 ? (completed.aptitude / totals.aptitude) * 100 : 0, fill: 'var(--color-aptitude)' },
        { name: 'DSA', value: totals.dsa > 0 ? (completed.dsa / totals.dsa) * 100 : 0, fill: 'var(--color-dsa)' },
        { name: 'MERN', value: totals.mern > 0 ? (completed.mern / totals.mern) * 100 : 0, fill: 'var(--color-mern)' }
    ]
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
           <CardDescription>Percentage of tasks completed in each category.</CardDescription>
        </CardHeader>
        <CardContent>
            <ChartContainer config={chartConfig} className="min-h-[150px] w-full">
                <BarChart accessibilityLayer data={categoryProgress} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                    <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false}/>
                    <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}%`}/>
                    <Tooltip 
                        content={<ChartTooltipContent 
                            formatter={(value) => `${Math.round(Number(value))}%`} 
                            cursor={false}
                        />} 
                    />
                    <Bar dataKey="value" radius={[4, 4, 0, 0]} />
                </BarChart>
            </ChartContainer>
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

'use server';

import { generateProgressReport } from '@/ai/flows/generate-progress-report';
import type { DayPlan, UserProgress } from '@/types';

function formatTaskCompletionData(progress: UserProgress, plan: DayPlan[]): string {
  let completedAptitude = 0;
  let totalAptitude = 0;
  let completedDsa = 0;
  let totalDsa = 0;
  let completedMern = 0;
  let totalMern = 0;

  plan.forEach(dayPlan => {
    const dayProgress = progress[dayPlan.day];
    
    // Aptitude
    totalAptitude++;
    if (dayProgress?.completedTasks.includes(`apt-${dayPlan.day}`)) {
      completedAptitude++;
    }

    // DSA
    totalDsa += dayPlan.dsa.problems.length;
    dayPlan.dsa.problems.forEach(task => {
      const taskId = task.title.toLowerCase().replace(/ /g, '-');
      if (dayProgress?.completedTasks.includes(taskId)) {
        completedDsa++;
      }
    });

    // MERN
    if (dayPlan.mern) {
      totalMern += dayPlan.mern.length;
      dayPlan.mern.forEach(task => {
        if (dayProgress?.completedTasks.includes(task.id)) {
          completedMern++;
        }
      });
    }
  });
  
  return `
    Task Completion Summary:
    - Aptitude: ${completedAptitude} out of ${totalAptitude} topics completed.
    - DSA: ${completedDsa} out of ${totalDsa} problems solved.
    - MERN: ${completedMern} out of ${totalMern} modules finished.
  `;
}

function formatNotes(progress: UserProgress): string {
  return Object.entries(progress)
    .filter(([, dayProgress]) => dayProgress.notes.trim() !== '')
    .map(([day, dayProgress]) => `Day ${day}: ${dayProgress.notes}`)
    .join('\n');
}

export async function getAiReport(progress: UserProgress, plan: DayPlan[]) {
  const taskCompletionData = formatTaskCompletionData(progress, plan);
  const notes = formatNotes(progress);

  const totalTasks = plan.reduce((acc, day) => acc + 1 + day.dsa.problems.length + (day.mern ? day.mern.length : 0), 0);
  const completedTasks = Object.values(progress).reduce((acc, day) => acc + day.completedTasks.length, 0);

  if (completedTasks === 0 && !notes.trim()) {
    return { 
      report: 'No data to report on yet. Start completing tasks and writing notes to track your progress!', 
      progress: 'No data available.' 
    };
  }

  try {
    const result = await generateProgressReport({ taskCompletionData, notes });
    return result;
  } catch (error) {
    console.error('AI report generation failed:', error);
    return { 
      report: 'There was an error generating your AI progress report. Please try again later.', 
      progress: 'Error generating report.' 
    };
  }
}

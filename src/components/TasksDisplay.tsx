'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import type { DayPlan, UserProgressDay } from '@/types';
import { BrainCircuit, Code2, ExternalLink, ServerCog } from 'lucide-react';

interface TasksDisplayProps {
  plan: DayPlan;
  progress: UserProgressDay;
  onTaskToggle: (day: number, taskId: string) => void;
  onNotesChange: (day: number, notes: string) => void;
}

export default function TasksDisplay({
  plan,
  progress,
  onTaskToggle,
  onNotesChange,
}: TasksDisplayProps) {
  const { day, aptitude, dsa, mern } = plan;

  return (
    <div className="h-full flex flex-col p-6 bg-background overflow-y-auto">
      <div className="mb-6">
        <h1 className="text-4xl font-bold font-headline">Day {day}</h1>
        <p className="text-muted-foreground">
          Focus on today's tasks to build a strong foundation.
        </p>
      </div>

      <Accordion type="multiple" defaultValue={['aptitude', 'dsa', 'mern']} className="w-full space-y-4">
        {/* Aptitude Section */}
        <AccordionItem value="aptitude" className="border-l-4 border-green-500 bg-muted/20 rounded-lg px-4">
          <AccordionTrigger className="text-xl font-semibold hover:no-underline">
            <div className="flex items-center gap-3">
              <BrainCircuit className="h-6 w-6 text-green-500" />
              Aptitude: {aptitude.topic}
            </div>
          </AccordionTrigger>
          <AccordionContent className="pt-2">
            <p className="text-muted-foreground mb-4">{aptitude.description}</p>
            <div className="flex items-center gap-4 mb-4">
              <Checkbox
                id={`apt-${day}`}
                checked={progress.completedTasks.includes(`apt-${day}`)}
                onCheckedChange={() => onTaskToggle(day, `apt-${day}`)}
                className="h-5 w-5"
              />
              <label htmlFor={`apt-${day}`} className="font-medium">
                Mark as completed
              </label>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">Resources:</h4>
              {aptitude.resources.map((res, index) => (
                <Button asChild variant="link" key={index} className="p-0 h-auto justify-start">
                  <a href={res.link} target="_blank" rel="noopener noreferrer">
                    {res.title} <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* DSA Section */}
        <AccordionItem value="dsa" className="border-l-4 border-blue-500 bg-muted/20 rounded-lg px-4">
          <AccordionTrigger className="text-xl font-semibold hover:no-underline">
            <div className="flex items-center gap-3">
              <Code2 className="h-6 w-6 text-blue-500" />
              Data Structures & Algorithms
            </div>
          </AccordionTrigger>
          <AccordionContent className="pt-2 space-y-4">
            {dsa.problems.map((problem) => {
              const problemId = problem.title.toLowerCase().replace(/ /g, '-');
              return (
                <div key={problemId} className="p-3 bg-background rounded-md">
                   <div className="flex items-center gap-4 mb-2">
                      <Checkbox
                        id={problemId}
                        checked={progress.completedTasks.includes(problemId)}
                        onCheckedChange={() => onTaskToggle(day, problemId)}
                        className="h-5 w-5"
                      />
                      <label htmlFor={problemId} className="font-medium text-base flex-1">
                        {problem.title}
                      </label>
                    </div>
                    <div className="flex gap-2 pl-9">
                         <Button asChild variant="outline" size="sm">
                            <a href={problem.leetcode} target="_blank" rel="noopener noreferrer">
                                LeetCode <ExternalLink className="ml-2 h-3 w-3" />
                            </a>
                        </Button>
                        <Button asChild variant="outline" size="sm">
                            <a href={problem.solution} target="_blank" rel="noopener noreferrer">
                                Solution <ExternalLink className="ml-2 h-3 w-3" />
                            </a>
                        </Button>
                    </div>
                </div>
              );
            })}
          </AccordionContent>
        </AccordionItem>

        {/* MERN Section */}
        {mern && (
        <AccordionItem value="mern" className="border-l-4 border-orange-500 bg-muted/20 rounded-lg px-4">
          <AccordionTrigger className="text-xl font-semibold hover:no-underline">
            <div className="flex items-center gap-3">
              <ServerCog className="h-6 w-6 text-orange-500" />
              MERN Stack: {mern.task}
            </div>
          </AccordionTrigger>
          <AccordionContent className="pt-2">
            <div className="flex items-center gap-4 mb-4">
                <Checkbox
                    id={`mern-${day}`}
                    checked={progress.completedTasks.includes(`mern-${day}`)}
                    onCheckedChange={() => onTaskToggle(day, `mern-${day}`)}
                    className="h-5 w-5"
                />
                <label htmlFor={`mern-${day}`} className="font-medium">
                    Mark as completed
                </label>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">Resources:</h4>
              {mern.resources.map((res, index) => (
                 <Button asChild variant="link" key={index} className="p-0 h-auto justify-start">
                    <a href={res.link} target="_blank" rel="noopener noreferrer">
                        {res.title} <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                </Button>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
        )}
      </Accordion>

      <div className="mt-8">
        <h3 className="text-2xl font-semibold font-headline mb-3">Notes & Revisions</h3>
        <Textarea
          placeholder="Jot down concepts you struggled with or things to revise for today..."
          value={progress.notes}
          onChange={(e) => onNotesChange(day, e.target.value)}
          className="min-h-[150px] bg-muted/20 text-base"
        />
      </div>
    </div>
  );
}

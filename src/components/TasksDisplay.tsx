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
import { motion, AnimatePresence } from 'framer-motion';

interface TasksDisplayProps {
  plan: DayPlan;
  progress: UserProgressDay;
  onTaskToggle: (day: number, taskId: string) => void;
  onNotesChange: (day: number, notes: string) => void;
}

const TaskCheckbox = ({ id, day, isChecked, onToggle, label }: { id: string, day: number, isChecked: boolean, onToggle: (day: number, taskId: string) => void, label: string }) => (
  <div className="flex items-center gap-3">
    <Checkbox
      id={id}
      checked={isChecked}
      onCheckedChange={() => onToggle(day, id)}
      className="task-item-checkbox h-5 w-5 rounded-sm border-2"
    />
    <label htmlFor={id} className="task-item-label font-medium text-sm flex-1 cursor-pointer">
      {label}
    </label>
  </div>
);


export default function TasksDisplay({
  plan,
  progress,
  onTaskToggle,
  onNotesChange,
}: TasksDisplayProps) {
  const { day, aptitude, dsa, mern } = plan;

  const sectionVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.05,
        duration: 0.3,
        ease: "easeOut"
      }
    })
  };

  return (
    <div className="h-full flex flex-col p-6 bg-background overflow-y-auto">
      <AnimatePresence mode="wait">
        <motion.div 
          key={day}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.3 }}
          className='flex-shrink-0'
        >
          <div className="mb-8">
            <h1 className="text-4xl font-bold tracking-tight">Day {day}</h1>
            <p className="text-muted-foreground">
              Stay focused, stay consistent.
            </p>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className='flex-grow overflow-y-auto pr-2 -mr-2'>
        <Accordion type="multiple" defaultValue={['aptitude', 'dsa', 'mern']} className="w-full space-y-4">
          {/* Aptitude Section */}
          <motion.div custom={0} initial="hidden" animate="visible" variants={sectionVariants}>
            <AccordionItem value="aptitude" className="border rounded-lg bg-card/50">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline px-4 py-3">
                <div className="flex items-center gap-3">
                  <BrainCircuit className="h-6 w-6 text-muted-foreground" />
                  Aptitude: {aptitude.topic}
                </div>
              </AccordionTrigger>
              <AccordionContent className="p-4 border-t">
                <p className="text-muted-foreground mb-4 text-sm">{aptitude.description}</p>
                <TaskCheckbox
                  id={`apt-${day}`}
                  day={day}
                  isChecked={progress.completedTasks.includes(`apt-${day}`)}
                  onToggle={onTaskToggle}
                  label="Mark as completed"
                />
                <div className="space-y-1 mt-4 pl-8">
                  <h4 className="font-semibold text-xs text-muted-foreground uppercase tracking-wider">Resources:</h4>
                  {aptitude.resources.map((res, index) => (
                    <Button asChild variant="link" key={index} className="p-0 h-auto justify-start text-muted-foreground hover:text-primary font-medium text-sm">
                      <a href={res.link} target="_blank" rel="noopener noreferrer">
                        {res.title} <ExternalLink className="ml-1.5 h-3.5 w-3.5" />
                      </a>
                    </Button>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          </motion.div>

          {/* DSA Section */}
          <motion.div custom={1} initial="hidden" animate="visible" variants={sectionVariants}>
          <AccordionItem value="dsa" className="border rounded-lg bg-card/50">
            <AccordionTrigger className="text-lg font-semibold hover:no-underline px-4 py-3">
              <div className="flex items-center gap-3">
                <Code2 className="h-6 w-6 text-muted-foreground" />
                Data Structures & Algos
              </div>
            </AccordionTrigger>
            <AccordionContent className="p-4 pt-2 space-y-3 border-t">
              {dsa.problems.map((problem) => {
                const problemId = problem.title.toLowerCase().replace(/ /g, '-');
                return (
                  <div key={problemId} className="p-3 bg-background rounded-md border">
                    <TaskCheckbox
                        id={problemId}
                        day={day}
                        isChecked={progress.completedTasks.includes(problemId)}
                        onToggle={onTaskToggle}
                        label={problem.title}
                      />
                      <div className="flex gap-2 mt-3 pl-8">
                          <Button asChild variant="secondary" size="sm">
                              <a href={problem.leetcode} target="_blank" rel="noopener noreferrer">
                                  LeetCode <ExternalLink className="ml-1.5 h-3.5 w-3.5" />
                              </a>
                          </Button>
                          <Button asChild variant="ghost" size="sm">
                              <a href={problem.solution} target="_blank" rel="noopener noreferrer">
                                  Solution <ExternalLink className="ml-1.5 h-3.5 w-3.5" />
                              </a>
                          </Button>
                      </div>
                  </div>
                );
              })}
            </AccordionContent>
          </AccordionItem>
          </motion.div>

          {/* MERN Section */}
          {mern && (
          <motion.div custom={2} initial="hidden" animate="visible" variants={sectionVariants}>
          <AccordionItem value="mern" className="border rounded-lg bg-card/50">
            <AccordionTrigger className="text-lg font-semibold hover:no-underline px-4 py-3">
              <div className="flex items-center gap-3">
                <ServerCog className="h-6 w-6 text-muted-foreground" />
                MERN Stack
              </div>
            </AccordionTrigger>
            <AccordionContent className="p-4 pt-2 space-y-3 border-t">
              <div className="p-3 bg-background rounded-md border">
                    <TaskCheckbox
                        id={`mern-${day}`}
                        day={day}
                        isChecked={progress.completedTasks.includes(`mern-${day}`)}
                        onToggle={onTaskToggle}
                        label={mern.task}
                      />
                    <div className="space-y-1 mt-4 pl-8">
                      <h4 className="font-semibold text-xs text-muted-foreground uppercase tracking-wider">Resources:</h4>
                      {mern.resources.map((res, index) => (
                        <Button asChild variant="link" key={index} className="p-0 h-auto justify-start text-muted-foreground hover:text-primary font-medium text-sm">
                            <a href={res.link} target="_blank" rel="noopener noreferrer">
                                {res.title} <ExternalLink className="ml-1.5 h-3.5 w-3.5" />
                            </a>
                        </Button>
                      ))}
                    </div>
                  </div>
            </AccordionContent>
          </AccordionItem>
          </motion.div>
          )}
        </Accordion>

        <motion.div custom={3} initial="hidden" animate="visible" variants={sectionVariants} className="mt-6 flex-shrink-0">
          <h3 className="text-lg font-semibold mb-2">Notes & Revisions</h3>
          <Textarea
            placeholder="Jot down concepts you struggled with or things to revise..."
            value={progress.notes}
            onChange={(e) => onNotesChange(day, e.target.value)}
            className="min-h-[150px] bg-card/50 text-sm rounded-lg"
          />
        </motion.div>
      </div>
    </div>
  );
}

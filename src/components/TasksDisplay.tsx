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
      className="task-item-checkbox h-6 w-6 rounded-none border-2 border-border data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
    />
    <label htmlFor={id} className="task-item-label font-bold text-base flex-1 cursor-pointer">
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
        delay: i * 0.1,
        duration: 0.5,
        ease: "easeOut"
      }
    })
  };

  return (
    <div className="h-full flex flex-col p-2 bg-background overflow-y-auto">
      <AnimatePresence mode="wait">
        <motion.div 
          key={day}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.3 }}
        >
          <div className="mb-4 p-2">
            <h1 className="text-5xl">Day {day}</h1>
            <p className="text-muted-foreground font-bold">
              Let's do this! One step at a time.
            </p>
          </div>
        </motion.div>
      </AnimatePresence>

      <Accordion type="multiple" defaultValue={['aptitude', 'dsa', 'mern']} className="w-full space-y-2">
        {/* Aptitude Section */}
        <motion.div custom={0} initial="hidden" animate="visible" variants={sectionVariants}>
          <AccordionItem value="aptitude" className="comic-panel p-2">
            <AccordionTrigger className="text-2xl font-bold hover:no-underline">
              <div className="flex items-center gap-3">
                <BrainCircuit className="h-8 w-8 text-green-500" />
                Aptitude: {aptitude.topic}
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-2">
              <p className="text-muted-foreground mb-4 font-bold">{aptitude.description}</p>
              <TaskCheckbox
                id={`apt-${day}`}
                day={day}
                isChecked={progress.completedTasks.includes(`apt-${day}`)}
                onToggle={onTaskToggle}
                label="Mark as completed"
              />
              <div className="space-y-1 mt-2 pl-9">
                <h4 className="font-bold text-sm">Resources:</h4>
                {aptitude.resources.map((res, index) => (
                  <Button asChild variant="link" key={index} className="p-0 h-auto justify-start text-muted-foreground hover:text-primary font-bold">
                    <a href={res.link} target="_blank" rel="noopener noreferrer">
                      {res.title} <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        </motion.div>

        {/* DSA Section */}
        <motion.div custom={1} initial="hidden" animate="visible" variants={sectionVariants}>
        <AccordionItem value="dsa" className="comic-panel p-2">
          <AccordionTrigger className="text-2xl font-bold hover:no-underline">
            <div className="flex items-center gap-3">
              <Code2 className="h-8 w-8 text-blue-500" />
              Data Structures & Algos
            </div>
          </AccordionTrigger>
          <AccordionContent className="pt-2 space-y-2">
            {dsa.problems.map((problem) => {
              const problemId = problem.title.toLowerCase().replace(/ /g, '-');
              return (
                <div key={problemId} className="p-2 bg-background/50 border-2 border-dashed border-border/50">
                   <TaskCheckbox
                      id={problemId}
                      day={day}
                      isChecked={progress.completedTasks.includes(problemId)}
                      onToggle={onTaskToggle}
                      label={problem.title}
                    />
                    <div className="flex gap-2 mt-2 pl-9">
                         <Button asChild variant="outline" size="sm" className="rounded-none border-2 font-bold">
                            <a href={problem.leetcode} target="_blank" rel="noopener noreferrer">
                                LeetCode <ExternalLink className="ml-2 h-3 w-3" />
                            </a>
                        </Button>
                        <Button asChild variant="outline" size="sm" className="rounded-none border-2 font-bold">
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
        </motion.div>

        {/* MERN Section */}
        {mern && (
        <motion.div custom={2} initial="hidden" animate="visible" variants={sectionVariants}>
        <AccordionItem value="mern" className="comic-panel p-2">
          <AccordionTrigger className="text-2xl font-bold hover:no-underline">
            <div className="flex items-center gap-3">
              <ServerCog className="h-8 w-8 text-orange-500" />
              MERN Stack
            </div>
          </AccordionTrigger>
          <AccordionContent className="pt-2 space-y-2">
             <div className="p-2 bg-background/50 border-2 border-dashed border-border/50">
                  <TaskCheckbox
                      id={`mern-${day}`}
                      day={day}
                      isChecked={progress.completedTasks.includes(`mern-${day}`)}
                      onToggle={onTaskToggle}
                      label={mern.task}
                    />
                  <div className="space-y-1 mt-2 pl-9">
                    <h4 className="font-bold text-sm">Resources:</h4>
                    {mern.resources.map((res, index) => (
                      <Button asChild variant="link" key={index} className="p-0 h-auto justify-start text-muted-foreground hover:text-primary font-bold">
                          <a href={res.link} target="_blank" rel="noopener noreferrer">
                              {res.title} <ExternalLink className="ml-2 h-4 w-4" />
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

      <motion.div custom={3} initial="hidden" animate="visible" variants={sectionVariants} className="mt-4">
        <h3 className="text-3xl p-2">Notes & Revisions</h3>
        <Textarea
          placeholder="Jot down concepts you struggled with or things to revise for today..."
          value={progress.notes}
          onChange={(e) => onNotesChange(day, e.target.value)}
          className="min-h-[150px] bg-card text-base border-2 border-border rounded-none shadow-[4px_4px_0px_hsl(var(--border))] focus:ring-0 focus:shadow-[6px_6px_0px_hsl(var(--primary))] focus:border-primary transition-all duration-200"
        />
      </motion.div>
    </div>
  );
}

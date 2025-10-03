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
  <div className="flex items-center gap-4">
    <Checkbox
      id={id}
      checked={isChecked}
      onCheckedChange={() => onToggle(day, id)}
      className="task-item-checkbox h-5 w-5 rounded-full transition-all duration-300 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
    />
    <label htmlFor={id} className="task-item-label font-medium flex-1 cursor-pointer">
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
    <div className="h-full flex flex-col p-6 bg-background overflow-y-auto">
      <AnimatePresence mode="wait">
        <motion.div 
          key={day}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.3 }}
        >
          <div className="mb-6">
            <h1 className="text-4xl font-bold font-headline">Day {day}</h1>
            <p className="text-muted-foreground">
              Focus on today's tasks to build a strong foundation.
            </p>
          </div>
        </motion.div>
      </AnimatePresence>

      <Accordion type="multiple" defaultValue={['aptitude', 'dsa', 'mern']} className="w-full space-y-4">
        {/* Aptitude Section */}
        <motion.div custom={0} initial="hidden" animate="visible" variants={sectionVariants}>
          <AccordionItem value="aptitude" className="border-l-4 border-green-500 bg-muted/20 rounded-lg px-4 shadow-sm hover:shadow-md transition-shadow">
            <AccordionTrigger className="text-xl font-semibold hover:no-underline">
              <div className="flex items-center gap-3">
                <BrainCircuit className="h-6 w-6 text-green-500" />
                Aptitude: {aptitude.topic}
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-2">
              <p className="text-muted-foreground mb-4">{aptitude.description}</p>
              <TaskCheckbox
                id={`apt-${day}`}
                day={day}
                isChecked={progress.completedTasks.includes(`apt-${day}`)}
                onToggle={onTaskToggle}
                label="Mark as completed"
              />
              <div className="space-y-2 mt-4 pl-9">
                <h4 className="font-semibold text-sm">Resources:</h4>
                {aptitude.resources.map((res, index) => (
                  <Button asChild variant="link" key={index} className="p-0 h-auto justify-start text-muted-foreground hover:text-primary">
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
        <AccordionItem value="dsa" className="border-l-4 border-blue-500 bg-muted/20 rounded-lg px-4 shadow-sm hover:shadow-md transition-shadow">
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
                <div key={problemId} className="p-3 bg-background rounded-md transition-colors hover:bg-muted/30">
                   <TaskCheckbox
                      id={problemId}
                      day={day}
                      isChecked={progress.completedTasks.includes(problemId)}
                      onToggle={onTaskToggle}
                      label={problem.title}
                    />
                    <div className="flex gap-2 mt-2 pl-9">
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
        </motion.div>

        {/* MERN Section */}
        {mern && mern.length > 0 && (
        <motion.div custom={2} initial="hidden" animate="visible" variants={sectionVariants}>
        <AccordionItem value="mern" className="border-l-4 border-orange-500 bg-muted/20 rounded-lg px-4 shadow-sm hover:shadow-md transition-shadow">
          <AccordionTrigger className="text-xl font-semibold hover:no-underline">
            <div className="flex items-center gap-3">
              <ServerCog className="h-6 w-6 text-orange-500" />
              MERN Stack
            </div>
          </AccordionTrigger>
          <AccordionContent className="pt-2 space-y-4">
             {mern.map((task) => (
                <div key={task.id} className="p-3 bg-background rounded-md transition-colors hover:bg-muted/30">
                  <TaskCheckbox
                      id={task.id}
                      day={day}
                      isChecked={progress.completedTasks.includes(task.id)}
                      onToggle={onTaskToggle}
                      label={task.task}
                    />
                  <div className="space-y-2 mt-2 pl-9">
                    <h4 className="font-semibold text-sm">Resources:</h4>
                    {task.resources.map((res, index) => (
                      <Button asChild variant="link" key={index} className="p-0 h-auto justify-start text-muted-foreground hover:text-primary">
                          <a href={res.link} target="_blank" rel="noopener noreferrer">
                              {res.title} <ExternalLink className="ml-2 h-4 w-4" />
                          </a>
                      </Button>
                    ))}
                  </div>
                </div>
             ))}
          </AccordionContent>
        </AccordionItem>
        </motion.div>
        )}
      </Accordion>

      <motion.div custom={3} initial="hidden" animate="visible" variants={sectionVariants} className="mt-8">
        <h3 className="text-2xl font-semibold font-headline mb-3">Notes & Revisions</h3>
        <Textarea
          placeholder="Jot down concepts you struggled with or things to revise for today..."
          value={progress.notes}
          onChange={(e) => onNotesChange(day, e.target.value)}
          className="min-h-[150px] bg-muted/20 text-base border-2 border-transparent focus:border-primary transition-colors"
        />
      </motion.div>
    </div>
  );
}

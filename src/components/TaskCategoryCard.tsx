'use client';

import type { ReactNode } from 'react';
import type { Task, AptitudeTask } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Link } from 'lucide-react';

interface TaskCategoryCardProps {
  title: string;
  icon: ReactNode;
  tasks: (Task | AptitudeTask)[];
  color: string;
  day: number;
  completedTasks: string[];
  onTaskToggle: (day: number, taskId: string) => void;
  isAptitude?: boolean;
}

export default function TaskCategoryCard({
  title,
  icon,
  tasks,
  color,
  day,
  completedTasks,
  onTaskToggle,
  isAptitude = false,
}: TaskCategoryCardProps) {

  return (
    <Card className="overflow-hidden" style={{ borderTop: `4px solid ${color}` }}>
      <CardHeader className="flex flex-row items-center gap-4">
        {icon}
        <CardTitle className="font-headline text-2xl">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          {tasks.map(task => {
            const isCompleted = completedTasks.includes(task.id);
            const taskText = isAptitude ? (task as AptitudeTask).topic : (task as Task).text;
            
            return (
              <div key={task.id} className="flex items-center gap-4 p-2 rounded-md transition-colors hover:bg-muted/50">
                <Checkbox
                  id={task.id}
                  checked={isCompleted}
                  onCheckedChange={() => onTaskToggle(day, task.id)}
                  className="task-item-checkbox h-5 w-5"
                />
                <label
                  htmlFor={task.id}
                  className="task-item-label flex-1 cursor-pointer text-sm font-medium leading-none"
                >
                  {taskText}
                </label>
                <Button variant="ghost" size="icon" asChild>
                  <a href={task.link} target="_blank" rel="noopener noreferrer" aria-label={`Open link for ${taskText}`}>
                    <Link className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

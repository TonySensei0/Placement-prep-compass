export interface Task {
  id: string;
  text: string;
  link: string;
}

export interface AptitudeTask {
  id: string;
  topic: string;
  link: string;
}

export interface DayPlan {
  day: number;
  aptitude: AptitudeTask;
  dsa: Task[];
  mern: Task[];
  timeSlot: string;
}

export interface UserProgress {
  [day: string]: {
    completedTasks: string[];
    notes: string;
  };
}

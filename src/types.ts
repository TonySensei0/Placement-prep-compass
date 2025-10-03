interface Resource {
  title: string;
  link: string;
}

interface DSAProblem {
  title: string;
  leetcode: string;
  solution: string;
}

interface MernTask {
    id: string;
    task: string;
    resources: Resource[];
}

export interface DayPlan {
  day: number;
  aptitude: {
    topic: string;
    description: string;
    resources: Resource[];
  };
  dsa: {
    problems: DSAProblem[];
  };
  mern: MernTask | null;
}

export interface UserProgressDay {
  completedTasks: string[];
  notes: string;
}

export interface UserProgress {
  [dayKey: string]: UserProgressDay;
}

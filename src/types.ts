interface Resource {
  title: string;
  link: string;
}

interface DSAProblem {
  title: string;
  leetcode: string;
  solution: string;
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
  mern: {
    task: string;
    resources: Resource[];
  } | null;
}

export interface UserProgressDay {
  completedTasks: string[];
  notes: string;
}

export interface UserProgress {
  [dayKey: string]: UserProgressDay;
}

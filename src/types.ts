export interface Task {
  id: string;
  title: string;
  category: "academic" | "professional" | "entrepreneurial" | "personal";
  dueDate: string; // e.g. "Tomorrow, 9:00 AM"
  timeLeftHrs: number;
  estimatedEffortHrs: number;
  importanceRating: number; // 1-10
  userDelayIndex: number; // 1-10 (historical user delays)
  calendarDensity: number; // 0-100 (% of calendar busy in next 24h)
  dependencyDepth: number; // number of upstream blocker tasks
  riskScore: number; // calculated score 0-100
  status: "idle" | "planning" | "rescuing" | "completed";
  microWins: string[];
  focusBlocks: { title: string; duration: string; time: string }[];
}

export interface Slide {
  id: number;
  title: string;
  subtitle: string;
  content: string[];
  icon: string;
  accent: string;
  techHighlight?: string;
}

export interface LogEntry {
  id: string;
  phase: "OBSERVE" | "PRIORITIZE" | "PLAN" | "ACT" | "MONITOR" | "REPLAN" | "COMPLETE";
  text: string;
  timestamp: string;
  status: "pending" | "running" | "success" | "warning";
}

export interface SubmissionSection {
  id: string;
  title: string;
  description: string;
  content: string;
}

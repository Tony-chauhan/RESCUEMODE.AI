import { Slide } from "../types";

export const PITCH_DECK_SLIDES: Slide[] = [
  {
    id: 1,
    title: "1. The Dead-End of Productivity",
    subtitle: "The Core Problem Statement",
    content: [
      "Traditional notifications are completely passive: they trigger a sound, get dismissed, and fail to reduce task inertia.",
      "78% of modern professionals, entrepreneurs, and students struggle with 'Deadline Paralysis'—where sheer overwhelm leads to chronic delay.",
      "Existing tools expect the user to manually reorganize their schedule under panic, adding administrative burden during high-stress windows.",
      "The Result: Missed commitments, lost revenues, high anxiety, and severe career/academic damage."
    ],
    icon: "Skull",
    accent: "from-rose-500 to-red-700",
    techHighlight: "Market Failure: Over-notification, under-execution."
  },
  {
    id: 2,
    title: "2. The 'Last-Mile' Insight",
    subtitle: "Why Normal Reminders Fail",
    content: [
      "Reminders tell you *when* a task is due, but never *how* to cross the finish line in your current calendar reality.",
      "Friction to start is the actual bottleneck, not memory. Overwhelming, multi-hour tasks cause cognitive lockup.",
      "A winning solution requires an Agentic Companion that actively prepares the runway: calculating risk, clearing schedule blockers, and breaking friction instantly.",
      "We need an AI that transitions seamlessly from static alerting to active co-pilot execution."
    ],
    icon: "Lightbulb",
    accent: "from-amber-500 to-orange-600",
    techHighlight: "Insight: Actionability is the cure for procrastination."
  },
  {
    id: 3,
    title: "3. Introducing RescueMode.ai",
    subtitle: "The Agentic Last-Minute Life Saver",
    content: [
      "A proactive, server-side AI scheduler that continuously calculates Deadline Risk Scores in the background.",
      "Auto-detects high-risk conflicts and activates 'Rescue Mode' to protect critical commitments.",
      "Bypasses administrative fatigue by rebuilding schedules, locking Focus Blocks, and staging 'Micro-Wins'.",
      "Features ambient, context-aware nudges that change tone based on deadline proximity and user psychology."
    ],
    icon: "ShieldAlert",
    accent: "from-blue-600 to-indigo-800",
    techHighlight: "Unique Selling Proposition: Autopilot schedule recovery."
  },
  {
    id: 4,
    title: "4. The Agentic Rescue Loop",
    subtitle: "Observer → Executor Workflow",
    content: [
      "OBSERVE: Parses tasks, Google Calendar density, upstream dependencies, and user historical delay index.",
      "PRIORITIZE: Scores threats in real-time. High risks escalate directly to Rescue Mode.",
      "PLAN: Shivers multi-hour deadlines into 2-5 min 'Micro-wins' and generates adaptive Focus Blocks.",
      "ACT: Intercepts schedule, books Focus Blocks directly on Google Calendar, and pre-drafts preparation assets.",
      "MONITOR: Detects inactivity or task slippage and triggers progressive, high-accountability push warnings."
    ],
    icon: "RotateCw",
    accent: "from-purple-500 to-fuchsia-700",
    techHighlight: "Agent Architecture: Closed-loop reactive planning."
  },
  {
    id: 5,
    title: "5. The Google Technology Engine",
    subtitle: "Deep Technical Integration",
    content: [
      "GEMINI 3.5 FLASH & PRO: Drives reasoning, plan creation, and intelligent prioritization based on raw context.",
      "GEMINI FUNCTION CALLING: Seamlessly translates natural language inputs into live, structural API actions.",
      "GOOGLE CALENDAR & GMAIL API: Reads incoming deadlines and injects hard-scheduled focus slots to defend deep work.",
      "GEMINI LIVE API & TTS: Powering a Voice Panic Button for real-time auditory rescue briefings during panic states.",
      "FIRESTORE: Handles immediate, low-latency, cross-device sync of user status logs and risk indexes."
    ],
    icon: "Cpu",
    accent: "from-emerald-500 to-teal-700",
    techHighlight: "100% Google Stack: Integrated for real-world scaling."
  },
  {
    id: 6,
    title: "6. Interactive Demo Scenario",
    subtitle: "An Elite User Experience",
    content: [
      "The User panics: 'I have a critical computer science assignment due at 9 AM tomorrow, but I also have a key technical interview at 5 PM.'",
      "RescueMode.ai instantly calculates an 87% Deadline Risk Score.",
      "The Agentic Autopilot intercepts and blocks out two Focus Slots today and tomorrow morning on their calendar.",
      "It generates a 'Micro-Win' checklist: 'Open draft and write the title. Write 3 bullet points' (friction shattered).",
      "SMS alerts are scheduled to nudge the user if their mouse becomes idle for more than 15 minutes."
    ],
    icon: "Play",
    accent: "from-cyan-500 to-blue-600",
    techHighlight: "Result: Deadline saved, anxiety neutralized, interview secured."
  },
  {
    id: 7,
    title: "7. High-Yield Market Impact",
    subtitle: "The Future & Viability of RescueMode.ai",
    content: [
      "Massive Target Audience: 200M+ global students and professionals experiencing severe chronic deadline friction.",
      "Enterprise/B2B Viability: Integrate with Jira, Slack, and Microsoft Teams to recover lost corporate hours due to delayed milestones.",
      "Evolving Behavioral Engine: Machine learning models that learn from a user's individual completion patterns and schedule resilience.",
      "A healthtech angle: Actively reducing workplace burnout, deadline anxiety, and task-induced psychological paralysis."
    ],
    icon: "TrendingUp",
    accent: "from-violet-600 to-indigo-900",
    techHighlight: "Scale Outlook: Reclaiming global workforce velocity."
  }
];

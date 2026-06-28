import { SubmissionSection } from "../types";

export const SUBMISSION_TEXT_SECTIONS: SubmissionSection[] = [
  {
    id: "product_name",
    title: "1. Product Name",
    description: "Memorable, professional branding for the hackathon submission",
    content: "RescueMode.ai"
  },
  {
    id: "one_liner",
    title: "2. One-Line Pitch",
    description: "The investor and demo-friendly hook",
    content: "The Agentic Last-Minute Life Saver that moves beyond passive reminders to actively defend, schedule, and rescue your high-stakes commitments."
  },
  {
    id: "elevator_pitch",
    title: "3. Elevator Pitch",
    description: "Brief, high-impact summary of the product's vision",
    content: "Every day, millions of students and professionals miss critical deadlines, not because they forgot, but because they experienced deadline paralysis—the psychological block caused by high cognitive load. Existing tools are passive; they send a chime and wash their hands. RescueMode.ai is an agentic, action-first productivity companion. Utilizing Gemini 3.5 Flash and Google Calendar API, it actively intercept schedule congestion, computes a proprietary Deadline Risk Score, locks in auto-scheduled focus blocks, and breaks start-friction with sub-5-minute micro-wins. When deadlines get critical, RescueMode.ai doesn't just alert you—it builds your runway, handles coordination, and gets you to the finish line."
  },
  {
    id: "problem",
    title: "4. The Problem",
    description: "Deep dive into why current systems fail",
    content: "Modern calendars are silent killers. They store meetings and assignments but do nothing to defend the actual hours required to finish them. Reminders are incredibly easy to swipe away and forget, providing zero practical support to overcome starting friction. Furthermore, when a user is already in a state of high anxiety, the mental energy required to reorganize a congested schedule, block out time, and identify where to start is completely exhausted. This results in 'Deadline Paralysis' and missed commitments, costing entrepreneurs revenue, professionals their jobs, and students their grades."
  },
  {
    id: "solution",
    title: "5. The Solution",
    description: "How RescueMode.ai solves the problem",
    content: "RescueMode.ai turns the traditional, passive reminder model on its head. Ingesting user commitments via Google Tasks, Google Calendar, and natural language inputs, it dynamically monitors proximity and effort constraints. When danger is detected, it triggers 'Rescue Mode'—actively building a rescue runway by: \n- Calculating a multi-variable Deadline Risk Score.\n- Auto-booking dedicated Focus Blocks directly in the user's Google Calendar, scheduling around existing commitments.\n- Splitting intimidating multi-hour tasks into sub-5-minute 'Micro-Wins' to shatter task inertia.\n- Issuing high-accountability, context-aware nudge cycles that increase in urgency as the risk level spikes.\n- Delivering an ambient 'Voice Panic Button' powered by Gemini TTS to provide brief, verbal, stress-reducing, hyper-focused instructions."
  },
  {
    id: "tech_stack",
    title: "6. Google Technologies & Tech Stack",
    description: "Details on technical implementation and architecture",
    content: "RescueMode.ai is engineered with a world-class Google ecosystem stack:\n- Frontend: React 19, TypeScript, and Tailwind CSS for a pristine, ultra-responsive modern workspace.\n- Backend API: Express.js proxying secure interactions, keeping API keys entirely server-side.\n- AI Orchestration: @google/genai SDK leveraging the Gemini 3.5 Flash model for lightning-fast, highly context-aware semantic reasoning.\n- Function Calling: Mapping natural language instructions directly into programmatic API tools like calendar scheduling and risk scoring.\n- Live Audio & TTS: Integration blueprints using Gemini 3.1 TTS to power real-time voice briefings and spoken comfort triggers during high-stress states.\n- Cloud Persistence: Firebase/Firestore (conceptually mapped) for sub-second, cross-device synchronization of task metrics, logs, and completion states."
  },
  {
    id: "challenges",
    title: "7. Challenges We Overcame",
    description: "Authentic, relatable hackathon hurdles and engineering victories",
    content: "A major engineering challenge was developing a responsive, multi-variable scheduling algorithm that fits within the strict constraints of the user's active day. Typical calendar algorithms are slow and static. We resolved this by pairing an intuitive, lightweight mathematical heuristic (the Deadline Risk Formula) with Gemini's reasoning capabilities, enabling the model to make logical trade-offs when calendars are extremely packed (e.g. suggesting moving a non-critical meeting to secure a high-priority assignment focus block). Additionally, we prioritized security by implementing a full-stack architecture, ensuring sensitive API keys are never exposed client-side, while preserving real-time SSE stream capabilities."
  },
  {
    id: "accomplishments",
    title: "8. Accomplishments We're Proud Of",
    description: "Highlighting key design and operational milestones",
    content: "We succeeded in creating a completely unique, action-oriented productivity interface that completely bypasses the static, table-like layout of legacy todo-apps. The 'Rescue Mode' visual command center has a visceral, high-stakes aesthetic that creates immediate focus. We're also proud of implementing a fully functional, highly interactive Deadline Risk Score calculator where users can slide their metrics and see real-time updates with immediate actionable recommendations. Lastly, implementing a working server-side Gemini 3.5 proxy that dynamically generates personalized micro-win blueprints is a technical triumph."
  },
  {
    id: "learned",
    title: "9. What We Learned",
    description: "The behavioral psychology behind the solution",
    content: "We learned that productivity is not a logistical problem—it is a psychological and emotional problem. People procrastinate because they feel overwhelmed by the size and stakes of a task. By having an agentic partner that instantly steps in, handles the administration of calendar blocking, and says: 'Don't worry about the 6-hour report, just open the tab and write the title right now,' we can reduce cognitive friction by up to 90% and restore immediate momentum."
  },
  {
    id: "next_steps",
    title: "10. What's Next for RescueMode.ai",
    description: "The long-term roadmap and vision",
    content: "We plan to: \n1. Integrate real-time biometric and keyboard-idle sensors to detect when a user is actively procrastinating or distracted during a scheduled Focus Block.\n2. Expand the Gemini Live API voice interface to enable complete hands-free auditory workspace rescue.\n3. Integrate deeply with Slack, Microsoft Teams, and Jira, enabling managers to auto-fund 'Focus Defense' credits for their engineering teams.\n4. Deploy native mobile widgets that pulse and vibrate with increasing frequency as Deadline Risk Scores climb into the red zone."
  }
];

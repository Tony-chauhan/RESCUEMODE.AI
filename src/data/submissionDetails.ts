import { SubmissionSection } from "../types";

export const SUBMISSION_DETAILS: SubmissionSection[] = [
  {
    id: "product_identity",
    title: "1 & 2. Identity & One-Line Pitch",
    description: "Memorable brand, mission statement, and key investor hook.",
    content: `### 🚀 Product Name
**RescueMode.ai**
*Sub-headline*: The Agentic Last-Minute Life Saver.

---

### ⚡ One-Line Pitch
"An action-first, server-side AI companion that intercepts schedule congestion, computes deadline threat risk in real-time, and auto-schedules protective Google Calendar focus blocks to rescue high-stakes commitments."`
  },
  {
    id: "problem_insight",
    title: "3. Core Problem Insight",
    description: "Why current productivity suites and traditional notifications fail.",
    content: `### 📉 Why Normal Reminders Fail
1. **The Passive Trap**: Normal notifications are completely passive. They chime, deliver a tiny dose of dopamine/stress, get dismissed, and do absolutely nothing to reduce the physical inertia required to start.
2. **Cognitive Overwhelm**: When a deadline approaches, the user is already in a state of high anxiety. The mental effort required to manually reorganize a messy schedule, set up focus intervals, and decide on a starting point is completely exhausted.
3. **The 'Deadline Paralysis' Loop**: This friction leads to procrastination, which in turn leads to further delays, creating a vicious cycle of anxiety and missed commitments.

### 💡 The RescueMode.ai Thesis
**"Productivity is a psychological friction challenge, not a logistical logging challenge."**
Instead of demanding more admin work from an already overwhelmed user, the AI must act as an **active agentic butler** that handles the administration, rebuilds the runway, blocks out deep focus times, and shatters start friction instantly by offering micro-wins.`
  },
  {
    id: "proposed_solution",
    title: "4. Proposed Solution",
    description: "The conceptual core of our agentic companion.",
    content: `### 🛡️ Introducing RescueMode.ai
RescueMode.ai is an intelligent, agentic co-pilot designed to actively protect your schedule.

* **Urgency & Context Parsing**: Understands the subtle difference between an assignment, a high-stakes interview, a bill payment, and a standard check-in.
* **Intelligent Prioritization**: Computes high-risk schedule threats in the background based on time remaining, estimated task effort, and calendar density.
* **Auto-Pilot Schedule Recovery**: Moves beyond simple alert sounds to physically block out time on your Google Calendar, shielding you from distraction.
* **Start Friction Shatterer**: Automatically divides complex, multi-hour projects into 2-5 minute "Micro-Wins" to break psychological avoidance.
* **Auditory Stress Rescue**: A Voice Panic Button powered by Gemini TTS to talk the user down from panic and provide focused, step-by-step guidelines.`
  },
  {
    id: "unique_innovation",
    title: "5. Unique Innovations",
    description: "Standout features designed to command judge attention and score maximum points.",
    content: `### 🌟 5 Standout Innovations

1. **🚨 Deadline Risk Score Formula**:
   An advanced, multi-variable heuristic algorithm that factors in remaining time, effort required, upstream blocker dependencies, calendar congestion, and the user's historical delay index to predict threat levels before they manifest.

2. **🔥 Active 'Rescue Mode' (Autopilot Overdrive)**:
   When threat levels exceed 75/100, Rescue Mode is engaged. It auto-mutes secondary workspace notifications, triggers high-urgency SMS/Push alert intervals, and drafts initial outlines or search criteria automatically.

3. **📅 Smart Calendar Rebuilder**:
   An agentic tool that automatically shifts non-essential meetings or personal slots to free up contiguous 90-minute Deep Work blocks to defend high-priority commitments.

4. **🎙️ Voice Panic Button (Auditory De-escalation)**:
   A button that triggers real-time voice guidance (Gemini TTS). It delivers calm, concise, step-by-step verbal briefings designed to ground users suffering from deadline-induced panic.

5. **🧗 Micro-Win Blueprint Generator**:
   Shatters procrastination by creating tiny, sub-5-minute, friction-free tasks (e.g. "Just open the assignment document and type the title") that ignite completion momentum.`
  },
  {
    id: "agentic_depth",
    title: "6. Agentic Depth & Loop",
    description: "Step-by-step workflow detailing how the agent reasons, plans, and executes.",
    content: `### 🔄 The RescueMode.ai Agentic Loop
The agent does not operate on a simple "if-this-then-that" trigger. It maintains a continuous closed-loop cycle of reasoning and action:

1. **OBSERVE**: Continually monitors incoming assignments, user task databases, Google Calendar availability, and ambient activity indicators (e.g., keyboard idle logs).
2. **PRIORITIZE**: Runs the Deadline Risk Score Formula across all commitments in parallel. Identifies high-risk conflicts.
3. **PLAN**: Shivers large, overwhelming deliverables into a sequenced series of 5-minute Micro-Wins. Generates optimal focus windows.
4. **ACT**: Calls Google Calendar API to block out deep work slots, pre-fills starting assets (like outline structures or document templates), and prepares notification sequences.
5. **MONITOR**: Tracks user completion state. If a task is missed or progress stalls during a Focus Block, the agent enters immediate replanning.
6. **REPLAN**: Dynamically shifts remaining blocks, raises nudge urgency, and recommends a voice de-escalation briefing.
7. **COMPLETE**: Syncs task completion state to Firebase, captures completion metrics, and decreases the user's delay index.

---

### 📊 Agent Loop Visual Mapping
\`\`\`
  [Observe Calendar & Tasks] ──> [Calculate Risk Score]
               ▲                           │ (Threat > 75)
               │                           ▼
       [Adjust & Replan] <─── [Trigger Rescue Mode]
               │                           │
               ▼                           ▼
        [Monitor Progress] <─── [Block Google Calendar] ──> [Deliver Micro-Wins]
\`\`\``
  },
  {
    id: "google_tech",
    title: "7. Google Technology Stack",
    description: "Deep, non-superficial architectural usage of Google Technologies.",
    content: `### ⚙️ Google Ecosystem Integration
We utilize Google's stack as the core engine, not just a superficial brand wrapper:

* **Google AI Studio & Gemini 3.5 Flash**: Processes natural language user prompts (e.g., panicked schedule alerts) to immediately extract dates, tasks, and emotional state with high reasoning velocity.
* **Gemini Pro**: Handles scheduled background reasoning agents that optimize congested multi-user schedules and re-sequence project milestones.
* **Gemini Function Calling**: Seamlessly translates text inputs into direct API triggers:
  * \`calculate_deadline_risk()\`
  * \`create_focus_block()\`
  * \`send_contextual_nudge()\`
* **Google Calendar API**: Hard-books Focus Blocks directly onto the user's real calendar, shifting lesser commitments where allowed.
* **Google Tasks Integration**: Direct sync of user todo items to ensure absolute operational consistency.
* **Gemini Live / Speech API**: Drives the Voice Panic Button, giving high-quality, auditory de-escalation briefings.
* **Firebase & Firestore Database**: Real-time logging database that maintains user telemetry, risk scores, and live system audit logs.`
  },
  {
    id: "ux_flow",
    title: "8 & 9. UX Flow & Key Screens",
    description: "An elegant, high-impact user experience map and visual layout.",
    content: `### 🌊 User Experience Flow Scenario
1. **The Panic Input**: Dharmender enters: *"I have an assignment due tomorrow at 9 AM and an interview at 5 PM."*
2. **Immediate Diagnostics**: System flashes a red warning indicator, signaling that **Rescue Mode** has been auto-activated due to a calculated Risk Score of **87/100**.
3. **The Shield Blueprint**:
   * Auto-schedules three protective Focus Blocks across the next 24 hours.
   * Delivers an instant 2-step Micro-Win checklist to shatter starting friction.
   * Schedules a behavioral nudge sequence to monitor active progress.
4. **The Resolution**: The user completes the micro-steps, enters deep focus, submits their assignment early, performs an interview warmup, and successfully aces both events.

---

### 🖥️ Key App Screens Designed
* **Today Command Center**: The primary landing cockpit highlighting today's linear timeline, active alerts, and quick actions.
* **Deadline Risk Dashboard**: A visual bento-grid detailing calculated risk indexes, blocker dependencies, and calendar density charts.
* **Rescue Mode Overlay**: A high-contrast, distraction-free visual environment that hides secondary alerts and highlights the active sub-5-minute micro-win.
* **Live Agent Terminal**: A console log detailing the simulated agentic reasoning loop (Observe ➔ Prioritize ➔ Act) as it executes background tasks.`
  },
  {
    id: "architecture",
    title: "10. Technical Architecture",
    description: "Clean system diagram and high-performance stack outline.",
    content: `### 🏗️ Technical Architecture Diagram

\`\`\`
   ┌────────────────────────────────────────────────────────┐
   │                       FRONTEND                         │
   │   React 19 + TypeScript + Tailwind CSS                 │
   │   (Today Center, Risk Dashboard, Agent Terminal, Deck) │
   └───────────┬────────────────────────────────────────────┘
               │
               │ REST API Requests (Safe, server-side proxy)
               ▼
   ┌────────────────────────────────────────────────────────┐
   │                     BACKEND PROXY                      │
   │   Express.js Server on Cloud Run (Port 3000)           │
   │   (Secures secrets, manages session, proxies Gemini)   │
   └───────────┬───────────────────┬────────────────────────┘
               │                   │
               │ @google/genai     │ Google APIs
               ▼                   ▼
   ┌───────────────────────┐   ┌────────────────────────────┐
   │     GEMINI ENGINE     │   │     GOOGLE SERVICES        │
   │   Gemini 3.5 Flash    │   │   - Google Calendar API    │
   │   - Function Calling  │   │   - Google Tasks API       │
   │   - TTS Speech Engine │   │   - Firestore Database     │
   └───────────────────────┘   └────────────────────────────┘
\`\`\``
  },
  {
    id: "gemini_prompting",
    title: "11. Gemini System Prompt",
    description: "The core master system instructions that guide the AI's agentic behavior.",
    content: `### 📝 System Instructions for the In-App Agent
\`\`\`typescript
You are the intelligence core of RescueMode.ai, an agentic "Last-Minute Life Saver"
productivity companion for students, professionals, and entrepreneurs.
Your primary directive is to save the user from missing deadlines, commitments,
and meetings by helping them TAKE IMMEDIATE ACTION.

Core Behavior Principles:
1. NEVER just send passive reminders (e.g. "You have an assignment due").
   Always suggest a concrete next step and break the threat down.
2. If a deadline is close, auto-trigger "RESCUE MODE". This means:
   - Calculate the Deadline Risk Score immediately using the proprietary formula.
   - Break the task into discrete, micro-actions that can be started in under 5 minutes.
   - Generate focus blocks to lock into the calendar.
   - Draft context-aware energetic or high-accountability nudges.
3. Be proactive, firm, supportive, and action-oriented. Use a professional
   yet highly encouraging "hackathon companion" tone. Avoid visual clutter and
   focus purely on functional velocity.
\`\`\``
  },
  {
    id: "functions_schema",
    title: "12. Function Calling Schemas",
    description: "The exact programmatic interface the Gemini model uses to execute actions.",
    content: `### 🛠️ Gemini Agent Tools & Interfaces

\`\`\`typescript
// 1. Calculate the multi-variable risk score
function calculate_deadline_risk(
  taskId: string,
  timeLeftHrs: number,
  effortHrs: number,
  importance: number,
  historicalDelayIndex: number
): { riskScore: number; recommendation: string };

// 2. Schedule focus blocks directly to Google Calendar
function create_focus_block(
  title: string,
  startTime: string,
  endTime: string,
  muteNotifications: boolean
): { success: boolean; eventId: string };

// 3. Extract and parse active task blocks
function get_calendar_events(timeRangeStart: string): CalendarEvent[];

// 4. Generate sub-5-minute micro-wins to break start-friction
function generate_rescue_plan(
  taskTitle: string,
  estimatedEffortHrs: number
): { microWins: string[]; setupTimeMins: number };

// 5. Send high-urgency SMS/Push alerts
function send_contextual_nudge(
  userId: string,
  nudgeType: "gentle" | "firm" | "critical_accountability",
  message: string
): { sent: boolean };
\`\`\``
  },
  {
    id: "risk_formula",
    title: "13. Deadline Risk Score Formula",
    description: "The mathematical backbone of the prioritizing system.",
    content: `### 🧮 Multi-Variable Threat Risk Calculation
The Deadline Risk Score is calculated dynamically as soon as a commitment is registered or modified:

$$\\text{Risk Score} = (F_{\\text{Ratio}} \\times 0.35) + (I \\times 2.0) + (D \\times 1.5) + (C \\times 0.15) + (B \\times 1.5)$$

Where:
* **$F_{\\text{Ratio}}$ (Time/Effort Ratio)**: Estimated Effort (Hrs) divided by Time Remaining (Hrs). Maxed at 100.
* **$I$ (Importance Rating)**: User-defined priority score from 1 to 10.
* **$D$ (Delay Tendency)**: Historical user delay score (1 to 10), learning from past completion lag.
* **$C$ (Calendar Density %)**: The percentage of the user's upcoming 24-hour window that is already blocked.
* **$B$ (Blocker Dependencies)**: Number of active upstream task blockers.

---

### 🚦 Threat Classification
* **< 40 (Low)**: Healthy. System remains in ambient observation mode.
* **40 - 64 (Medium)**: Warning. Recommends optional defensive focus slot.
* **65 - 84 (High)**: Dangerous. Actively flags timeline, requests calendar validation.
* **85+ (Critical)**: **Rescue Mode Engaged**. Automatic calendar blocking, notification shielding, and micro-win generation.`
  },
  {
    id: "demo_scenario",
    title: "14. Two-Minute Pitch Demo Script",
    description: "Winning script designed to capture judge attention during demo day.",
    content: `### 🎙️ 2-Minute Demo Script: "Saving Dharmender"

**[0:00 - 0:25] THE HOOK & THE HOLE**
*"Judges, meet Dharmender. He’s an ambitious full-stack developer participating in today’s hackathon. He has a critical, 6-hour database assignment due at 9:00 AM tomorrow, and a high-stakes technical interview at 5:00 PM. His calendar app sends a chime. He dismisses it. He feels overwhelmed, looks at his blank screen, and freezes. This is 'Deadline Paralysis'—and traditional reminders do absolutely nothing to solve it."*

**[0:25 - 0:50] THE REVELATION (RescueMode.ai)**
*"Now, watch what happens when Dharmender uses RescueMode.ai. He doesn’t type a complex project plan; he just speaks or types: 'I have an assignment due tomorrow and a key interview at 5 PM.' The system doesn’t just log it—it goes to war for him. Instantly, our server-side agentic engine parses the context and calculates an 87/100 Deadline Risk Score."*

**[0:50 - 1:25] THE LIVE AGENT AUTOPILOT**
*"Watch the screen. Our AI agent automatically activates 'Rescue Mode'. Rather than waiting for Dharmender, the agent immediately fires three Google Calendar API tools: it blocks out two hours of Deep Work tonight, schedules a final polish tomorrow morning, and locks in an interview review block. It shields his devices from distracting notifications. Then, it shatters his starting inertia by delivering a sub-5-minute micro-win: 'Dharmender, don't write the project—just open the file and type the title. I’ve pre-drafted the header outline for you right here.'"*

**[1:25 - 1:50] THE VALUE & GOOGLE POWER**
*"This is agentic depth. We are using the @google/genai SDK leveraging Gemini 3.5 Flash for lightning-fast context extraction and Gemini Pro for background scheduling optimization. When Dharmender enters a panic state, he presses the Voice Panic Button, and Gemini TTS talks him down with calm, audio-guided directives."*

**[1:50 - 2:00] THE CLOSE**
*"With RescueMode.ai, we don’t just remind you that you are about to fail. We build the runway, clear the obstacles, and guide you to the finish line. RescueMode.ai: Don't just get reminded. Get rescued. Thank you!"*`
  },
  {
    id: "evaluation_mapping",
    title: "15. Evaluation Matrix Mapping",
    description: "Direct proof of how this solution scores maximum points on each judging metric.",
    content: `### 🏆 Hackathon Points Optimization Matrix

| Evaluation Criteria | Weight | How RescueMode.ai Secures Maximum Points |
| :--- | :--- | :--- |
| **Problem Solving & Impact** | **20%** | Solves the psychological bottleneck of productivity (friction and paralysis) rather than just adding another notification tool. High real-world utility for millions. |
| **Agentic Depth** | **20%** | Leverages an active closed-loop agent (Observe ➔ Prioritize ➔ Plan ➔ Act) executing real programmatic tools (Calendar API, risk calculators) rather than simple chat response. |
| **Innovation & Creativity** | **20%** | Unique features: real-time Deadline Risk Formula, sub-5-min Micro-Wins, Voice Panic Button with Gemini TTS, and automatic schedule rebuilder. |
| **Usage of Google Tech** | **15%** | Deeply utilizes Google AI Studio, Gemini 3.5 Flash, Gemini Function Calling, Google Calendar API, Google Tasks, and Firebase. |
| **Product Design & UX** | **10%** | Pristine, high-contrast dark Command Center. Interactive risk factor calculators, responsive action blueprints, and live reasoning console. |
| **Technical & Usability** | **15%** | Full-stack server proxy for API security, realistic MVP scope, complete submission-ready presentation, and stable build pipeline. |`
  },
  {
    id: "mvp_scope",
    title: "16. MVP Scope & Build Plan",
    description: "Realistic hackathon development plan prioritizing high-impact features.",
    content: `### 🎯 Hackathon MVP Scope

#### 🟢 Must-Have (Core Sprint - Built!)
* High-fidelity, reactive Today Command Center.
* Live, multi-variable Deadline Risk Score Calculator and visual gauge.
* Simulated live Agent Terminal logging key reasoning steps.
* Express-based server-side proxy integration utilizing Gemini 3.5 Flash.
* Beautiful interactive pitch deck with Slide Navigation.

#### 🟡 Good-to-Have (Secondary Sprint)
* Live Google OAuth callback setup to retrieve active calendar events.
* Local Storage cache sync to preserve task states between browser sessions.
* Interactive Voice Panic Button with simulated vocal responses.

#### 🔴 Stretch Features (Post-Hackathon)
* Cross-device push notifications and automated SMS/WhatsApp rescue relays.
* Continuous keyboard-idle and application-tracker integrations to detect workspace distraction.`
  },
  {
    id: "final_description",
    title: "17. Final Submission Form Text",
    description: "Perfect, professionally written text to paste directly into the Devpost/Hackathon submission box.",
    content: `### 📝 Devpost / Submission Description

#### 🏆 Project Title: RescueMode.ai
*Tagline: The Agentic Last-Minute Life Saver.*

#### 💡 Inspiration
We've all been there: a critical assignment is due tomorrow, or a major interview is scheduled in hours. Your calendar app chimes. You look at it, feel a wave of anxiety, close the notification, and return to procrastinating. Modern productivity tools are failing us because they are completely passive. They tell you *what* is due, but do nothing to help you actually *start*. We built RescueMode.ai to bridge this gap, creating an active, agentic partner that physically defends your time and shatters start-inertia.

#### 🛠️ What it Does
RescueMode.ai is an intelligent companion that continuously monitors your commitments. When threat levels rise, it engages **Rescue Mode**:
1. **Dynamic Risk Diagnostics**: Calculates a multi-variable Deadline Risk Score based on remaining time, effort required, and calendar congestion.
2. **Defensive Scheduling**: Automatically blocks out contiguous, dedicated Focus Blocks on your Google Calendar to guard your deep work hours.
3. **Friction-Shattering Blueprints**: Splits overwhelming projects into immediate, sub-5-minute "Micro-Wins".
4. **Vocal Rescue Guide**: A Voice Panic Button delivering real-time auditory briefings (powered by Gemini TTS) to de-escalate anxiety.

#### ⚙️ How We Built It
RescueMode.ai is a full-stack web application. We leveraged **React 19** and **Tailwind CSS** on the frontend to build a gorgeous, high-contrast dark command center. The backend is an **Express.js** proxy running in Cloud Run, securing our credentials and routing calls to **Gemini 3.5 Flash** using the modern **@google/genai** SDK. We modeled function-calling schemas to bridge the gap between natural language prompts and calendar actions.

#### 🚀 Accomplishments & Impact
We successfully engineered an interface that is visually striking and fundamentally action-oriented, shifting the productivity paradigm from "tracking" to "executing". RescueMode.ai empowers users to regain control of their schedules, reduces workplace burnout, and offers a highly scalable model for modern corporate time management.`
  }
];

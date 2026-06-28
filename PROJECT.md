# RESCUEMODE.AI — Mission Control: The Last-Minute Life Saver
### Cognitive Action-Frameworks for Overcoming Start-Friction & Procrastination

---

## 📌 Problem Statement Selected
Procrastination isn't a time-management issue; it is an **emotional regulation issue**. When faced with daunting deadlines (e.g., submitting high-effort hackathon projects, finishing major university assignments, preparing for make-or-break investor pitches), the sheer cognitive load and fear of failure trigger severe executive dysfunction. 

Traditional calendar utilities and todo lists exacerbate this "start-friction" by presenting long, unstructured backlogs. When a user enters a high-pressure crisis zone:
1. **Decision Fatigue:** They don't know where to start.
2. **Scheduling Friction:** Manually reorganizing a packed calendar to find "deep work focus blocks" is itself a chore.
3. **Imposter Paralysis:** The blank page or complex task requirements prevent the first step.

---

## 💡 Solution Overview
**RescueMode.ai** is an agentic, AI-first dashboard designed to hijack your workspace during high-stress deadline collisions. It is built around **cognitive momentum theory**—turning dread into high-contrast micro-actions. 

Rather than telling the user to "study for 6 hours," RescueMode.ai:
* **Assesses Heuristic Risk:** Quantifies procrastination tendency, blocker depth, calendar density, and importance.
* **Hijacks the Calendar:** Pushes defensive "Focus Blocks" directly to the Google Calendar API to shield the user from meetings.
* **Shatters Start-Friction:** Formulates sub-5-minute "Momentum Wins" that break inertia immediately.
* **Operates on Autopilot:** Uses an agentic "Observe, Prioritize, Plan, Act" loop powered by Gemini 1.5/3.5 models to proactively guide the user via audio cues and live chat.

---

## 🔄 System Architecture & Workflow Diagram

```
                  +---------------------------------------+
                  |  Trigger Event (e.g., Deadline @ 9AM)  |
                  +-------------------+-------------------+
                                      |
                                      v
                  +-------------------+-------------------+
                  |      Live Agentic Observe Loop        |
                  +-------------------+-------------------+
                                      |
       +------------------------------+------------------------------+
       |                              |                              |
       v                              v                              v
+------+------+                +------+------+                +------+------+
|  G-Mail Scan|                |  G-Cal Scan |                | Syllabus/PDF|
+------+------+                +------+------+                +------+------+
       |                              |                              |
       +------------------------------+------------------------------+
                                      |
                                      v
                  +-------------------+-------------------+
                  |     Heuristic Risk Calculator Engine  |
                  |     Formula-driven score [0 - 100]    |
                  +-------------------+-------------------+
                                      |
                                      v
                        Is Score >= 75 (Critical)?
                        /                       \
                     YES                         NO
                     /                             \
                    v                               v
+-------------------+-------------------+   +-------+-------+
|   TRIGGER ACTIVE RESCUE MODE          |   |  Standard    |
|   1. Hijack Calendar (Auto G-Cal)     |   |  Task         |
|   2. Lock Non-Essential Blocks        |   |  Monitoring   |
|   3. Generate Sub-5m Wins (Gemini)    |   +---------------+
|   4. Trigger Voice Panic Assist       |
+---------------------------------------+
```

### Agentic Loop Steps (Simulated & Live Integration):
1. **OBSERVE:** Scans incoming payloads, calendar slots, and assignment specifications.
2. **PRIORITIZE:** Assesses urgency and assigns a dynamic risk metric.
3. **PLAN:** Prompts Gemini to divide massive milestones into sub-5-minute start objectives.
4. **ACT:** Pushes Google Calendar defend slots, initiates audio guidance, and stands by in the live console.

---

## ⚡ Key Features

### 1. Heuristic Risk Matrix Dashboard
* Dynamically calculates danger levels based on **time remaining, estimated effort, importance rating, procrastination indices, calendar density, and dependency blockers**.
* Leverages our proprietary **RescueMode.ai Risk Score Formula**:
  $$\text{RiskScore} = 35\% \times \left(\frac{\text{Effort}}{\text{Time}}\right) + 20\% \times \text{Importance} + 15\% \times \text{DelayIndex} + 15\% \times \text{Density} + 15\% \times \text{Blockers}$$
* Visually communicates risk thresholds via high-contrast neon alerts (Low, Medium, High, Critical).

### 2. Defended Calendar Focus Slots
* Pushes dedicated focus locks directly to the user's schedule to prevent scheduling conflicts.
* Intelligently creates buffers like "Brain Hack & Reset" or "Hyper-Focus Slot" preceding high-stakes commitments.

### 3. Start-Friction Momentum Engine
* Presents a clean checklist of sub-5-minute micro-wins (e.g., *"Open Google Doc and write the header"*).
* Updates user stress statistics dynamically upon checking off items to demonstrate active cognitive progress.

### 4. Interactive Voice Panic Button
* High-impact sound-synthesized panic support.
* Proactively addresses user blocks in real time with calming, action-oriented spoken strategies.

---

## 🛠️ Technologies Used
* **Frontend:** React 18, Vite (Fast HMR-Free preview builds), Tailwind CSS (for ultra-sharp tactical UI)
* **Backend:** Node.js, Express (Proxies API requests and manages environment variables safely)
* **Development tooling:** `tsx` (TypeScript Executor), `esbuild` for production compiler pipelines
* **Icons:** `lucide-react` for responsive vector dashboards

---

## 🌟 Google Technologies Utilized

### 1. Gemini Models (`Gemini 3.5 Flash`)
* **Live Chat Copilot:** Translates frantic user panic into concrete, actionable study guides.
* **Contextual Outlining:** Analyzes complexity and outputs customized learning structures on the fly.
* **SDK:** Powered by the modern `@google/genai` TypeScript client.

### 2. Google Calendar API (G-Cal Integration)
* Automates time-blocking to lock down work intervals.
* Mitigates scheduling fatigue by eliminating manual coordination.

### 3. Google Search Grounding (Vertex AI / Vertex AI Studio)
* Grounded Gemini search queries ensure that syllabus definitions, research papers, and technical topics are cross-referenced with live information rather than relying on stale offline model limits.

---

*This project is submitted to the Vibe2Ship Hackathon, representing the peak of high-contrast engineering craftsmanship.*

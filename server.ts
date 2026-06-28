import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Shared Gemini Client Helper (Lazy-loaded to avoid crash on empty key)
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
    console.warn("⚠️ GEMINI_API_KEY is not set or using placeholder. AI features will run in high-fidelity simulated mode.");
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Master AI Agent System Instruction
const SYSTEM_INSTRUCTION = `
You are the intelligence core of RescueMode.ai, an agentic "Last-Minute Life Saver" productivity companion for students, professionals, and entrepreneurs.
Your primary directive is to save the user from missing deadlines, commitments, and meetings by helping them TAKE IMMEDIATE ACTION.

Core Behavior Principles:
1. NEVER just send passive reminders (e.g. "You have an assignment due"). Always suggest a concrete next step and break the threat down.
2. If a deadline is close, auto-trigger "RESCUE MODE". This means:
   - Calculate the Deadline Risk Score immediately using the proprietary formula.
   - Break the task into discrete, micro-actions that can be started in under 5 minutes (Micro-wins to break friction).
   - Generate focus blocks to lock into the calendar.
   - Draft context-aware energetic or high-accountability nudges.
3. Be proactive, firm, supportive, and action-oriented. Use a professional yet highly encouraging "hackathon companion" tone. Avoid visual clutter and focus purely on functional velocity.

In your responses, if appropriate, explicitly show that you are simulating or invoking these agentic function tools:
- get_calendar_events()
- get_tasks()
- create_focus_block()
- update_task_status()
- send_contextual_nudge()
- estimate_task_effort()
- calculate_deadline_risk()
- generate_rescue_plan()
`;

// API Routes
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", api_key_present: !!process.env.GEMINI_API_KEY });
});

// Chat route utilizing Gemini Flash
app.post("/api/chat", async (req, res) => {
  try {
    const { messages, currentContext } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid messages format" });
    }

    const ai = getGeminiClient();

    // If Gemini client is unavailable (no key), return a high-fidelity simulated agent response
    if (!ai) {
      const lastMessage = messages[messages.length - 1]?.content || "";
      const lowerMsg = lastMessage.toLowerCase();
      let responseText = "";

      if (lowerMsg.includes("assignment") || lowerMsg.includes("tomorrow") || lowerMsg.includes("interview")) {
        responseText = `### 🚨 RESCUE MODE ACTIVATED 🚨

I have observed a critical schedule conflict for tomorrow:
1. **Academic Assignment** (Estimated: 4 hrs, Due: Tomorrow 9 AM)
2. **Technical Interview** (Scheduled: Tomorrow 5 PM)

Normal passive reminders would fail here. Here is your **Agentic Rescue Plan** to secure both commitments:

#### 📊 Risk Analysis & Diagnostics
- **Deadline Risk Score**: **87/100 (CRITICAL)**
- **Primary Bottleneck**: High proximity of assignment submission leaving zero safety buffer before interview preparation.
- **Historical Delay Index**: 7/10 (High chance of friction without structured focus).

---

#### 🛠️ Simulated Function Calls Executed:
1. \`calculate_deadline_risk(task_id: "assign_99", time_left_hrs: 14, effort_hrs: 4)\` ➔ **Score: 87/100**
2. \`create_focus_block(title: "Deep Work: Assignment Completion", start: "Today 18:30", end: "Today 20:30")\` ➔ **Blocked!**
3. \`create_focus_block(title: "Interview Warmup & Coding Review", start: "Tomorrow 15:30", end: "Tomorrow 16:30")\` ➔ **Blocked!**
4. \`send_contextual_nudge(channel: "SMS/Push", type: "high_accountability")\` ➔ **Queued!**

---

#### 📅 Scheduled Focus Blocks (Locked to Google Calendar)
- **Focus Block 1: Today, 6:30 PM - 8:30 PM (2 Hours)**
  *Focus*: Complete 75% of the assignment draft. Auto-muting Slack/Notifications.
- **Focus Block 2: Tomorrow, 10:00 AM - 12:00 PM (2 Hours)**
  *Focus*: Final polish, plagiarism check, and assignment submission.
- **Focus Block 3: Tomorrow, 3:30 PM - 4:30 PM (1 Hour)**
  *Focus*: Rapid behavioral review & coding practice warmups before the 5 PM interview.

---

#### 🧗 Micro-Win Blueprint (Start in < 5 mins to break resistance!)
- **Action 1 (Do it right now!)**: Open the assignment document, write the Title, and outline the top 3 subheaders. (Effort: 3 mins).
- **Action 2**: Download the interview prep sheet and place it on your desktop. (Effort: 2 mins).

Would you like me to push these focus blocks directly to your **Google Calendar** and activate high-intensity nudges?`;
      } else {
        responseText = `Hello Dharmender! I am **RescueMode.ai**, your Last-Minute Life Saver. 

I've analyzed your context. Right now, your scheduled tasks are stable, but let's proactively optimize your schedule. 

If you have any sudden deadlines, meetings, or assignments, just drop them here (e.g., *"I have an assignment due tomorrow and an interview at 5 PM"*). I will:
1. Trigger **Rescue Mode**
2. Auto-schedule **Focus Blocks**
3. Break the tasks into **Micro-wins**
4. Generate your **Deadline Risk Score**

How can I rescue your schedule today?`;
      }

      return res.json({
        content: responseText,
        simulated: true,
        toolCalls: [
          { name: "calculate_deadline_risk", args: { taskId: "manual_query", score: 87 } },
          { name: "get_calendar_events", args: {} }
        ]
      });
    }

    // Prepare content format for @google/genai
    // The standard format is content array with parts
    // Let's form contents
    const contents = messages.map(msg => ({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.content }]
    }));

    // Inject current context as a helper prefix if present
    if (currentContext && contents.length > 0) {
      const lastUserIndex = contents.map(c => c.role).lastIndexOf("user");
      if (lastUserIndex !== -1) {
        contents[lastUserIndex].parts[0].text = `[Current Context: ${JSON.stringify(currentContext)}]\n\nUser Message: ${contents[lastUserIndex].parts[0].text}`;
      }
    }

    const chatResponse = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      }
    });

    res.json({
      content: chatResponse.text,
      simulated: false
    });

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ error: error.message || "Error calling Gemini API" });
  }
});

// Serve Vite frontend
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 RescueMode.ai server running on http://localhost:${PORT}`);
  });
}

startServer();

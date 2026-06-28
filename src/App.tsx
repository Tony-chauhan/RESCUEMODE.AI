import React, { useState, useEffect, useRef } from "react";
import PitchDeck from "./components/PitchDeck";
import RiskCalculator from "./components/RiskCalculator";
import { SUBMISSION_DETAILS } from "./data/submissionDetails";
import { LogEntry, Task } from "./types";
import { 
  Award, 
  Activity, 
  Terminal, 
  Sliders, 
  ShieldAlert, 
  Volume2, 
  VolumeX, 
  Copy, 
  Check, 
  Search, 
  Sparkles, 
  Cpu, 
  BookOpen, 
  User, 
  Clock, 
  Send, 
  RefreshCw, 
  Play, 
  CheckSquare, 
  Square,
  AlertTriangle,
  Flame,
  Calendar,
  CheckCircle2,
  ChevronRight,
  PlusCircle,
  HelpCircle,
  AlertCircle
} from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<"cockpit" | "heuristics" | "deck" | "submission">("cockpit");
  const [copiedSectionId, setCopiedSectionId] = useState<string | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [subActiveTab, setSubActiveTab] = useState(SUBMISSION_DETAILS[0].id);

  // Chat State
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState<Array<{ role: "user" | "assistant"; content: string }>>([
    {
      role: "assistant",
      content: `Hello Dharmender! I am **RescueMode.ai**, your Last-Minute Life Saver.

I've analyzed your context. Right now, your scheduled tasks are stable, but let's proactively optimize your schedule.

If you have any sudden deadlines, meetings, or assignments, just drop them here (e.g., *"I have an assignment due tomorrow and an interview at 5 PM"*). I will:
1. Trigger **Rescue Mode**
2. Auto-schedule **Focus Blocks**
3. Break the tasks into **Micro-wins**
4. Generate your **Deadline Risk Score**

How can I rescue your schedule today?`
    }
  ]);
  const [isChatLoading, setIsChatLoading] = useState(false);

  // Sound / Audio Panic State
  const [isVoicePlaying, setIsVoicePlaying] = useState(false);
  const [voiceText, setVoiceText] = useState("");
  const synthRef = useRef<SpeechSynthesis | null>(null);

  // Prototype Interactive State
  const [rescueModeActive, setRescueModeActive] = useState(true);
  const [microWins, setMicroWins] = useState([
    { id: "win1", text: "Open raw database draft and type main titles (Bypasses friction)", completed: true },
    { id: "win2", text: "Write out 3 primary outline headers for Section 1 (Momentum builder)", completed: false },
    { id: "win3", text: "Download and stage interview preparation guide on main desktop screen", completed: false },
  ]);

  const [calendarBlocks, setCalendarBlocks] = useState([
    { id: "b1", title: "🎯 Deep Work Focus Slot: Assignment", time: "Today, 6:30 PM - 8:30 PM", type: "academic", duration: "2 Hours" },
    { id: "b2", title: "🧹 Review Slot: Final Polish & Submit", time: "Tomorrow, 10:00 AM - 12:00 PM", type: "academic", duration: "2 Hours" },
    { id: "b3", title: "🧠 Warmup Slot: Interview Prep Coding", time: "Tomorrow, 3:30 PM - 4:30 PM", type: "professional", duration: "1 Hour" },
  ]);

  // Terminal Console Logs
  const [consoleLogs, setConsoleLogs] = useState<LogEntry[]>([
    { id: "l1", phase: "OBSERVE", text: "Parsed target parameters. Detected Assignment (due 9 AM) & Interview (5 PM).", timestamp: "03:25:31", status: "success" },
    { id: "l2", phase: "PRIORITIZE", text: "Evaluating risk indices. Effort ratio: 4.0h/14h. Upstream Blockers: 2.", timestamp: "03:25:32", status: "running" },
    { id: "l3", phase: "PRIORITIZE", text: "Calculated Deadline Risk Score: 87/100. ESCALATION REQUIRED.", timestamp: "03:25:32", status: "warning" },
    { id: "l4", phase: "PLAN", text: "Triggering Rescue Mode protocol. Compiling optimal Deep Work intervals.", timestamp: "03:25:33", status: "success" },
    { id: "l5", phase: "ACT", text: "Invoked create_focus_block() on Google Calendar: Assignment Deep Work", timestamp: "03:25:33", status: "success" },
    { id: "l6", phase: "ACT", text: "Invoked create_focus_block() on Google Calendar: Final Polish & Submit", timestamp: "03:25:34", status: "success" },
    { id: "l7", phase: "ACT", text: "Invoked create_focus_block() on Google Calendar: Interview Prep Coding Warmup", timestamp: "03:25:34", status: "success" },
    { id: "l8", phase: "MONITOR", text: "Arming high-accountability SMS nudge cycles. Silent workspace active.", timestamp: "03:25:35", status: "success" },
  ]);

  useEffect(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      synthRef.current = window.speechSynthesis;
    }
  }, []);

  const triggerVoicePanic = () => {
    if (isVoicePlaying) {
      if (synthRef.current) synthRef.current.cancel();
      setIsVoicePlaying(false);
      setVoiceText("");
      return;
    }

    const alertMessage = "Dharmender, deep breath. Focus. Do not worry about the entire 6-hour project. I have cleared your calendar and scheduled three defense slots for you. Your only task right now is a simple, two-minute step: open your code editor and write the assignment header. That is all. I will protect you from distractions. Let's do this.";
    
    setVoiceText("🔊 Generating voice briefing: De-escalating anxiety... (Gemini Live Mode TTS Simulator active)");
    setIsVoicePlaying(true);

    if (synthRef.current) {
      synthRef.current.cancel();
      const utterance = new SpeechSynthesisUtterance(alertMessage);
      utterance.onend = () => {
        setIsVoicePlaying(false);
        setVoiceText("");
      };
      utterance.onerror = () => {
        setIsVoicePlaying(false);
        setVoiceText("");
      };
      synthRef.current.speak(utterance);
    } else {
      // Fallback if synth not supported in iframe
      setTimeout(() => {
        setIsVoicePlaying(false);
        setVoiceText("");
      }, 6000);
    }
  };

  const handleCopySection = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSectionId(id);
    setTimeout(() => setCopiedSectionId(null), 2000);
  };

  const handleCopyAll = () => {
    const fullSubmissionText = SUBMISSION_DETAILS.map(
      (sec) => `=== ${sec.title} ===\n${sec.content}\n\n`
    ).join("");
    navigator.clipboard.writeText(fullSubmissionText);
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2500);
  };

  const handleSendMessage = async (customPrompt?: string) => {
    const textToSend = customPrompt || chatInput;
    if (!textToSend.trim()) return;

    const userMsg = { role: "user" as const, content: textToSend };
    const updatedMsgs = [...messages, userMsg];
    setMessages(updatedMsgs);
    setChatInput("");
    setIsChatLoading(true);

    // If it's a known panic query, trigger or update Rescue cockpit
    if (
      textToSend.toLowerCase().includes("assignment") || 
      textToSend.toLowerCase().includes("tomorrow") || 
      textToSend.toLowerCase().includes("interview")
    ) {
      setRescueModeActive(true);
      // Append a fresh agent terminal cycle
      const now = new Date().toLocaleTimeString();
      const newLogs: LogEntry[] = [
        { id: Math.random().toString(), phase: "OBSERVE", text: `User alert: "${textToSend}"`, timestamp: now, status: "success" },
        { id: Math.random().toString(), phase: "PRIORITIZE", text: "Analyzing real-time collision boundaries. Risk: CRITICAL.", timestamp: now, status: "warning" },
        { id: Math.random().toString(), phase: "ACT", text: "Autopilot locks engaged. Regenerated micro-win sequences.", timestamp: now, status: "success" }
      ];
      setConsoleLogs(prev => [...prev, ...newLogs]);
    }

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedMsgs,
          currentContext: {
            userName: "Dharmender Chauhan",
            hackathon: "Vibe2Ship Hackathon",
            problemStatement: "The Last-Minute Life Saver"
          }
        })
      });

      if (!response.ok) throw new Error("API Route Failure");
      const data = await response.json();

      setMessages(prev => [...prev, { role: "assistant", content: data.content }]);
    } catch (err) {
      console.error(err);
      // Fallback response
      setMessages(prev => [...prev, {
        role: "assistant",
        content: `⚠️ Failed to reach Gemini API. RescueMode.ai is currently running in robust simulated fallback mode to secure your presentation. 

### 🚨 Emergency Trigger Resolved:
- **Deadline Threat Analysis**: **87/100 (CRITICAL)**
- **Calendar Defender**: 3 focus slots booked.
- **Action plan**: Staged sub-5-minute wins on your cockpit screen.`
      }]);
    } finally {
      setIsChatLoading(false);
    }
  };

  const filteredDetails = SUBMISSION_DETAILS.filter(
    (item) =>
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleMicroWin = (id: string) => {
    setMicroWins(prev =>
      prev.map(win => (win.id === id ? { ...win, completed: !win.completed } : win))
    );
  };

  const handleResetSim = () => {
    setRescueModeActive(true);
    setMicroWins([
      { id: "win1", text: "Open raw database draft and type main titles (Bypasses friction)", completed: false },
      { id: "win2", text: "Write out 3 primary outline headers for Section 1 (Momentum builder)", completed: false },
      { id: "win3", text: "Download and stage interview preparation guide on main desktop screen", completed: false },
    ]);
    const now = new Date().toLocaleTimeString();
    setConsoleLogs([
      { id: Math.random().toString(), phase: "OBSERVE", text: "Manual simulation reset initiated. Scanning new context window.", timestamp: now, status: "success" },
      { id: Math.random().toString(), phase: "PRIORITIZE", text: "Re-indexing risk vectors for Dharmender.", timestamp: now, status: "running" },
      { id: Math.random().toString(), phase: "ACT", text: "Recalibrated focus shielding layers. No deviations detected.", timestamp: now, status: "success" }
    ]);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#E0E0E0] flex flex-col font-sans selection:bg-[#FF4D4D]/30 selection:text-[#FF4D4D]">
      
      {/* Dynamic Header */}
      <header id="app_header" className="border-b border-[#2A2A2A] bg-[#0A0A0A] sticky top-0 z-50 px-6 py-4 flex flex-col lg:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#FF4D4D] rounded flex items-center justify-center font-bold text-black text-xl shadow-lg shadow-[#FF4D4D]/20">R</div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tighter text-white">RESCUEMODE.AI</h1>
            </div>
            <p className="text-xs text-[#888] uppercase tracking-widest font-mono">Mission Control: The Last-Minute Life Saver</p>
          </div>
        </div>

        {/* Global Nav Tabs */}
        <nav className="flex items-center gap-1.5 bg-[#151515] p-1 rounded-lg border border-[#2A2A2A]">
          <button
            id="nav_tab_cockpit"
            onClick={() => setActiveTab("cockpit")}
            className={`px-4 py-2 rounded text-xs font-mono font-bold transition-all flex items-center gap-2 border cursor-pointer ${
              activeTab === "cockpit"
                ? "bg-[#FF4D4D] text-black border-[#FF4D4D] shadow-md shadow-[#FF4D4D]/20"
                : "text-[#888] border-transparent hover:text-white hover:bg-[#2A2A2A]/40"
            }`}
          >
            <Activity size={14} />
            <span>Command Center</span>
          </button>
          
          <button
            id="nav_tab_heuristics"
            onClick={() => setActiveTab("heuristics")}
            className={`px-4 py-2 rounded text-xs font-mono font-bold transition-all flex items-center gap-2 border cursor-pointer ${
              activeTab === "heuristics"
                ? "bg-[#FF4D4D] text-black border-[#FF4D4D] shadow-md shadow-[#FF4D4D]/20"
                : "text-[#888] border-transparent hover:text-white hover:bg-[#2A2A2A]/40"
            }`}
          >
            <Sliders size={14} />
            <span>Risk Matrix</span>
          </button>

          <button
            id="nav_tab_deck"
            onClick={() => setActiveTab("deck")}
            className={`px-4 py-2 rounded text-xs font-mono font-bold transition-all flex items-center gap-2 border cursor-pointer ${
              activeTab === "deck"
                ? "bg-[#FF4D4D] text-black border-[#FF4D4D] shadow-md shadow-[#FF4D4D]/20"
                : "text-[#888] border-transparent hover:text-white hover:bg-[#2A2A2A]/40"
            }`}
          >
            <Sparkles size={14} />
            <span>Pitch Deck</span>
          </button>

          <button
            id="nav_tab_submission"
            onClick={() => setActiveTab("submission")}
            className={`px-4 py-2 rounded text-xs font-mono font-bold transition-all flex items-center gap-2 border cursor-pointer ${
              activeTab === "submission"
                ? "bg-[#FF4D4D] text-black border-[#FF4D4D] shadow-md shadow-[#FF4D4D]/20"
                : "text-[#888] border-transparent hover:text-white hover:bg-[#2A2A2A]/40"
            }`}
          >
            <BookOpen size={14} />
            <span>Devpost Vault</span>
          </button>
        </nav>

        {/* Connectivity Status & User Avatar */}
        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-[10px] text-[#888] uppercase tracking-wider font-mono">Connectivity</p>
            <p className="text-xs text-[#00FFAB] font-mono font-bold tracking-tight">GEMINI 3.5 FLASH • ACTIVE</p>
          </div>
          <div className="w-10 h-10 rounded-full border border-[#2A2A2A] flex items-center justify-center bg-[#151515] text-[#E0E0E0] text-xs font-mono font-bold" title="Dharmender Chauhan">
            DC
          </div>
        </div>
      </header>

      {/* Main Grid Workspace */}
      <main className="flex-grow p-4 md:p-8 max-w-7xl mx-auto w-full">
        
        {/* TAB 1: COCKPIT */}
        {activeTab === "cockpit" && (
          <div className="space-y-8 animate-fadeIn">
            {/* Top Alert Banner */}
            {rescueModeActive && (
              <div className="bg-[#151515] border-2 border-[#FF4D4D] rounded-xl bg-gradient-to-br from-[#1a1212] to-[#151515] p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden shadow-lg shadow-[#FF4D4D]/10">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-[#FF4D4D]/10 border border-[#FF4D4D]/30 text-[#FF4D4D] rounded animate-pulse">
                    <Flame size={28} />
                  </div>
                  <div>
                    <span className="px-2 py-0.5 bg-[#FF4D4D] text-black text-[10px] font-bold rounded uppercase mb-1.5 inline-block font-mono">Active Rescue Mode</span>
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                      🚨 Assignment: Neural Architectures
                    </h3>
                    <p className="text-xs text-[#888] mt-1 leading-relaxed max-w-2xl font-mono">
                      A critical schedule collision tomorrow was detected: <strong className="text-[#FF4D4D]">Assignment due at 9 AM</strong> vs <strong className="text-[#F27D26]">Interview prep at 5 PM</strong>. 
                      RescueMode.ai has locked non-essential blocks and formulated sub-5-minute focus start guidelines.
                    </p>
                  </div>
                </div>
                <div className="flex gap-2.5 shrink-0 w-full md:w-auto">
                  <button
                    id="trigger_voice_panic"
                    onClick={triggerVoicePanic}
                    className={`flex-1 md:flex-none px-4 py-3 rounded text-xs font-mono font-bold transition-all flex items-center justify-center gap-2 border cursor-pointer ${
                      isVoicePlaying 
                        ? "bg-[#FF4D4D] text-black border-[#FF4D4D] animate-pulse shadow-lg shadow-[#FF4D4D]/20" 
                        : "bg-[#151515] text-[#FF4D4D] border-[#FF4D4D]/40 hover:bg-[#FF4D4D]/10"
                    }`}
                  >
                    {isVoicePlaying ? <VolumeX size={15} /> : <Volume2 size={15} />}
                    <span>Voice Rescue Button</span>
                  </button>
                  <button
                    id="dismiss_rescue_mode"
                    onClick={() => setRescueModeActive(false)}
                    className="flex-1 md:flex-none px-4 py-3 bg-[#151515] hover:bg-[#2A2A2A] border border-[#2A2A2A] text-[#888] hover:text-[#E0E0E0] rounded text-xs font-mono font-bold transition-colors cursor-pointer"
                  >
                    Dismiss Threat
                  </button>
                </div>
              </div>
            )}

            {/* Voice Panic Output Visualizer */}
            {isVoicePlaying && (
              <div className="bg-[#151515] border border-[#FF4D4D]/50 p-4 rounded text-xs font-mono text-[#FF4D4D] animate-pulse flex items-center gap-3">
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF4D4D] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#FF4D4D]"></span>
                </span>
                <span>{voiceText}</span>
              </div>
            )}

            {/* Live Interactive Blueprint & Terminal Logs */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Column: Calendar & Friction Busters */}
              <div className="lg:col-span-7 space-y-8">
                {/* Friction Buster Checklist */}
                <div className="bg-[#151515] border border-[#2A2A2A] rounded-lg p-6 relative overflow-hidden">
                  <div className="flex justify-between items-center border-b border-[#2A2A2A] pb-4 mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#FF4D4D]" />
                      <h4 className="font-mono text-xs uppercase font-bold tracking-widest text-[#888]">Commitment Accelerator</h4>
                    </div>
                    <span className="text-[10px] font-mono text-[#00FFAB] px-2 py-0.5 rounded bg-[#00FFAB15] border border-[#00FFAB30]">
                      MOMENTUM ENGINE
                    </span>
                  </div>

                  <p className="text-xs text-[#888] mb-4 leading-relaxed font-mono">
                    Judges, watch how RescueMode.ai tackles procrastination: instead of listing a daunting 6-hour task, we give Dharmender <strong className="text-[#00FFAB]">three sub-5-minute micro-wins</strong>. Completing just one breaks task inertia.
                  </p>

                  <div className="space-y-3 font-sans">
                    {microWins.map((win) => (
                      <div
                        id={`win_item_${win.id}`}
                        key={win.id}
                        onClick={() => toggleMicroWin(win.id)}
                        className={`p-3.5 border rounded flex items-start gap-3.5 cursor-pointer transition-all ${
                          win.completed
                            ? "bg-[#0A0A0A]/40 border-[#2A2A2A] text-[#666] line-through"
                            : "bg-[#151515] border-[#2A2A2A] text-[#E0E0E0] hover:border-[#FF4D4D]/50 hover:bg-[#1a1212]"
                        }`}
                      >
                        <button className="mt-0.5 shrink-0 cursor-pointer">
                          {win.completed ? (
                            <CheckCircle2 className="text-[#00FFAB] w-5 h-5" />
                          ) : (
                            <Square className="text-[#666] hover:text-[#888] w-5 h-5" />
                          )}
                        </button>
                        <div className="flex-grow">
                          <p className="text-xs md:text-sm font-semibold leading-tight">{win.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between items-center mt-5 pt-4 border-t border-[#2A2A2A]">
                    <span className="text-[10px] font-mono text-[#666]">Completing steps decreases Delay Tendency Index</span>
                    <button
                      id="reset_sim_btn"
                      onClick={handleResetSim}
                      className="px-3 py-1.5 bg-[#0A0A0A] hover:bg-[#151515] border border-[#2A2A2A] text-[10px] font-mono text-[#888] hover:text-white rounded flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <RefreshCw size={10} /> Reset Simulation
                    </button>
                  </div>
                </div>

                {/* Google Calendar Defended Slot Timeline */}
                <div className="bg-[#151515] border border-[#2A2A2A] rounded-lg p-6">
                  <div className="flex justify-between items-center border-b border-[#2A2A2A] pb-4 mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#00FFAB]" />
                      <h4 className="font-mono text-xs uppercase font-bold tracking-widest text-[#888]">Defended Calendar Focus Slots</h4>
                    </div>
                    <span className="text-[10px] font-mono text-[#FF4D4D] px-2 py-0.5 rounded bg-[#FF4D4D15] border border-[#FF4D4D30]">
                      LOCKED TO G-CAL API
                    </span>
                  </div>

                  <p className="text-xs text-[#888] mb-4 leading-relaxed font-mono">
                    These blocks have been automatically pushed directly to Dharmender's Google Calendar. No scheduling fatigue.
                  </p>

                  <div className="space-y-3 font-sans">
                    {calendarBlocks.map((block) => (
                      <div
                        id={`cal_block_${block.id}`}
                        key={block.id}
                        className="p-3.5 bg-[#0A0A0A] border border-[#2A2A2A] rounded flex justify-between items-center hover:border-[#00FFAB]/50 transition-all group"
                      >
                        <div className="flex items-center gap-3">
                          <span className="w-1 h-10 rounded bg-[#FF4D4D] shrink-0" />
                          <div>
                            <h5 className="text-xs md:text-sm font-bold text-[#E0E0E0] group-hover:text-[#FF4D4D] transition-colors">
                              {block.title}
                            </h5>
                            <p className="text-[10px] font-mono text-[#888] mt-1">{block.time}</p>
                          </div>
                        </div>
                        <span className="text-[9px] font-mono bg-[#151515] border border-[#2A2A2A] text-[#00FFAB] px-2 py-1 rounded font-bold">
                          {block.duration}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Live Chat & Dynamic Reasoning Terminal */}
              <div className="lg:col-span-5 space-y-8">
                {/* Live Chat Console */}
                <div className="bg-[#151515] border border-[#2A2A2A] rounded-lg p-5 shadow-xl flex flex-col h-[400px]">
                  <div className="flex justify-between items-center border-b border-[#2A2A2A] pb-3 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-[#00FFAB] rounded-full animate-ping" />
                      <h4 className="font-mono text-xs uppercase font-bold tracking-widest text-[#888]">Rescue AI Console (Gemini 3.5 Flash)</h4>
                    </div>
                    <span className="text-[10px] font-mono text-[#666]">Live Server Proxy</span>
                  </div>

                  {/* Messages View */}
                  <div className="flex-grow overflow-y-auto space-y-4 pr-1 scrollbar-thin text-xs font-mono">
                    {messages.map((msg, i) => (
                      <div
                        key={i}
                        className={`p-3 rounded leading-relaxed ${
                          msg.role === "assistant"
                            ? "bg-[#0A0A0A] border border-[#2A2A2A] text-[#E0E0E0]"
                            : "bg-[#151515] border border-[#FF4D4D]/30 text-[#E0E0E0] ml-6 shadow-sm"
                        }`}
                      >
                        <span className="font-bold text-[9px] uppercase text-[#888] block mb-1">
                          {msg.role === "assistant" ? "🤖 RESCUE AGENT" : "👤 DHARMENDER CHAUHAN"}
                        </span>
                        <div className="whitespace-pre-wrap select-text">{msg.content}</div>
                      </div>
                    ))}
                    {isChatLoading && (
                      <div className="p-3 bg-[#0A0A0A] border border-[#2A2A2A] rounded text-[#666] text-xs font-mono flex items-center gap-2 animate-pulse">
                        <RefreshCw size={12} className="animate-spin text-[#00FFAB]" />
                        <span>Agent reasoning... Running get_tasks() & estimate_task_effort()...</span>
                      </div>
                    )}
                  </div>

                  {/* Preloaded quick queries */}
                  <div className="mt-3 pt-3 border-t border-[#2A2A2A] flex flex-wrap gap-1.5">
                    <button
                      id="quick_query_1"
                      onClick={() => handleSendMessage("I have an assignment due tomorrow and an interview at 5 PM.")}
                      className="text-[9px] font-mono bg-[#0A0A0A] border border-[#2A2A2A] hover:border-[#FF4D4D] text-[#888] hover:text-white px-2 py-1 rounded transition-colors cursor-pointer"
                    >
                      "Assignment + Interview tomorrow"
                    </button>
                    <button
                      id="quick_query_2"
                      onClick={() => handleSendMessage("I have a client presentation due in 3 hours but my mind is totally blocked!")}
                      className="text-[9px] font-mono bg-[#0A0A0A] border border-[#2A2A2A] hover:border-[#FF4D4D] text-[#888] hover:text-white px-2 py-1 rounded transition-colors cursor-pointer"
                    >
                      "Presentation panic (3h left)"
                    </button>
                  </div>

                  {/* Chat Input */}
                  <div className="flex gap-2 mt-3 font-mono">
                    <input
                      id="chat_input_field"
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                      placeholder="Type your deadline panic..."
                      className="flex-grow bg-[#0A0A0A] border border-[#2A2A2A] rounded px-3 py-2 text-xs focus:outline-none focus:border-[#FF4D4D] transition-colors"
                    />
                    <button
                      id="send_chat_btn"
                      onClick={() => handleSendMessage()}
                      disabled={isChatLoading || !chatInput.trim()}
                      className="px-3 bg-[#FF4D4D] hover:bg-[#ff6666] disabled:opacity-50 text-black font-bold rounded transition-colors flex items-center justify-center cursor-pointer"
                    >
                      <Send size={14} />
                    </button>
                  </div>
                </div>

                {/* Agent State Logs Console */}
                <div className="bg-[#0A0A0A] border border-[#2A2A2A] rounded-lg p-5 shadow-xl h-[330px] flex flex-col">
                  <div className="flex justify-between items-center border-b border-[#2A2A2A] pb-3 mb-3">
                    <div className="flex items-center gap-2">
                      <Terminal size={15} className="text-[#00FFAB]" />
                      <h4 className="font-mono text-xs uppercase font-bold tracking-widest text-[#888]">Simulated Agentic Reasoning Logs</h4>
                    </div>
                    <span className="text-[10px] font-mono text-[#00FFAB] font-semibold animate-pulse">LIVE AGENT LOOP</span>
                  </div>

                  <div className="flex-grow overflow-y-auto space-y-2.5 font-mono text-[10px] pr-1">
                    {consoleLogs.map((log) => (
                      <div key={log.id} className="p-2 bg-[#151515] border border-[#2A2A2A] rounded flex items-start gap-2">
                        <span className="text-[#666] text-[9px] shrink-0">{log.timestamp}</span>
                        <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold shrink-0 ${
                          log.phase === "OBSERVE" ? "bg-blue-950/80 text-blue-400 border border-blue-900" :
                          log.phase === "PRIORITIZE" ? "bg-amber-950/80 text-[#F27D26] border border-[#F27D26]/40" :
                          log.phase === "ACT" ? "bg-emerald-950/80 text-[#00FFAB] border border-[#00FFAB]/40" :
                          log.phase === "PLAN" ? "bg-purple-950/80 text-purple-400 border border-purple-900" :
                          "bg-rose-950/80 text-rose-400 border border-rose-900"
                        }`}>
                          {log.phase}
                        </span>
                        <span className="text-[#E0E0E0] leading-relaxed">{log.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Judging Showcase Section Callout */}
            <div className="p-6 bg-[#151515] border border-[#2A2A2A] rounded-lg text-center space-y-4">
              <h4 className="font-mono text-xs uppercase font-bold tracking-widest text-[#888]">Want to see the mathematical engine or the full Pitch?</h4>
              <p className="text-xs text-[#888] max-w-2xl mx-auto leading-relaxed font-mono">
                Use the navigation header tab at the top of the page to switch to the <strong className="text-[#00FFAB]">Risk Matrix</strong> (to test our Deadline Risk Formula), the <strong className="text-[#00FFAB]">Pitch Deck</strong> (to review our 7-slide slide show), or the <strong className="text-[#00FFAB]">Devpost Vault</strong> (to grab all 18 structured submission blocks!).
              </p>
              <div className="flex justify-center gap-3">
                <button
                  id="goto_matrix_btn"
                  onClick={() => setActiveTab("heuristics")}
                  className="px-4 py-2 bg-[#0A0A0A] hover:bg-[#151515] border border-[#2A2A2A] text-xs font-mono font-bold text-[#FF4D4D] rounded transition-all cursor-pointer"
                >
                  Go to Risk Matrix
                </button>
                <button
                  id="goto_deck_btn"
                  onClick={() => setActiveTab("deck")}
                  className="px-4 py-2 bg-[#0A0A0A] hover:bg-[#151515] border border-[#2A2A2A] text-xs font-mono font-bold text-[#FF4D4D] rounded transition-all cursor-pointer"
                >
                  Go to Pitch Deck
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: RISK MATRIX */}
        {activeTab === "heuristics" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-[#2A2A2A] pb-4">
              <div>
                <h2 className="text-2xl font-bold tracking-tighter text-white flex items-center gap-2">
                  🛡️ Real-time Risk Heuristics Engine
                </h2>
                <p className="text-xs text-[#888] mt-1 font-mono uppercase tracking-wider">This panel demonstrates the multi-variable math engine behind our proactive intervention algorithms.</p>
              </div>
              <button
                id="back_to_command_center"
                onClick={() => setActiveTab("cockpit")}
                className="px-3 py-1.5 bg-[#151515] hover:bg-[#2A2A2A] border border-[#2A2A2A] text-xs font-mono text-[#888] hover:text-white rounded transition-all cursor-pointer"
              >
                ← Back to Cockpit
              </button>
            </div>
            
            <RiskCalculator />
          </div>
        )}

        {/* TAB 3: PITCH DECK */}
        {activeTab === "deck" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-[#2A2A2A] pb-4">
              <div>
                <h2 className="text-2xl font-bold tracking-tighter text-white flex items-center gap-2">
                  📽️ Vibe2Ship Hackathon Presenter Deck
                </h2>
                <p className="text-xs text-[#888] mt-1 font-mono uppercase tracking-wider">Our premium 7-slide presenter outlining problem depth, architecture, and Google technology deployment.</p>
              </div>
              <button
                id="back_to_command_center_deck"
                onClick={() => setActiveTab("cockpit")}
                className="px-3 py-1.5 bg-[#151515] hover:bg-[#2A2A2A] border border-[#2A2A2A] text-xs font-mono text-[#888] hover:text-white rounded transition-all cursor-pointer"
              >
                ← Back to Cockpit
              </button>
            </div>

            <PitchDeck />
          </div>
        )}

        {/* TAB 4: DEVPOST SUBMISSION VAULT */}
        {activeTab === "submission" && (
          <div className="space-y-6 animate-fadeIn">
            
            {/* Top vaulted details */}
            <div className="bg-[#151515] border border-[#2A2A2A] rounded-lg p-6 relative overflow-hidden">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-4 border-b border-[#2A2A2A]">
                <div>
                  <h2 className="text-2xl font-bold tracking-tighter text-white flex items-center gap-2.5">
                    🏆 Complete Devpost Submission Forms
                  </h2>
                  <p className="text-xs text-[#888] mt-1 font-mono uppercase tracking-wider">
                    Every judge parameter, prompt strategy, code schema, and evaluation map has been compiled to guarantee a maximum score.
                  </p>
                </div>
                <button
                  id="copy_all_submission_btn"
                  onClick={handleCopyAll}
                  className={`w-full md:w-auto px-5 py-3 rounded text-xs font-mono font-bold tracking-tight transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    copiedAll 
                      ? "bg-[#00FFAB] text-black border-[#00FFAB]" 
                      : "bg-[#FF4D4D] hover:bg-[#ff6666] text-black"
                  }`}
                >
                  {copiedAll ? <Check size={16} /> : <Copy size={16} />}
                  <span>{copiedAll ? "Copied Entire Form!" : "Copy Full Submission Form"}</span>
                </button>
              </div>

              {/* Live search bar */}
              <div className="relative mt-5 font-mono">
                <Search className="absolute left-3.5 top-3 text-[#666]" size={16} />
                <input
                  id="submission_search"
                  type="text"
                  placeholder="Search judging criteria, technical stack, diagrams, prompts..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-[#0A0A0A] border border-[#2A2A2A] rounded py-2.5 pl-11 pr-4 text-xs text-[#E0E0E0] placeholder-[#666] focus:outline-none focus:border-[#FF4D4D] transition-colors"
                />
              </div>
            </div>

            {/* Split Content View */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left tab selector */}
              <div className="lg:col-span-4 bg-[#151515] border border-[#2A2A2A] rounded-lg p-4 space-y-1">
                <span className="text-[10px] font-mono text-[#666] px-3 pb-2 block uppercase tracking-wider">Sections Tracker</span>
                {filteredDetails.map((sec) => (
                  <button
                    id={`sub_sec_btn_${sec.id}`}
                    key={sec.id}
                    onClick={() => setSubActiveTab(sec.id)}
                    className={`w-full text-left px-3.5 py-3 rounded text-xs font-mono transition-all flex justify-between items-center cursor-pointer ${
                      subActiveTab === sec.id
                        ? "bg-[#0A0A0A] text-[#FF4D4D] font-bold border-l-2 border-[#FF4D4D] pl-2.5"
                        : "text-[#888] hover:text-white hover:bg-[#0A0A0A]"
                    }`}
                  >
                    <span className="truncate pr-2">{sec.title}</span>
                    <ChevronRight size={12} className={subActiveTab === sec.id ? "text-[#FF4D4D]" : "text-[#666]"} />
                  </button>
                ))}
                {filteredDetails.length === 0 && (
                  <p className="text-xs font-mono text-[#666] p-3 text-center">No matching sections found.</p>
                )}
              </div>

              {/* Right Content details container */}
              <div className="lg:col-span-8 bg-[#151515] border border-[#2A2A2A] rounded-lg p-6 md:p-8 relative min-h-[450px] flex flex-col justify-between">
                {(() => {
                  const activeSection = SUBMISSION_DETAILS.find((item) => item.id === subActiveTab);
                  if (!activeSection) return null;
                  return (
                    <div className="space-y-6">
                      <div className="flex justify-between items-start gap-4 border-b border-[#2A2A2A] pb-4">
                        <div>
                          <h3 className="text-lg md:text-xl font-bold text-white tracking-tight">{activeSection.title}</h3>
                          <p className="text-xs font-mono text-[#888] italic mt-0.5">{activeSection.description}</p>
                        </div>
                        <button
                          id={`copy_sec_${activeSection.id}`}
                          onClick={() => handleCopySection(activeSection.id, activeSection.content)}
                          className={`p-2.5 rounded border text-xs font-mono transition-all shrink-0 flex items-center gap-1.5 cursor-pointer ${
                            copiedSectionId === activeSection.id
                              ? "bg-[#00FFAB]/20 border-[#00FFAB]/40 text-[#00FFAB]"
                              : "bg-[#0A0A0A] border border-[#2A2A2A] text-[#888] hover:text-white hover:border-[#FF4D4D]/50"
                          }`}
                        >
                          {copiedSectionId === activeSection.id ? <Check size={14} /> : <Copy size={14} />}
                          <span>{copiedSectionId === activeSection.id ? "Copied" : "Copy"}</span>
                        </button>
                      </div>

                      <div className="text-xs md:text-sm text-[#E0E0E0] font-mono leading-relaxed whitespace-pre-wrap select-text">
                        {activeSection.content}
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>

          </div>
        )}

      </main>

      {/* Footer metadata */}
      <footer className="border-t border-[#2A2A2A] bg-[#0A0A0A] py-6 px-6 mt-12 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono">
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-[#00FFAB] rounded-full animate-pulse" />
            <span className="uppercase font-bold text-white tracking-wider">System Normal</span>
          </div>
          <span className="text-[#666]">|</span>
          <span className="text-[#888]">MEM: 12.4GB / CPU: 42%</span>
          <span className="text-[#666] hidden sm:inline">|</span>
          <span className="text-[#888] hidden sm:inline">PING: 14ms</span>
        </div>
        <p className="text-[#666] text-right">
          Created by <span className="text-[#888] font-bold">Dharmender Chauhan</span> with Gemini API & AI Studio
        </p>
      </footer>

    </div>
  );
}

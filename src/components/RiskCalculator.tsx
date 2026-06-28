import React, { useState, useEffect } from "react";
import { AlertTriangle, ShieldCheck, Play, Sparkles, CheckCircle2, Sliders, Layers, Calendar, Zap, AlertCircle } from "lucide-react";

interface FormulaFactors {
  timeLeftHrs: number;
  estimatedEffortHrs: number;
  importanceRating: number;
  userDelayIndex: number;
  calendarDensity: number;
  dependencyDepth: number;
}

export default function RiskCalculator() {
  const [factors, setFactors] = useState<FormulaFactors>({
    timeLeftHrs: 14,
    estimatedEffortHrs: 4,
    importanceRating: 9,
    userDelayIndex: 7,
    calendarDensity: 65,
    dependencyDepth: 2,
  });

  const [score, setScore] = useState<number>(0);
  const [riskCategory, setRiskCategory] = useState<"Low" | "Medium" | "High" | "Critical">("Low");

  useEffect(() => {
    // Advanced Deadline Risk Score Formula (0 - 100)
    // 1. Time-to-Effort ratio factor (Maximum impact when time left is small and effort is high)
    const ratio = factors.estimatedEffortHrs / Math.max(0.5, factors.timeLeftHrs);
    const timeEffortFactor = Math.min(100, Math.round(ratio * 80));

    // 2. Importance rating component (0 - 10) -> scaled to 100
    const importanceFactor = factors.importanceRating * 10;

    // 3. User Delay Index component (0 - 10) -> scaled to 100 (represents historical resistance)
    const delayFactor = factors.userDelayIndex * 10;

    // 4. Calendar Density component (0 - 100%) -> represent lack of calendar availability
    const densityFactor = factors.calendarDensity;

    // 5. Dependency Depth component (0 - 5) -> blocked paths
    const dependencyFactor = Math.min(100, factors.dependencyDepth * 20);

    // Multi-variable Weighted Formula:
    // 35% Time/Effort Proximity, 20% Importance, 15% Delay History, 15% Calendar Congestion, 15% Upstream Dependencies
    const calculatedScore = Math.min(
      100,
      Math.round(
        timeEffortFactor * 0.35 +
        importanceFactor * 0.20 +
        delayFactor * 0.15 +
        densityFactor * 0.15 +
        dependencyFactor * 0.15
      )
    );

    setScore(calculatedScore);

    if (calculatedScore < 40) {
      setRiskCategory("Low");
    } else if (calculatedScore < 65) {
      setRiskCategory("Medium");
    } else if (calculatedScore < 85) {
      setRiskCategory("High");
    } else {
      setRiskCategory("Critical");
    }
  }, [factors]);

  const getRiskStyles = () => {
    switch (riskCategory) {
      case "Low":
        return {
          bg: "bg-[#0A0A0A]/60 border-[#2A2A2A] text-[#00FFAB]",
          progress: "bg-[#00FFAB]",
          glow: "shadow-[#00FFAB]/10",
          badge: "bg-[#00FFAB]/10 text-[#00FFAB] border-[#00FFAB]/20",
          icon: <ShieldCheck className="text-[#00FFAB]" size={24} />
        };
      case "Medium":
        return {
          bg: "bg-[#0A0A0A]/60 border-[#2A2A2A] text-[#FF9F1C]",
          progress: "bg-[#FF9F1C]",
          glow: "shadow-[#FF9F1C]/10",
          badge: "bg-[#FF9F1C]/10 text-[#FF9F1C] border-[#FF9F1C]/20",
          icon: <AlertCircle className="text-[#FF9F1C]" size={24} />
        };
      case "High":
        return {
          bg: "bg-[#0A0A0A]/60 border-[#2A2A2A] text-[#F27D26]",
          progress: "bg-[#F27D26]",
          glow: "shadow-[#F27D26]/10",
          badge: "bg-[#F27D26]/10 text-[#F27D26] border-[#F27D26]/20",
          icon: <AlertTriangle className="text-[#F27D26]" size={24} />
        };
      case "Critical":
        return {
          bg: "bg-[#1a1212] border-[#FF4D4D]/40 text-[#FF4D4D]",
          progress: "bg-gradient-to-r from-[#FF4D4D] to-[#FF9F1C] animate-pulse",
          glow: "shadow-[#FF4D4D]/20 animate-pulse",
          badge: "bg-[#FF4D4D]/20 text-[#FF4D4D] border-[#FF4D4D]/30 animate-pulse",
          icon: <AlertTriangle className="text-[#FF4D4D] animate-bounce" size={24} />
        };
    }
  };

  const riskStyles = getRiskStyles();

  // Generates real-time custom micro-wins based on active factors
  const getSimulatedNudgesAndWins = () => {
    if (riskCategory === "Critical") {
      return [
        { title: "Immediate Micro-Win (Start Now)", desc: "Open the raw document, write the submission title, and outline the top 3 bullet points to bypass task inertia.", time: "2 Mins" },
        { title: "Schedule Auto-Lock", desc: "Lock out immediate 2-hour Deep Work Focus block on your Google Calendar starting in 15 minutes.", time: "1 Min" },
        { title: "High-Accountability Nudges", desc: "Automate SMS nudges to send reminders to yourself every 15 minutes if mouse inactivity is detected.", time: "Instant" }
      ];
    } else if (riskCategory === "High") {
      return [
        { title: "Task Friction Buster", desc: "Pull up the reference material and place it on your main desktop monitor to eliminate search-overhead.", time: "3 Mins" },
        { title: "Focus Blocking", desc: "Book a 90-minute slot on your calendar today before meetings start.", time: "1 Min" },
        { title: "Silent Mode Trigger", desc: "Minimize Slack, Discord, and Outlook notifications on all local workspace devices.", time: "30 Secs" }
      ];
    } else if (riskCategory === "Medium") {
      return [
        { title: "Proactive Setup", desc: "Brainstorm a rough 5-bullet conceptual outline for the project milestone.", time: "5 Mins" },
        { title: "Early Shield Block", desc: "Carve out an optional 1-hour block tomorrow to secure buffer margins.", time: "2 Mins" }
      ];
    } else {
      return [
        { title: "Calm Trajectory Shield", desc: "Everything is tracking perfectly. Do a quick progress review before logging off.", time: "5 Mins" }
      ];
    }
  };

  return (
    <div id="risk_calculator_root" className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-[#151515] border border-[#2A2A2A] p-6 rounded-lg text-[#E0E0E0] shadow-xl relative overflow-hidden">
      {/* Factors Sliders Panel */}
      <div className="lg:col-span-7 space-y-6">
        <div className="flex items-center gap-2.5 border-b border-[#2A2A2A] pb-4">
          <div className="w-2.5 h-2.5 rounded-full bg-[#FF4D4D]" />
          <div>
            <h3 className="font-mono text-sm uppercase font-bold tracking-widest text-[#888]">Heuristic Risk Matrix</h3>
            <p className="text-xs text-[#666] font-mono">Tweak real-world variables to simulate how the agentic risk assessor reacts.</p>
          </div>
        </div>

        <div className="space-y-4 font-mono">
          {/* Factor 1: Time Left */}
          <div>
            <div className="flex justify-between text-xs mb-1.5 text-[#888]">
              <span className="flex items-center gap-1"><Calendar size={12} className="text-[#666]" /> Time Remaining (Hours)</span>
              <span className="font-bold text-[#00FFAB]">{factors.timeLeftHrs} hrs</span>
            </div>
            <input
              type="range"
              min="1"
              max="168"
              value={factors.timeLeftHrs}
              onChange={(e) => setFactors({ ...factors, timeLeftHrs: Number(e.target.value) })}
              className="w-full accent-[#00FFAB] h-1.5 bg-[#0A0A0A] border border-[#2A2A2A] rounded cursor-pointer"
            />
          </div>

          {/* Factor 2: Estimated Effort */}
          <div>
            <div className="flex justify-between text-xs mb-1.5 text-[#888]">
              <span className="flex items-center gap-1"><Zap size={12} className="text-[#FF9F1C]" /> Estimated Effort (Hours)</span>
              <span className="font-bold text-[#FF9F1C]">{factors.estimatedEffortHrs} hrs</span>
            </div>
            <input
              type="range"
              min="1"
              max="40"
              value={factors.estimatedEffortHrs}
              onChange={(e) => setFactors({ ...factors, estimatedEffortHrs: Number(e.target.value) })}
              className="w-full accent-[#FF9F1C] h-1.5 bg-[#0A0A0A] border border-[#2A2A2A] rounded cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Factor 3: Importance Rating */}
            <div>
              <div className="flex justify-between text-xs mb-1.5 text-[#888]">
                <span>Importance (1 - 10)</span>
                <span className="font-bold text-[#FF4D4D]">{factors.importanceRating}/10</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={factors.importanceRating}
                onChange={(e) => setFactors({ ...factors, importanceRating: Number(e.target.value) })}
                className="w-full accent-[#FF4D4D] h-1.5 bg-[#0A0A0A] border border-[#2A2A2A] rounded cursor-pointer"
              />
            </div>

            {/* Factor 4: Historical Delay Index */}
            <div>
              <div className="flex justify-between text-xs mb-1.5 text-[#888]">
                <span>Delay Tendency Index</span>
                <span className="font-bold text-[#F27D26]">{factors.userDelayIndex}/10</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={factors.userDelayIndex}
                onChange={(e) => setFactors({ ...factors, userDelayIndex: Number(e.target.value) })}
                className="w-full accent-[#F27D26] h-1.5 bg-[#0A0A0A] border border-[#2A2A2A] rounded cursor-pointer"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Factor 5: Calendar Density */}
            <div>
              <div className="flex justify-between text-xs mb-1.5 text-[#888]">
                <span>Calendar Density (Next 24h)</span>
                <span className="font-bold text-[#00FFAB]">{factors.calendarDensity}% Busy</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={factors.calendarDensity}
                onChange={(e) => setFactors({ ...factors, calendarDensity: Number(e.target.value) })}
                className="w-full accent-[#00FFAB] h-1.5 bg-[#0A0A0A] border border-[#2A2A2A] rounded cursor-pointer"
              />
            </div>

            {/* Factor 6: Upstream Dependencies */}
            <div>
              <div className="flex justify-between text-xs mb-1.5 text-[#888]">
                <span className="flex items-center gap-1"><Layers size={12} className="text-[#666]" /> Blocker Dependencies</span>
                <span className="font-bold text-purple-400">{factors.dependencyDepth} Blockers</span>
              </div>
              <input
                type="range"
                min="0"
                max="5"
                value={factors.dependencyDepth}
                onChange={(e) => setFactors({ ...factors, dependencyDepth: Number(e.target.value) })}
                className="w-full accent-purple-500 h-1.5 bg-[#0A0A0A] border border-[#2A2A2A] rounded cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Mathematical Explanation */}
        <div className="p-3 bg-[#0A0A0A] border border-[#2A2A2A] rounded">
          <p className="text-[11px] font-mono text-[#888] leading-relaxed">
            <span className="text-[#00FFAB] font-bold">RescueMode.ai Proprietary Formula:</span>
            <br />
            RiskScore = <span className="text-[#00FFAB]">35%</span> * (Effort/Time Ratio) + <span className="text-[#FF4D4D]">20%</span> * Importance + <span className="text-[#F27D26]">15%</span> * DelayIndex + <span className="text-[#00FFAB]">15%</span> * CalendarDensity + <span className="text-purple-400">15%</span> * DependencyDepth
          </p>
        </div>
      </div>

      {/* Score Output & Staged Action Panel */}
      <div className="lg:col-span-5 flex flex-col justify-between">
        {/* Visual Gauge */}
        <div className={`p-6 border rounded ${riskStyles.bg} shadow-lg ${riskStyles.glow} transition-all duration-300 relative overflow-hidden`}>
          <div className="flex justify-between items-start mb-4">
            <div>
              <span className="text-[10px] font-mono tracking-wider uppercase opacity-60">Calculated Risk State</span>
              <h4 className="text-2xl font-black font-mono tracking-tight uppercase mt-0.5">{riskCategory}</h4>
            </div>
            {riskStyles.icon}
          </div>

          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-5xl font-black font-mono tracking-tighter">{score}</span>
            <span className="text-sm font-mono opacity-60">/ 100</span>
          </div>

          {/* Progress bar */}
          <div className="h-3 w-full bg-[#0A0A0A] border border-[#2A2A2A] rounded overflow-hidden">
            <div className={`h-full ${riskStyles.progress} transition-all duration-500`} style={{ width: `${score}%` }} />
          </div>

          <p className="text-xs font-mono mt-3 leading-relaxed opacity-90">
            {riskCategory === "Critical" && "🚨 Active Rescue Mode is enforced. Calendar schedule overrides have been triggered and high-density alerts are primed."}
            {riskCategory === "High" && "⚠️ Action buffers are compressed. Task requires immediate active focus blocks to prevent deadline slide."}
            {riskCategory === "Medium" && "📝 Warning threshold reached. Schedule early focus slots to buffer against delay patterns."}
            {riskCategory === "Low" && "✅ Healthy schedule trajectory. System is in continuous background monitoring mode."}
          </p>
        </div>

        {/* Dynamic Action Plan */}
        <div className="mt-4 flex-1 flex flex-col justify-end">
          <span className="text-[10px] font-mono text-[#666] mb-2 block uppercase tracking-wider">Dynamic Agent Rescue Runway:</span>
          <div className="space-y-2">
            {getSimulatedNudgesAndWins().map((item, i) => (
              <div key={i} className="flex justify-between items-center p-2.5 bg-[#0A0A0A] border border-[#2A2A2A] rounded hover:border-[#FF4D4D]/50 transition-colors">
                <div className="flex items-start gap-2.5 pr-2">
                  <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${riskCategory === "Critical" ? "text-[#FF4D4D]" : "text-[#00FFAB]"}`} />
                  <div>
                    <h5 className="text-xs font-bold text-[#E0E0E0] font-mono leading-tight">{item.title}</h5>
                    <p className="text-[11px] font-mono text-[#888] mt-0.5 leading-snug">{item.desc}</p>
                  </div>
                </div>
                <span className="text-[9px] shrink-0 font-mono bg-[#151515] border border-[#2A2A2A] text-[#888] px-2 py-0.5 rounded font-medium">
                  {item.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

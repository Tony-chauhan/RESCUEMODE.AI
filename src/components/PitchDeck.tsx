import React, { useState, useEffect } from "react";
import { PITCH_DECK_SLIDES } from "../data/pitchDeck";
import { 
  ChevronLeft, 
  ChevronRight, 
  Play, 
  Pause, 
  Skull, 
  Lightbulb, 
  ShieldAlert, 
  RotateCw, 
  Cpu, 
  TrendingUp,
  Award,
  Sparkles
} from "lucide-react";

// Helper to map icon names to Lucide icon components
const IconMap: { [key: string]: React.ComponentType<any> } = {
  Skull,
  Lightbulb,
  ShieldAlert,
  RotateCw,
  Cpu,
  Play,
  TrendingUp,
};

export default function PitchDeck() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % PITCH_DECK_SLIDES.length);
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % PITCH_DECK_SLIDES.length);
    setIsPlaying(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + PITCH_DECK_SLIDES.length) % PITCH_DECK_SLIDES.length);
    setIsPlaying(false);
  };

  const activeSlide = PITCH_DECK_SLIDES[currentSlide];
  const ActiveIcon = IconMap[activeSlide.icon] || Sparkles;

  return (
    <div id="pitch_deck_root" className="bg-[#151515] border border-[#2A2A2A] rounded-lg p-6 md:p-8 text-white relative shadow-2xl overflow-hidden">
      {/* Top Slide Meta */}
      <div className="flex justify-between items-center mb-6 md:mb-8 border-b border-[#2A2A2A] pb-4">
        <div>
          <span className="text-xs font-mono px-3 py-1 bg-[#0A0A0A] border border-[#2A2A2A] rounded text-[#888]">
            Slide {currentSlide + 1} of {PITCH_DECK_SLIDES.length}
          </span>
          <span className="ml-2 text-xs font-mono text-[#00FFAB] font-semibold animate-pulse">
            VIBE2SHIP SUBMISSION
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button
            id="play_pause_btn"
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-2 hover:bg-[#0A0A0A] rounded text-[#888] hover:text-white transition-colors cursor-pointer"
            title={isPlaying ? "Pause autoplay" : "Start autoplay"}
          >
            {isPlaying ? <Pause size={18} /> : <Play size={18} />}
          </button>
          <div className="flex items-center gap-1">
            <button
              id="prev_slide_btn"
              onClick={prevSlide}
              className="p-2 hover:bg-[#0A0A0A] rounded text-[#888] hover:text-white transition-colors cursor-pointer"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              id="next_slide_btn"
              onClick={nextSlide}
              className="p-2 hover:bg-[#0A0A0A] rounded text-[#888] hover:text-white transition-colors cursor-pointer"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Main Slide Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center min-h-[350px]">
        {/* Left Side Visual Feature Panel */}
        <div className="md:col-span-5 flex flex-col justify-center items-center text-center p-6 bg-[#0A0A0A] border border-[#2A2A2A] rounded relative shadow-inner">
          <div className={`p-5 rounded-full bg-gradient-to-br ${activeSlide.accent} shadow-lg mb-4 text-white`}>
            <ActiveIcon size={38} className="animate-pulse" />
          </div>
          <h3 className="text-lg font-bold font-mono tracking-tight text-[#E0E0E0] mb-1">
            {activeSlide.title.substring(3)}
          </h3>
          <p className="text-sm font-mono text-[#888] italic mb-4">
            {activeSlide.subtitle}
          </p>
          {activeSlide.techHighlight && (
            <div className="mt-2 w-full px-3 py-2 bg-[#151515] border border-[#2A2A2A] rounded">
              <p className="text-xs font-mono text-[#888] flex items-center justify-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-[#00FFAB] rounded-full animate-ping"></span>
                {activeSlide.techHighlight}
              </p>
            </div>
          )}
        </div>

        {/* Right Side Content Bullet Points */}
        <div className="md:col-span-7 flex flex-col justify-center">
          <span className="text-xs font-mono tracking-wider uppercase text-[#666] mb-1 block">
            {activeSlide.subtitle}
          </span>
          <h2 className="text-2xl md:text-3xl font-mono font-bold text-white tracking-tight leading-tight mb-6">
            {activeSlide.title}
          </h2>
          <ul className="space-y-4">
            {activeSlide.content.map((point, index) => (
              <li key={index} className="flex gap-3 text-[#E0E0E0] font-mono text-xs md:text-sm leading-relaxed items-start">
                <span className="mt-1.5 flex h-2 w-2 shrink-0 rounded-full bg-[#FF4D4D]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Progress Bar */}
      <div className="mt-8">
        <div className="h-1 w-full bg-[#0A0A0A] rounded overflow-hidden">
          <div
            className={`h-full bg-gradient-to-r ${activeSlide.accent} transition-all duration-500`}
            style={{ width: `${((currentSlide + 1) / PITCH_DECK_SLIDES.length) * 100}%` }}
          />
        </div>
        <div className="flex justify-between text-[#666] text-xs mt-3 font-mono">
          <span>HACKATHON DECK: THE LAST-MINUTE LIFE SAVER</span>
          <span className="text-[#888] flex items-center gap-1">
            <Award size={12} className="text-[#FF9F1C]" /> VIBE2SHIP SUBMISSION SHIELD
          </span>
        </div>
      </div>

      {/* Mini Thumbnails Selector */}
      <div className="flex flex-wrap justify-center gap-2 mt-6 border-t border-[#2A2A2A] pt-4">
        {PITCH_DECK_SLIDES.map((slide, index) => {
          const ThmbIcon = IconMap[slide.icon] || Sparkles;
          return (
            <button
              id={`slide_thumb_${index}`}
              key={slide.id}
              onClick={() => {
                setCurrentSlide(index);
                setIsPlaying(false);
              }}
              className={`p-2 rounded flex items-center gap-1.5 text-xs font-mono transition-all border cursor-pointer ${
                currentSlide === index
                  ? "bg-[#0A0A0A] text-[#FF4D4D] border-[#FF4D4D]/50 shadow"
                  : "bg-[#151515] text-[#888] border-[#2A2A2A] hover:text-white hover:border-[#FF4D4D]/50"
              }`}
            >
              <ThmbIcon size={12} />
              <span>S{index + 1}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

import { useEffect, useRef } from "react";
import { animate, stagger } from "animejs";

const findings = [
  {
    number: "4×",
    label: "Annual AI Capability Doubling",
    desc: "Effective compute for frontier AI has doubled every ~6 months since 2020. The trend shows no sign of slowing.",
    color: "#06b6d4",
  },
  {
    number: "2026",
    label: "White-Collar Disruption Peak",
    desc: "The scenario projects peak displacement of knowledge-worker roles — legal, financial, medical, and engineering — by mid-2026.",
    color: "#a78bfa",
  },
  {
    number: "3",
    label: "Plausible 2027 Outcomes",
    desc: "Soft landing, managed chaos, or fast takeoff. The AI-2027 report assigns roughly equal probability to each branch.",
    color: "#f59e0b",
  },
  {
    number: "18mo",
    label: "Governance Lag",
    desc: "On average, regulatory frameworks addressing a given AI capability appear 18 months after that capability is deployed at scale.",
    color: "#f472b6",
  },
  {
    number: "<10",
    label: "People Who Could Pause It",
    desc: "The report estimates fewer than 10 individuals at frontier labs have the technical authority to meaningfully slow the race.",
    color: "#34d399",
  },
  {
    number: "~0",
    label: "Days of Public Warning",
    desc: "Under the fast-takeoff scenario, the transition from 'smarter than any human' to 'smarter than all humans' may take days, not years.",
    color: "#ff6b6b",
  },
];

const quotes = [
  {
    text: "We are building one of the most transformative and potentially dangerous technologies in human history, yet we race ahead anyway.",
    author: "AI-2027 Report, Executive Summary",
    color: "#06b6d4",
  },
  {
    text: "The question is not whether transformative AI is coming. The question is whether the people making decisions about it are taking that seriously.",
    author: "AI-2027 Report, Chapter 4",
    color: "#a78bfa",
  },
  {
    text: "In the most likely scenarios, AGI does not arrive with fanfare. It arrives on a Tuesday morning when an eval team quietly updates a spreadsheet.",
    author: "AI-2027 Report, Chapter 7",
    color: "#f472b6",
  },
];

export function FindingsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLDivElement[]>([]);
  const quotesRef = useRef<HTMLDivElement[]>([]);
  const animated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && !animated.current) {
          animated.current = true;
          animate(statsRef.current, {
            opacity: [0, 1],
            scale: [0.85, 1],
            easing: "easeOutElastic(1, 0.6)",
            duration: 1100,
            delay: stagger(110),
          });
          animate(quotesRef.current, {
            opacity: [0, 1],
            translateY: [40, 0],
            easing: "easeOutExpo",
            duration: 900,
            delay: stagger(180, { start: 400 }),
          });
        }
      },
      { threshold: 0.08 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative z-10 py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <p className="text-emerald-400 text-[11px] font-bold tracking-[0.25em] uppercase mb-3 font-mono">Key Findings</p>
          <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight mb-5">
            Numbers That{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Should Alarm You
            </span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-base leading-relaxed">
            The AI-2027 report's most stark quantitative conclusions, drawn from current trajectories.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-5 mb-24">
          {findings.map((f, i) => (
            <div
              key={i}
              ref={el => { if (el) statsRef.current[i] = el; }}
              className="opacity-0 rounded-2xl border border-white/6 bg-white/[0.03] backdrop-blur-md p-6 hover:border-white/15 transition-colors duration-300"
              style={{ borderColor: `${f.color}20` }}
            >
              <div
                className="text-4xl md:text-5xl font-black mb-3 font-mono"
                style={{ color: f.color }}
              >
                {f.number}
              </div>
              <div className="text-white font-bold text-sm mb-2">{f.label}</div>
              <div className="text-slate-500 text-xs leading-relaxed">{f.desc}</div>
            </div>
          ))}
        </div>

        {/* Quotes */}
        <div className="mb-6 text-center">
          <p className="text-slate-600 text-[11px] font-mono tracking-widest uppercase">From the report</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {quotes.map((q, i) => (
            <div
              key={i}
              ref={el => { if (el) quotesRef.current[i] = el; }}
              className="opacity-0 rounded-2xl border border-white/6 bg-white/[0.025] backdrop-blur-md p-7"
              style={{ borderColor: `${q.color}20` }}
            >
              <div className="text-4xl font-serif mb-3" style={{ color: `${q.color}40` }}>"</div>
              <p className="text-slate-300 text-sm leading-relaxed italic mb-5">{q.text}</p>
              <div className="flex items-center gap-3">
                <div className="h-px flex-1" style={{ background: `linear-gradient(to right, ${q.color}60, transparent)` }} />
                <span className="text-xs font-mono text-slate-600">{q.author}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

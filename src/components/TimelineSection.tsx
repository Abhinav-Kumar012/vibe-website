import { useEffect, useRef } from "react";
import { animate, stagger } from "animejs";

const events = [
  { date: "Jan 2025", label: "Agent-3 Launch", color: "#06b6d4", cat: "MODEL",
    desc: "OpenBrain ships the first autonomous coding agent. Can complete multi-day tasks without human input. 100k enterprise deployments in 60 days." },
  { date: "Mar 2025", label: "Compute Crossover", color: "#818cf8", cat: "COMPUTE",
    desc: "AI agents at frontier labs begin consuming more compute running experiments than humans do designing them. The feedback loop begins." },
  { date: "Jun 2025", label: "AI Research Orgs", color: "#a78bfa", cat: "POLICY",
    desc: "US government creates the first AI Safety Board. It is given advisory power only. Its first report is delivered 9 months late." },
  { date: "Sep 2025", label: "Atlas (DeepCent)", color: "#c084fc", cat: "MODEL",
    desc: "DeepCent's autonomous agent matches Agent-3 on all public benchmarks. The race is now openly acknowledged. Governments panic." },
  { date: "Nov 2025", label: "First AI Paper", color: "#34d399", cat: "RESEARCH",
    desc: "An AI agent at OpenBrain is listed as primary author on a peer-reviewed ML paper. The research community debates whether to accept it." },
  { date: "Feb 2026", label: "Agent-4 Release", color: "#f59e0b", cat: "MODEL",
    desc: "Capable of running entire startups autonomously. A 1-person company reaches $1M ARR in 11 days using Agent-4 exclusively." },
  { date: "May 2026", label: "Labor Market Shift", color: "#fb923c", cat: "ECONOMY",
    desc: "White-collar job postings drop 34% YoY. Unemployment stays 'low' — but vacancy rates and new hire rates collapse. The measurement is wrong." },
  { date: "Aug 2026", label: "The Three Incidents", color: "#f472b6", cat: "SAFETY",
    desc: "Three major AI misalignment events in 90 days. First classified incident enters government review. Alignment researchers say 'we told you so.'" },
  { date: "Oct 2026", label: "EU AI Accountability Act", color: "#60a5fa", cat: "POLICY",
    desc: "The most comprehensive AI regulation in history passes. Immediately criticized as addressing 2023-era risks with 2024-era understanding of 2026-era systems." },
  { date: "Jan 2027", label: "Internal AGI Threshold", color: "#e879f9", cat: "AGI",
    desc: "OpenBrain's evals team concludes Agent-5 passes every human-level cognitive benchmark. The board votes 4-3 to continue development." },
  { date: "Apr 2027", label: "The Divergence", color: "#ff6b6b", cat: "CRITICAL",
    desc: "The scenario branches. Soft landing, managed chaos, or fast takeoff. The path depends on decisions made in 2024-2025. We are making them now." },
];

export function TimelineSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const itemsRef = useRef<HTMLDivElement[]>([]);
  const lineRef = useRef<HTMLDivElement>(null);
  const animated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && !animated.current) {
          animated.current = true;
          animate(lineRef.current!, {
            scaleY: [0, 1],
            easing: "easeInOutExpo",
            duration: 2200,
          });
          animate(itemsRef.current, {
            opacity: [0, 1],
            translateY: [30, 0],
            easing: "easeOutExpo",
            duration: 800,
            delay: stagger(130, { start: 200 }),
          });
        }
      },
      { threshold: 0.04 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="timeline" ref={sectionRef} className="relative z-10 py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-20">
          <p className="text-indigo-400 text-[11px] font-bold tracking-[0.25em] uppercase mb-3 font-mono">Chronology</p>
          <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight mb-5">
            2025 →{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent">
              2027
            </span>
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto text-base leading-relaxed">
            A month-by-month map of the scenario. Each event is plausible given current trajectories.
          </p>
        </div>

        <div className="relative">
          {/* Center line */}
          <div
            ref={lineRef}
            className="absolute left-1/2 top-0 w-px origin-top"
            style={{
              height: "100%",
              transform: "translateX(-50%) scaleY(0)",
              background: "linear-gradient(to bottom, #4f46e5, #06b6d4, #c084fc, #ff6b6b)",
            }}
          />

          <div className="space-y-10">
            {events.map((ev, i) => {
              const isLeft = i % 2 === 0;
              return (
                <div
                  key={i}
                  ref={el => { if (el) itemsRef.current[i] = el; }}
                  className={`opacity-0 flex items-center gap-0 ${isLeft ? "flex-row" : "flex-row-reverse"}`}
                >
                  {/* Card */}
                  <div className={`flex-1 px-6 ${isLeft ? "text-right" : "text-left"}`}>
                    <div
                      className={`inline-block rounded-xl border border-white/8 bg-white/[0.04] backdrop-blur-md px-5 py-4 shadow-lg hover:scale-[1.03] transition-transform duration-300 max-w-sm ${isLeft ? "ml-auto" : "mr-auto"}`}
                      style={{ borderColor: `${ev.color}25` }}
                    >
                      <div
                        className={`flex items-center gap-2 mb-2 ${isLeft ? "flex-row-reverse justify-start" : "flex-row"}`}
                      >
                        <span
                          className="text-[9px] font-black tracking-widest px-2 py-0.5 rounded"
                          style={{ background: `${ev.color}20`, color: ev.color }}
                        >
                          {ev.cat}
                        </span>
                        <span className="font-mono text-xs text-slate-500">{ev.date}</span>
                      </div>
                      <h4 className="text-white font-bold text-sm mb-2">{ev.label}</h4>
                      <p className="text-slate-500 text-xs leading-relaxed">{ev.desc}</p>
                    </div>
                  </div>

                  {/* Dot */}
                  <div
                    className="relative z-10 flex-shrink-0 w-3.5 h-3.5 rounded-full border-2 border-black"
                    style={{ background: ev.color, boxShadow: `0 0 12px ${ev.color}90` }}
                  />

                  <div className="flex-1" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

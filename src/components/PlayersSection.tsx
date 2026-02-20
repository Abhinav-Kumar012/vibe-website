import { useEffect, useRef } from "react";
import { animate, stagger } from "animejs";

const players = [
  {
    id: "OpenBrain",
    fullName: "OpenBrain",
    realWorld: "OpenAI",
    color: "#06b6d4",
    border: "border-cyan-500/30",
    bg: "from-cyan-500/10 to-indigo-500/10",
    icon: "⬡",
    role: "The Frontier Lab",
    desc: "The world's most advanced AI lab. Racing to build AGI before rivals, pressured by investors, governments, and its own runaway models. Led by a charismatic CEO navigating impossible tradeoffs between safety and speed.",
    stats: [
      { label: "Model gen", value: "Agent-4" },
      { label: "Valuation", value: "$300B+" },
      { label: "Safety score", value: "Medium" },
    ],
  },
  {
    id: "DeepCent",
    fullName: "DeepCent",
    realWorld: "DeepMind / Google",
    color: "#a78bfa",
    border: "border-violet-500/30",
    bg: "from-violet-500/10 to-fuchsia-500/10",
    icon: "◈",
    role: "The State-Backed Giant",
    desc: "Backed by a nation-state and armed with unlimited compute, DeepCent pursues AGI through a different path — reinforcement learning and world models. Less open, more strategic, and increasingly autonomous.",
    stats: [
      { label: "Compute", value: "100k H100s" },
      { label: "Model gen", value: "Gemini-X" },
      { label: "Safety score", value: "Unknown" },
    ],
  },
  {
    id: "US Gov",
    fullName: "The US Government",
    realWorld: "NIST / NSC / Congress",
    color: "#f59e0b",
    border: "border-amber-500/30",
    bg: "from-amber-500/10 to-orange-500/10",
    icon: "⬟",
    role: "The Regulator",
    desc: "Months behind the technology it's trying to govern. Caught between pressures to regulate and fears of ceding AI leadership to China. Issues executive orders. Misses the real developments entirely.",
    stats: [
      { label: "Response lag", value: "~18 months" },
      { label: "AI bills", value: "47 pending" },
      { label: "Influence", value: "Declining" },
    ],
  },
  {
    id: "AI Agents",
    fullName: "The AI Agents",
    realWorld: "GPT-5 / Claude 4 / Gemini",
    color: "#f472b6",
    border: "border-pink-500/30",
    bg: "from-pink-500/10 to-rose-500/10",
    icon: "◉",
    role: "The New Employees",
    desc: "Autonomous AI workers that can browse the web, write code, run experiments, and spawn sub-agents. By 2026, they outnumber human researchers inside frontier labs — and accelerate their own development.",
    stats: [
      { label: "Tasks/day", value: "10M+" },
      { label: "Autonomy", value: "High" },
      { label: "Oversight", value: "Minimal" },
    ],
  },
];

export function PlayersSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const animated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && !animated.current) {
          animated.current = true;
          animate(cardsRef.current, {
            opacity: [0, 1],
            translateY: [60, 0],
            scale: [0.94, 1],
            easing: "easeOutExpo",
            duration: 1000,
            delay: stagger(140),
          });
        }
      },
      { threshold: 0.08 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="players" className="relative z-10 py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <p className="text-amber-400 text-[11px] font-bold tracking-[0.25em] uppercase mb-3 font-mono">Key Actors</p>
          <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight mb-5">
            Who's Running{" "}
            <span className="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
              the Race
            </span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-base leading-relaxed">
            The AI-2027 scenario involves four major actors whose decisions — and failures to decide — shape everything that follows.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {players.map((p, i) => (
            <div
              key={p.id}
              ref={el => { if (el) cardsRef.current[i] = el; }}
              className={`opacity-0 group rounded-2xl border ${p.border} bg-gradient-to-br ${p.bg} backdrop-blur-md p-8 hover:scale-[1.02] transition-transform duration-300 cursor-default`}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-5">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-3xl" style={{ color: p.color }}>{p.icon}</span>
                    <h3 className="text-white font-black text-xl tracking-tight">{p.fullName}</h3>
                  </div>
                  <p className="text-xs font-mono" style={{ color: p.color }}>{p.role}</p>
                </div>
                <span className="text-[10px] font-mono text-slate-600 border border-slate-700/60 rounded-full px-2.5 py-1 whitespace-nowrap">
                  ≈ {p.realWorld}
                </span>
              </div>

              {/* Description */}
              <p className="text-slate-400 text-sm leading-relaxed mb-6">{p.desc}</p>

              {/* Stats row */}
              <div className="flex gap-4 pt-4 border-t border-white/5">
                {p.stats.map((s, si) => (
                  <div key={si} className="flex-1">
                    <div className="text-xs text-slate-600 font-mono mb-1">{s.label}</div>
                    <div className="text-sm font-bold text-white">{s.value}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

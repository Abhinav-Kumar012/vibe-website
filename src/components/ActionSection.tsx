import { useEffect, useRef } from "react";
import { animate, stagger } from "animejs";

const actions = [
  {
    icon: "🔬",
    title: "Alignment Research",
    color: "#06b6d4",
    border: "border-cyan-500/25",
    bg: "from-cyan-500/8 to-transparent",
    desc: "The most critical technical bottleneck. We need formal verification methods, interpretability tools, and scalable oversight techniques — built before we need them, not after.",
    orgs: ["MIRI", "Anthropic Safety", "ARC Evals", "DeepMind Safety"],
  },
  {
    icon: "🏛️",
    title: "Governance Infrastructure",
    color: "#a78bfa",
    border: "border-violet-500/25",
    bg: "from-violet-500/8 to-transparent",
    desc: "International compute governance, model evaluation standards, and incident reporting frameworks need to exist before AGI arrives. They don't yet.",
    orgs: ["CAIS", "GovAI", "RAND", "UN AI Advisory Body"],
  },
  {
    icon: "🌐",
    title: "International Coordination",
    color: "#f59e0b",
    border: "border-amber-500/25",
    bg: "from-amber-500/8 to-transparent",
    desc: "A US-China AI race is the most dangerous outcome. The AI-2027 report argues that coordination — even limited — dramatically improves expected outcomes across all branches.",
    orgs: ["Bletchley Process", "GPAI", "OECD AI", "State Dept"],
  },
  {
    icon: "⏱️",
    title: "Slow Down Voluntarily",
    color: "#f472b6",
    border: "border-pink-500/25",
    bg: "from-pink-500/8 to-transparent",
    desc: "The scenario's most underrated intervention: frontier labs agreeing to delay deployment pending safety reviews. Competitive pressure makes this hard. Not doing it makes the bad branches more likely.",
    orgs: ["Frontier Model Forum", "Partnership on AI", "OpenBrain Safety", "Lab leadership"],
  },
];

export function ActionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const headerRef = useRef<HTMLDivElement>(null);
  const animated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && !animated.current) {
          animated.current = true;
          animate(headerRef.current!, {
            opacity: [0, 1], translateY: [30, 0],
            duration: 800, easing: "easeOutExpo",
          });
          animate(cardsRef.current, {
            opacity: [0, 1],
            translateY: [50, 0],
            scale: [0.95, 1],
            easing: "easeOutExpo",
            duration: 900,
            delay: stagger(130, { start: 200 }),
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
        <div ref={headerRef} className="opacity-0 text-center mb-20">
          <p className="text-rose-400 text-[11px] font-bold tracking-[0.25em] uppercase mb-3 font-mono">What Now</p>
          <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight mb-5">
            The Interventions{" "}
            <span className="bg-gradient-to-r from-rose-400 to-violet-400 bg-clip-text text-transparent">
              That Matter
            </span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-base leading-relaxed">
            The AI-2027 report concludes that the soft-landing branch is achievable — but requires deliberate action on four fronts, starting immediately.
          </p>

          {/* Urgency bar */}
          <div className="mt-8 inline-flex items-center gap-3 px-5 py-3 rounded-full border border-red-500/30 bg-red-500/8">
            <span className="w-2 h-2 rounded-full bg-red-400 animate-ping" />
            <span className="text-red-300 text-xs font-mono font-bold tracking-wider">
              ESTIMATED TIME TO AGI THRESHOLD: 18–36 MONTHS
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {actions.map((a, i) => (
            <div
              key={i}
              ref={el => { if (el) cardsRef.current[i] = el; }}
              className={`opacity-0 rounded-2xl border ${a.border} bg-gradient-to-br ${a.bg} backdrop-blur-md p-8 hover:scale-[1.02] transition-transform duration-300`}
            >
              <div className="text-4xl mb-4">{a.icon}</div>
              <h3 className="text-white font-black text-xl mb-3 tracking-tight">{a.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-5">{a.desc}</p>
              <div className="flex flex-wrap gap-2">
                {a.orgs.map((org, oi) => (
                  <span
                    key={oi}
                    className="text-[10px] font-bold font-mono px-2.5 py-1 rounded-full border"
                    style={{ borderColor: `${a.color}30`, color: `${a.color}bb`, background: `${a.color}10` }}
                  >
                    {org}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center">
          <div className="inline-block rounded-2xl border border-white/8 bg-white/[0.03] backdrop-blur-md px-10 py-10 max-w-2xl">
            <p className="text-slate-300 text-base leading-relaxed mb-6">
              The AI-2027 report is a free, open-access scenario analysis produced by independent AI researchers. 
              Read the full report, share it, and join the conversation about humanity's most consequential decision.
            </p>
            <a
              href="https://ai-2027.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-bold text-sm tracking-wide text-white transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-indigo-500/30"
              style={{ background: "linear-gradient(135deg, #4f46e5, #06b6d4)" }}
            >
              Read AI-2027.com
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

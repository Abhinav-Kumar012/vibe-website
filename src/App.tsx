import { useEffect, useRef } from "react";
import { ThreeBackground } from "./components/ThreeBackground";
import { HeroSection } from "./components/HeroSection";
import { PlayersSection } from "./components/PlayersSection";
import { ScenarioSection } from "./components/ScenarioSection";
import { TimelineSection } from "./components/TimelineSection";
import { FindingsSection } from "./components/FindingsSection";
import { ActionSection } from "./components/ActionSection";
import { Footer } from "./components/Footer";

export function App() {
  const overlayRef  = useRef<HTMLDivElement>(null);
  const noiseRef    = useRef<HTMLDivElement>(null);
  const vignetteRef = useRef<HTMLDivElement>(null);

  /* Scroll-reactive overlay colours */
  useEffect(() => {
    let raf: number;
    let cur = 0, tgt = 0;
    const onScroll = () => { tgt = window.scrollY; };
    window.addEventListener("scroll", onScroll, { passive: true });

    const tick = () => {
      raf = requestAnimationFrame(tick);
      cur += (tgt - cur) * 0.055;
      const docH = document.body.scrollHeight - window.innerHeight || 1;
      const f = Math.min(cur / docH, 1);

      if (overlayRef.current) {
        /* Shift: deep indigo → alarming red as we approach 2027 */
        const h1 = Math.round(250 - f * 190);  // 250 indigo → 60 amber
        const h2 = Math.round(200 - f * 180);  // 200 cyan  → 20 red-orange
        const x1 = 20 + f * 55;
        const y1 = 5  + f * 50;
        const x2 = 85 - f * 45;
        const y2 = 70 + f * 25;
        overlayRef.current.style.background = `
          radial-gradient(ellipse 65% 50% at ${x1}% ${y1}%,
            hsla(${h1},85%,55%,${0.10 + f * 0.06}) 0%, transparent 65%),
          radial-gradient(ellipse 55% 45% at ${x2}% ${y2}%,
            hsla(${h2},90%,55%,${0.08 + f * 0.07}) 0%, transparent 60%)
        `;
      }

      if (noiseRef.current) {
        const gap = 3 + Math.round(f * 3);
        noiseRef.current.style.backgroundImage = `repeating-linear-gradient(
          0deg,
          transparent,
          transparent ${gap - 1}px,
          rgba(255,255,255,${0.012 + f * 0.008}) ${gap - 1}px,
          rgba(255,255,255,${0.012 + f * 0.008}) ${gap}px
        )`;
      }
    };

    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", onScroll); };
  }, []);

  return (
    <div
      className="relative min-h-screen overflow-x-hidden"
      style={{ background: "radial-gradient(ellipse at 15% 20%, #06030f 0%, #04020c 50%, #000000 100%)" }}
    >
      {/* Three.js live background */}
      <ThreeBackground />

      {/* Scroll-reactive colour glow */}
      <div ref={overlayRef} className="fixed inset-0 z-0 pointer-events-none transition-none" />

      {/* Scanlines */}
      <div ref={noiseRef} className="fixed inset-0 z-0 pointer-events-none" />

      {/* Vignette */}
      <div
        ref={vignetteRef}
        className="fixed inset-0 z-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 110% 110% at 50% 50%, transparent 42%, rgba(0,0,0,0.65) 100%)" }}
      />

      {/* Sticky nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4">
        <div
          className="font-black text-lg tracking-tighter"
          style={{
            background: "linear-gradient(135deg, #e0f2fe, #818cf8, #06b6d4)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          AI-2027
        </div>
        <div className="hidden md:flex items-center gap-6 text-slate-500 text-xs font-mono">
          {[
            { label: "Players", id: "players" },
            { label: "Scenario", id: "scenario" },
            { label: "Timeline", id: "timeline" },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" })}
              className="hover:text-slate-200 transition-colors duration-200 tracking-widest uppercase text-[10px]"
            >
              {item.label}
            </button>
          ))}
          <a
            href="https://ai-2027.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-1.5 rounded-full border border-indigo-500/40 text-indigo-300 hover:bg-indigo-500/15 transition-all duration-200 text-[10px] tracking-widest uppercase"
          >
            Read Report ↗
          </a>
        </div>
      </nav>

      {/* Page content */}
      <div className="relative z-10">
        <HeroSection />
        <PlayersSection />
        <ScenarioSection />
        <TimelineSection />
        <FindingsSection />
        <ActionSection />
        <Footer />
      </div>
    </div>
  );
}

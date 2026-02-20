import { useEffect, useRef } from "react";
import { animate, stagger } from "animejs";

export function HeroSection() {
  const sectionRef   = useRef<HTMLElement>(null);
  const badgeRef     = useRef<HTMLDivElement>(null);
  const taglineRef   = useRef<HTMLParagraphElement>(null);
  const titleRef     = useRef<HTMLHeadingElement>(null);
  const subtitleRef  = useRef<HTMLParagraphElement>(null);
  const ctaRef       = useRef<HTMLDivElement>(null);
  const scrollRef    = useRef<HTMLDivElement>(null);
  const charsRef     = useRef<HTMLSpanElement[]>([]);

  /* ── Intro entrance ── */
  useEffect(() => {
    animate(badgeRef.current!, { opacity:[0,1], translateY:[-16,0], duration:700, easing:"easeOutExpo", delay:200 });

    animate(charsRef.current, {
      opacity: [0, 1],
      translateY: [80, 0],
      filter: ["blur(16px)", "blur(0px)"],
      easing: "easeOutExpo",
      duration: 1100,
      delay: stagger(55, { start: 500 }),
    });

    animate(taglineRef.current!, { opacity:[0,1], translateY:[20,0], duration:900, easing:"easeOutExpo", delay:400 });
    animate(subtitleRef.current!, { opacity:[0,1], translateY:[24,0], duration:900, easing:"easeOutExpo", delay:1500 });
    animate(ctaRef.current!, { opacity:[0,1], translateY:[24,0], duration:900, easing:"easeOutExpo", delay:1800 });
    animate(scrollRef.current!, { opacity:[0,1], duration:800, easing:"easeOutExpo", delay:2400 });
  }, []);

  /* ── Scroll parallax ── */
  useEffect(() => {
    let raf: number;
    let cur = 0, tgt = 0;
    const onScroll = () => { tgt = window.scrollY; };
    window.addEventListener("scroll", onScroll, { passive: true });
    const tick = () => {
      raf = requestAnimationFrame(tick);
      cur += (tgt - cur) * 0.08;
      if (badgeRef.current)    { badgeRef.current.style.transform    = `translateY(${cur*0.30}px)`; badgeRef.current.style.opacity    = `${Math.max(0, 1 - cur/380)}`; }
      if (titleRef.current)    { titleRef.current.style.transform    = `translateY(${cur*0.42}px)`; titleRef.current.style.opacity    = `${Math.max(0, 1 - cur/440)}`; }
      if (subtitleRef.current) { subtitleRef.current.style.transform = `translateY(${cur*0.22}px)`; subtitleRef.current.style.opacity = `${Math.max(0, 1 - cur/360)}`; }
      if (ctaRef.current)      { ctaRef.current.style.transform      = `translateY(${cur*0.15}px)`; ctaRef.current.style.opacity      = `${Math.max(0, 1 - cur/320)}`; }
      if (scrollRef.current)   { scrollRef.current.style.opacity     = `${Math.max(0, 1 - cur/180)}`; }
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", onScroll); };
  }, []);

  const line1 = "THE RACE";
  const line2 = "TO 2027";

  return (
    <section
      ref={sectionRef}
      className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-6 select-none"
    >
      {/* Top badge */}
      <div ref={badgeRef} className="opacity-0 mb-6 flex items-center gap-2">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-red-500/40 bg-red-500/10 text-red-300 text-[11px] font-bold tracking-[0.2em] uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-ping" />
          SCENARIO ANALYSIS · AI-2027 REPORT
        </span>
      </div>

      {/* Pre-title tagline */}
      <p ref={taglineRef} className="opacity-0 text-slate-500 text-xs tracking-[0.25em] uppercase mb-4 font-mono">
        A speculative forecast of the next 36 months
      </p>

      {/* Giant title */}
      <h1 ref={titleRef} className="leading-[0.88] font-black tracking-tighter mb-3" aria-label="The Race To 2027">
        {[line1, line2].map((line, li) => (
          <div key={li} className="flex justify-center">
            {line.split("").map((ch, ci) => {
              const idx = li * 10 + ci;
              return (
                <span
                  key={ci}
                  ref={el => { if (el) charsRef.current[idx] = el; }}
                  className="inline-block opacity-0"
                  style={{
                    fontSize: "clamp(4rem, 15vw, 13rem)",
                    background: ch === " " ? "none" : "linear-gradient(160deg, #f0f4ff 0%, #a5b4fc 35%, #06b6d4 65%, #c084fc 100%)",
                    WebkitBackgroundClip: ch === " " ? undefined : "text",
                    WebkitTextFillColor: ch === " " ? "transparent" : "transparent",
                    backgroundClip: ch === " " ? undefined : "text",
                    width: ch === " " ? "0.4em" : undefined,
                  }}
                >
                  {ch}
                </span>
              );
            })}
          </div>
        ))}
      </h1>

      {/* Subtitle */}
      <p
        ref={subtitleRef}
        className="opacity-0 mt-8 max-w-2xl text-base md:text-lg text-slate-400 leading-relaxed font-light"
      >
        A scenario-based forecast by researchers at{" "}
        <span className="text-indigo-300 font-semibold">Epoch AI</span> and{" "}
        <span className="text-cyan-300 font-semibold">OpenAI</span> alumni.
        What happens when AI systems become smarter than the humans building them —
        and what does the world look like the morning after?
      </p>

      {/* CTA row */}
      <div ref={ctaRef} className="opacity-0 mt-10 flex flex-wrap gap-4 justify-center">
        <button
          onClick={() => document.getElementById("scenario")?.scrollIntoView({ behavior: "smooth" })}
          className="group relative px-8 py-3.5 rounded-full font-bold text-sm tracking-wide text-white overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-indigo-500/30"
          style={{ background: "linear-gradient(135deg, #4f46e5, #06b6d4)" }}
        >
          Read the Scenario
        </button>
        <button
          onClick={() => document.getElementById("timeline")?.scrollIntoView({ behavior: "smooth" })}
          className="px-8 py-3.5 rounded-full font-bold text-sm tracking-wide text-slate-400 border border-slate-700 hover:border-indigo-400/60 hover:text-white transition-all duration-300 hover:scale-105 hover:bg-indigo-500/10"
        >
          2025 → 2027 Timeline
        </button>
      </div>

      {/* Warning strip */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 w-full max-w-lg">
        <div className="mx-6 rounded-xl border border-amber-500/20 bg-amber-500/5 px-5 py-3 text-amber-300/70 text-xs text-center font-mono leading-relaxed">
          ⚠ This is a speculative scenario, not a prediction. It is intended to stress-test our assumptions about AI progress.
        </div>
      </div>

      {/* Scroll indicator */}
      <div ref={scrollRef} className="opacity-0 absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-slate-600 text-[10px] tracking-widest uppercase">
        <span>Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-slate-600 to-transparent animate-pulse" />
      </div>
    </section>
  );
}

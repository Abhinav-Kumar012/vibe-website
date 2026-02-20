export function Footer() {
  const links = [
    { label: "AI-2027.com", href: "https://ai-2027.com" },
    { label: "Epoch AI", href: "https://epochai.org" },
    { label: "MIRI", href: "https://intelligence.org" },
    { label: "GovAI", href: "https://www.governance.ai" },
    { label: "ARC Evals", href: "https://evals.alignment.org" },
  ];

  return (
    <footer className="relative z-10 border-t border-white/5 py-14 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-10">
          {/* Brand */}
          <div>
            <div
              className="text-2xl font-black tracking-tighter mb-1"
              style={{
                background: "linear-gradient(135deg, #f0f4ff, #818cf8, #06b6d4)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              AI-2027
            </div>
            <p className="text-slate-600 text-xs font-mono">A speculative scenario for humanity's most consequential decade</p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {links.map(l => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-600 hover:text-slate-300 text-xs font-mono transition-colors duration-200"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>

        <div className="border-t border-white/5 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-700 text-xs font-mono">
            This site is inspired by the AI-2027 scenario report. It is not affiliated with any organization.
          </p>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            <span className="text-slate-700 text-xs font-mono">The race is ongoing</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

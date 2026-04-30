import { skills } from '@/data/mock';

export default function Skills() {
  return (
    <section id="skills" className="relative py-20 md:py-32 bg-paper-dim">
      <div className="absolute inset-0 opacity-[0.15] pointer-events-none grain" />
      <div className="mx-auto max-w-7xl px-5 md:px-8 relative">
        <div className="flex items-end justify-between mb-12 md:mb-16 reveal">
          <div>
            <div className="text-[12px] font-mono uppercase tracking-[0.2em] text-copper mb-5">
              ( 02 ) &nbsp; Toolkit
            </div>
            <h2 className="font-display text-4xl md:text-5xl tracking-tight text-ink leading-[1.05] max-w-xl">
              The stack I <span className="italic font-light">reach for</span> most often.
            </h2>
          </div>
          <p className="hidden md:block text-ink/60 max-w-sm text-[14px] leading-relaxed">
            Tools are never the point — but the right ones keep me shipping quickly without cutting corners.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 md:gap-6">
          {skills.groups.map((g, gi) => (
            <div
              key={g.title}
              className="reveal bg-paper border border-ink/10 rounded-2xl p-6 md:p-7 hover:border-ink/25 transition-colors"
              style={{ transitionDelay: `${gi * 60}ms` }}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-display text-lg text-ink">{g.title}</h3>
                <span className="font-mono text-[11px] text-ink/40">
                  {String(gi + 1).padStart(2, '0')}
                </span>
              </div>
              <ul className="space-y-4">
                {g.items.map((it) => (
                  <li key={it.name} className="group">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[14px] text-ink/80 group-hover:text-ink transition-colors">
                        {it.name}
                      </span>
                      <span className="font-mono text-[11px] text-ink/40">
                        {it.level}%
                      </span>
                    </div>
                    <div className="h-[3px] w-full bg-ink/8 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-ink rounded-full transition-all duration-700 group-hover:bg-copper"
                        style={{ width: `${it.level}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { experience, education } from '@/data/mock';
import { Building2, GraduationCap, MapPin, ArrowUpRight } from 'lucide-react';

export default function Experience() {
  return (
    <section id="experience" className="relative py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-14 md:mb-20 reveal">
          <div className="text-[12px] font-mono uppercase tracking-[0.2em] text-copper mb-5">
            ( 03 ) &nbsp; Experience
          </div>
          <h2 className="font-display text-4xl md:text-5xl tracking-tight text-ink leading-[1.05] max-w-2xl">
            Where I&apos;ve put my <span className="italic font-light">hands</span> to keys.
          </h2>
        </div>

        <div className="grid md:grid-cols-12 gap-8 md:gap-12">
          <div className="md:col-span-8">
            <div className="relative pl-6 md:pl-8">
              <div className="absolute left-[7px] md:left-[9px] top-2 bottom-2 w-px bg-ink/15" />
              <div className="space-y-10 md:space-y-12">
                {experience.map((e, idx) => (
                  <div
                    key={e.id}
                    className="relative reveal"
                    style={{ transitionDelay: `${idx * 80}ms` }}
                  >
                    <span className="absolute -left-6 md:-left-8 top-2 inline-flex h-4 w-4 items-center justify-center rounded-full bg-paper border border-ink/25">
                      <span className="h-1.5 w-1.5 rounded-full bg-copper" />
                    </span>
                    <div className="group rounded-2xl border border-ink/10 bg-paper hover:border-ink/25 transition-colors p-6 md:p-7">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2 text-ink/55 text-[12px] font-mono">
                            <Building2 className="h-3.5 w-3.5" />
                            {e.company}
                            <span className="text-ink/20">·</span>
                            <MapPin className="h-3.5 w-3.5" />
                            {e.location}
                          </div>
                          <h3 className="font-display text-2xl md:text-[26px] text-ink mt-2 leading-tight">
                            {e.role}
                          </h3>
                        </div>
                        <span className="font-mono text-[11px] tracking-wide text-ink/55 bg-ink/5 rounded-full px-3 py-1">
                          {e.period}
                        </span>
                      </div>
                      <p className="mt-4 text-ink/70 text-[15px] leading-relaxed">{e.summary}</p>
                      <ul className="mt-5 space-y-2.5">
                        {e.highlights.map((h, i) => (
                          <li key={i} className="flex gap-3 text-[14px] text-ink/75">
                            <span className="mt-2 h-1 w-1 flex-none rounded-full bg-copper" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="md:col-span-4 reveal">
            <div className="sticky top-28 rounded-2xl border border-ink/10 bg-paper-dim p-6 md:p-7">
              <div className="flex items-center gap-2 text-ink/55 text-[12px] font-mono uppercase tracking-wider mb-5">
                <GraduationCap className="h-3.5 w-3.5" />
                Education
              </div>
              {education.map((ed) => (
                <div key={ed.id} className="space-y-3">
                  <h4 className="font-display text-xl text-ink leading-tight">{ed.school}</h4>
                  <p className="text-[14px] text-ink/75">{ed.degree}</p>
                  <div className="font-mono text-[11px] tracking-wide text-ink/50">
                    {ed.period}
                  </div>
                  <p className="text-[13px] text-ink/60 leading-relaxed border-t border-ink/10 pt-4 mt-4">
                    {ed.detail}
                  </p>
                </div>
              ))}
              <a
                href="#contact"
                className="mt-6 inline-flex items-center gap-1.5 text-[13px] text-ink hover:text-copper transition-colors"
              >
                Want the full story? <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

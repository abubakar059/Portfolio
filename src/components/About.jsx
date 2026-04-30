import { profile, services } from '@/data/mock';
import { Code2, Globe, Layers, Gauge } from 'lucide-react';

const iconMap = {
  s1: Code2,
  s2: Globe,
  s3: Layers,
  s4: Gauge,
};

export default function About() {
  return (
    <section id="about" className="relative py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid md:grid-cols-12 gap-10 md:gap-16">
          <div className="md:col-span-5 reveal">
            <div className="text-[12px] font-mono uppercase tracking-[0.2em] text-copper mb-5">
              ( 01 ) &nbsp; About
            </div>
            <h2 className="font-display text-4xl md:text-5xl tracking-tight text-ink leading-[1.05]">
              A developer who <span className="italic font-light">cares</span> about the craft.
            </h2>
            <div className="mt-8 space-y-5 text-ink/70 text-[15px] md:text-base leading-relaxed">
              {profile.about.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

          <div className="md:col-span-7 reveal">
            <div className="grid sm:grid-cols-2 gap-px bg-ink/10 rounded-2xl overflow-hidden border border-ink/10">
              {services.map((s) => {
                const Icon = iconMap[s.id] || Code2;
                return (
                  <div
                    key={s.id}
                    className="group bg-paper p-6 md:p-8 hover:bg-paper-dim transition-colors relative overflow-hidden"
                  >
                    <div className="flex items-center justify-between mb-6">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-ink/5 text-ink group-hover:bg-copper group-hover:text-paper transition-colors">
                        <Icon className="h-4 w-4" strokeWidth={1.6} />
                      </div>
                      <span className="font-mono text-[11px] text-ink/40">0{s.id.slice(1)}</span>
                    </div>
                    <h3 className="font-display text-xl text-ink mb-2">{s.title}</h3>
                    <p className="text-[14px] text-ink/65 leading-relaxed">{s.blurb}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 rounded-2xl border border-ink/10 bg-paper p-6 md:p-7 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-ink text-paper font-display text-sm">
                  {profile.initials}
                </div>
                <div>
                  <div className="font-display text-ink text-[15px]">
                    Currently at Solvixcore · Web Developer
                  </div>
                  <div className="font-mono text-[11px] tracking-wide text-ink/50 mt-0.5">
                    Mar 2024 — Present · Remote
                  </div>
                </div>
              </div>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-[13px] font-mono text-ink hover:text-copper transition-colors underline decoration-dotted underline-offset-4"
              >
                LinkedIn →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

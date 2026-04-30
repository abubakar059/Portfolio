'use client';

import { useState } from 'react';
import { projects } from '@/data/mock';
import { ArrowUpRight } from 'lucide-react';

const accentMap = {
  copper: 'text-copper',
  sage: 'text-sage-600',
  ink: 'text-ink',
  amber: 'text-amber-700',
};

export default function Projects() {
  const [active, setActive] = useState(null);

  return (
    <section id="work" className="relative py-20 md:py-32 bg-paper">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex items-end justify-between mb-12 md:mb-16 flex-wrap gap-6 reveal">
          <div>
            <div className="text-[12px] font-mono uppercase tracking-[0.2em] text-copper mb-5">
              ( 04 ) &nbsp; Selected Work
            </div>
            <h2 className="font-display text-4xl md:text-5xl tracking-tight text-ink leading-[1.05] max-w-2xl">
              A handful of things I&apos;m <span className="italic font-light">proud</span> of.
            </h2>
          </div>
          <p className="text-ink/60 max-w-sm text-[14px] leading-relaxed">
            A slice of recent client work, side projects, and open-source experiments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-5 md:gap-6">
          {projects.map((p, i) => {
            const span = i % 5 === 0 || i % 5 === 3 ? 'md:col-span-4' : 'md:col-span-2';
            const isActive = active === p.id;
            return (
              <a
                key={p.id}
                href={p.link}
                onMouseEnter={() => setActive(p.id)}
                onMouseLeave={() => setActive(null)}
                className={`group relative ${span} reveal rounded-2xl overflow-hidden border border-ink/10 bg-paper-dim hover:border-ink/30 transition-all duration-500`}
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/10 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500" />
                  <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-paper/85 backdrop-blur px-3 py-1 text-[11px] font-mono text-ink">
                    <span className={`h-1.5 w-1.5 rounded-full bg-current ${accentMap[p.accent] || 'text-copper'}`} />
                    {p.category}
                  </div>
                  <div className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-paper text-ink translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>
                <div className="p-5 md:p-6">
                  <div className="flex items-center justify-between text-[11px] font-mono text-ink/50 mb-2">
                    <span>{p.year}</span>
                    <span>{p.tech.slice(0, 3).join(' / ')}</span>
                  </div>
                  <h3 className="font-display text-xl md:text-2xl text-ink leading-tight">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] text-ink/65 leading-relaxed line-clamp-2">
                    {p.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="inline-flex items-center rounded-full border border-ink/15 bg-paper px-2.5 py-1 text-[11px] font-mono text-ink/70"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div
                  className={`pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-copper origin-left transition-transform duration-500 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

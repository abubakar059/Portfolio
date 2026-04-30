import { ArrowDownRight, Sparkles, MapPin } from 'lucide-react';
import { profile, stats } from '@/data/mock';

export default function Hero() {
  return (
    <section id="top" className="relative pt-28 md:pt-36 pb-16 md:pb-24 overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-paper via-paper to-paper-dim" />
      <div className="absolute inset-0 -z-10 opacity-[0.18] pointer-events-none grain" />
      <div className="absolute -top-32 -right-24 h-[28rem] w-[28rem] rounded-full bg-copper/15 blur-3xl -z-10" />
      <div className="absolute -bottom-40 -left-20 h-[26rem] w-[26rem] rounded-full bg-sage/15 blur-3xl -z-10" />

      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex items-center gap-2 text-[12px] font-mono tracking-wide text-ink/60 mb-6 reveal">
          <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_0_4px_rgba(16,185,129,0.15)]" />
          {profile.availability}
          <span className="mx-2 text-ink/25">/</span>
          <MapPin className="h-3 w-3" />
          {profile.location}
        </div>

        <h1 className="font-display text-[44px] leading-[1.02] sm:text-6xl md:text-7xl lg:text-[88px] tracking-tight text-ink reveal">
          Building the web,<br />
          <span className="italic font-light text-ink/85">one honest </span>
          <span className="relative inline-block">
            <span className="italic font-light text-ink/85">detail</span>
            <svg
              className="absolute -bottom-2 left-0 w-full"
              viewBox="0 0 200 12"
              fill="none"
              preserveAspectRatio="none"
            >
              <path
                d="M2 9 C 50 2, 150 2, 198 9"
                stroke="#B8733A"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="italic font-light text-ink/85"> at a time.</span>
        </h1>

        <div className="mt-8 grid md:grid-cols-[1.3fr_1fr] gap-10 items-end reveal">
          <p className="text-ink/70 text-base md:text-lg max-w-xl leading-relaxed">
            {profile.tagline} I&apos;m{' '}
            <span className="text-ink font-medium">
              {profile.firstName} {profile.lastName}
            </span>{' '}
            — a Software Engineer & Web Developer based in Pakistan,
            currently crafting products at Solvixcore.
          </p>

          <div className="flex flex-wrap items-center gap-3 md:justify-end">
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-ink text-paper px-5 py-3 text-sm hover:bg-ink/90 transition-colors"
            >
              View selected work
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-5 py-3 text-sm text-ink hover:border-ink transition-colors"
            >
              <Sparkles className="h-4 w-4 text-copper" />
              Say hello
            </a>
          </div>
        </div>

        <div className="mt-16 md:mt-24 grid grid-cols-2 md:grid-cols-4 gap-px bg-ink/10 border border-ink/10 rounded-2xl overflow-hidden reveal">
          {stats.map((s) => (
            <div
              key={s.label}
              className="bg-paper px-5 py-6 md:py-8 flex flex-col gap-1 hover:bg-paper-dim transition-colors"
            >
              <span className="font-display text-3xl md:text-4xl text-ink">{s.value}</span>
              <span className="text-[12px] font-mono uppercase tracking-wider text-ink/55">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { testimonials } from '@/data/mock';
import { Quote } from 'lucide-react';

export default function Testimonials() {
  return (
    <section className="relative py-20 md:py-28 bg-ink text-paper overflow-hidden">
      <div className="absolute inset-0 opacity-[0.08] pointer-events-none grain" />
      <div className="absolute -top-24 left-1/3 h-80 w-80 rounded-full bg-copper/20 blur-3xl" />

      <div className="mx-auto max-w-7xl px-5 md:px-8 relative">
        <div className="mb-14 reveal">
          <div className="text-[12px] font-mono uppercase tracking-[0.2em] text-copper mb-5">
            ( 05 ) &nbsp; Kind Words
          </div>
          <h2 className="font-display text-4xl md:text-5xl tracking-tight leading-[1.05] max-w-2xl">
            What people I&apos;ve worked with <span className="italic font-light">say</span>.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-5 md:gap-6">
          {testimonials.map((t, i) => (
            <figure
              key={t.id}
              className="reveal relative rounded-2xl border border-paper/10 bg-paper/[0.03] backdrop-blur-sm p-6 md:p-7 hover:bg-paper/[0.06] transition-colors"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <Quote className="h-5 w-5 text-copper mb-4" />
              <blockquote className="text-paper/85 text-[15px] leading-relaxed">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 pt-5 border-t border-paper/10">
                <div className="font-display text-[15px]">{t.name}</div>
                <div className="font-mono text-[11px] tracking-wide text-paper/50 mt-0.5">
                  {t.role}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

import { profile, navLinks } from '@/data/mock';
import { Linkedin, Mail, ArrowUp, MessageCircle } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative bg-ink text-paper">
      <div className="absolute inset-0 opacity-[0.06] pointer-events-none grain" />
      <div className="mx-auto max-w-7xl px-5 md:px-8 pt-20 pb-10 relative">
        <div className="grid md:grid-cols-12 gap-10 md:gap-16">
          <div className="md:col-span-6">
            <div className="text-[12px] font-mono uppercase tracking-[0.2em] text-copper mb-5">
              Let&apos;s build something good
            </div>
            <h3 className="font-display text-4xl md:text-6xl leading-[1.02] tracking-tight">
              Got an idea? <br />
              <a
                href={`mailto:${profile.email}`}
                className="italic font-light underline decoration-copper decoration-2 underline-offset-[10px] hover:text-copper transition-colors"
              >
                Let&apos;s make it real.
              </a>
            </h3>
          </div>

          <div className="md:col-span-3">
            <div className="text-[11px] font-mono uppercase tracking-wider text-paper/40 mb-4">
              Navigate
            </div>
            <ul className="space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-paper/80 hover:text-copper text-[14px] transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <div className="text-[11px] font-mono uppercase tracking-wider text-paper/40 mb-4">
              Elsewhere
            </div>
            <ul className="space-y-2.5">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 text-paper/80 hover:text-copper text-[14px] transition-colors"
                >
                  <Mail className="h-3.5 w-3.5" /> Email
                </a>
              </li>
              <li>
                <a
                  href={profile.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-paper/80 hover:text-copper text-[14px] transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-paper/80 hover:text-copper text-[14px] transition-colors"
                >
                  <Linkedin className="h-3.5 w-3.5" /> LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-paper/10 flex flex-wrap items-center justify-between gap-4">
          <p className="text-[12px] font-mono text-paper/50">
            © {year} {profile.name}. Crafted with care in {profile.location.split(',')[0]}.
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-2 text-[12px] font-mono text-paper/70 hover:text-copper transition-colors"
          >
            Back to top
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-paper/20 group-hover:border-copper group-hover:bg-copper group-hover:text-ink transition-colors">
              <ArrowUp className="h-3.5 w-3.5" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}

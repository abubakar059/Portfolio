'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { profile } from '@/data/mock';
import {
  Mail,
  Linkedin,
  ArrowUpRight,
  MessageCircle,
  Send,
} from 'lucide-react';

// WhatsApp expects the number in international format without "+" or spaces
const WHATSAPP_NUMBER = '923126513112';
const EMAIL_ADDRESS = 'abubakarsayyab17@gmail.com';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    if (!form.name.trim() || !form.message.trim()) {
      toast.error('A little more detail, please', {
        description: 'Name and message are required to continue.',
      });
      return false;
    }
    return true;
  };

  const buildBody = () => {
    const lines = [
      `Hi Muhammad,`,
      ``,
      form.message.trim(),
      ``,
      `— ${form.name.trim()}${form.email.trim() ? ` (${form.email.trim()})` : ''}`,
    ];
    return lines.join('\n');
  };

  const openWhatsApp = () => {
    if (!validate()) return;
    const text = encodeURIComponent(buildBody());
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    toast.success('Opening WhatsApp…', {
      description: 'Finish sending your message in the WhatsApp window.',
    });
  };

  const openEmail = () => {
    if (!validate()) return;
    const subject = encodeURIComponent(
      `Portfolio inquiry from ${form.name.trim()}`
    );
    const body = encodeURIComponent(buildBody());
    window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${subject}&body=${body}`;
    toast.success('Opening your email app…', {
      description: 'Your draft is ready to send.',
    });
  };

  return (
    <section id="contact" className="relative py-20 md:py-32 bg-paper-dim">
      <div className="absolute inset-0 opacity-[0.12] pointer-events-none grain" />
      <div className="mx-auto max-w-7xl px-5 md:px-8 relative">
        <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-start">
          <div className="md:col-span-5 reveal">
            <div className="text-[12px] font-mono uppercase tracking-[0.2em] text-copper mb-5">
              ( 06 ) &nbsp; Contact
            </div>
            <h2 className="font-display text-4xl md:text-5xl tracking-tight text-ink leading-[1.05]">
              Have a project in <span className="italic font-light">mind?</span>
            </h2>
            <p className="mt-6 text-ink/70 text-[15px] leading-relaxed max-w-md">
              Drop your details below and hit <strong>WhatsApp</strong> for a
              quick chat, or <strong>Email</strong> for something longer —
              either way your message gets pre-filled, you just have to tap send.
            </p>

            <div className="mt-8 space-y-3">
              <a
                href={`mailto:${EMAIL_ADDRESS}`}
                className="group flex items-center justify-between rounded-xl border border-ink/10 bg-paper px-4 py-3.5 hover:border-ink/25 transition-colors"
              >
                <span className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink/5 text-ink group-hover:bg-copper group-hover:text-paper transition-colors">
                    <Mail className="h-4 w-4" />
                  </span>
                  <span className="text-[14px] text-ink">{EMAIL_ADDRESS}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-ink/40 group-hover:text-ink transition-colors" />
              </a>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between rounded-xl border border-ink/10 bg-paper px-4 py-3.5 hover:border-ink/25 transition-colors"
              >
                <span className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink/5 text-ink group-hover:bg-[#25D366] group-hover:text-paper transition-colors">
                    <MessageCircle className="h-4 w-4" />
                  </span>
                  <span className="text-[14px] text-ink">
                    WhatsApp · +92 312 6513112
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-ink/40 group-hover:text-ink transition-colors" />
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between rounded-xl border border-ink/10 bg-paper px-4 py-3.5 hover:border-ink/25 transition-colors"
              >
                <span className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink/5 text-ink group-hover:bg-copper group-hover:text-paper transition-colors">
                    <Linkedin className="h-4 w-4" />
                  </span>
                  <span className="text-[14px] text-ink">
                    Connect on LinkedIn
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-ink/40 group-hover:text-ink transition-colors" />
              </a>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              openWhatsApp();
            }}
            className="md:col-span-7 reveal rounded-2xl border border-ink/10 bg-paper p-6 md:p-8 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-ink/55 mb-2">
                  Your name
                </label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Jane Cooper"
                  className="w-full bg-transparent border-b border-ink/15 focus:border-ink py-2 text-ink placeholder:text-ink/30 outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-ink/55 mb-2">
                  Email <span className="text-ink/35">(optional)</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="jane@studio.com"
                  className="w-full bg-transparent border-b border-ink/15 focus:border-ink py-2 text-ink placeholder:text-ink/30 outline-none transition-colors"
                />
              </div>
            </div>
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wider text-ink/55 mb-2">
                Tell me about the project
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={5}
                placeholder="A few lines about what you're building, timelines, and how I can help."
                className="w-full bg-transparent border-b border-ink/15 focus:border-ink py-2 text-ink placeholder:text-ink/30 outline-none resize-none transition-colors"
              />
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
              <p className="text-[12px] text-ink/50 font-mono">
                Choose how you&apos;d like to reach out
              </p>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={openEmail}
                  className="group inline-flex items-center gap-2 rounded-full border border-ink/20 px-5 py-3 text-sm text-ink hover:border-ink hover:bg-ink hover:text-paper transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  Email
                </button>
                <button
                  type="submit"
                  className="group inline-flex items-center gap-2 rounded-full bg-ink text-paper px-5 py-3 text-sm hover:bg-ink/90 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send on WhatsApp
                  <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

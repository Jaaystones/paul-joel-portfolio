import { useEffect, useState } from 'react';
import FadeUp from './ui/FadeUp';
import Section from './ui/Section';
import { scrollToSection } from '@/lib/scroll';
import { SITE } from '@/lib/site';

type CopyState = 'idle' | 'copied' | 'failed';

const Contact = () => {
  const [copy, setCopy] = useState<CopyState>('idle');

  useEffect(() => {
    if (copy === 'idle') return;
    const t = window.setTimeout(() => setCopy('idle'), 2200);
    return () => window.clearTimeout(t);
  }, [copy]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopy('copied');
    } catch {
      setCopy('failed');
    }
  };

  return (
    <Section id="contact" className="lg:min-h-[100dvh]" innerClassName="pb-12">
      <FadeUp className="glass rounded-3xl p-6 sm:p-8">
        <div className="glass mb-5 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 sm:mb-6">
          <span className="relative flex h-2 w-2">
            <span className="absolute inset-0 rounded-full bg-signal opacity-60 motion-safe:animate-ping" />
            <span className="relative h-2 w-2 rounded-full bg-signal" />
          </span>
          <span className="text-xs font-semibold uppercase tracking-[0.1em] text-ink">Available for opportunities</span>
        </div>

        <h2 className="font-display text-[2.45rem] font-semibold leading-[0.98] tracking-[-0.035em] text-ink sm:text-[3.5rem]">
          Let&apos;s build something reliable.
        </h2>
        <p className="mt-5 max-w-md text-[16px] leading-[1.65] tracking-[-0.01em] text-ink/90 sm:text-[18px]">
          Hiring for backend, platform or DevOps work, or have a system that needs untangling? I&apos;m
          based in {SITE.location} and work remotely with teams anywhere.
        </p>

        <p className="mt-6 text-[15px] text-ink sm:text-[16px]">
          <span className="mr-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft">Email</span>
          <a
            href={`mailto:${SITE.email}`}
            className="break-all font-medium underline decoration-ink/35 underline-offset-4 hover:decoration-ink"
          >
            {SITE.email}
          </a>
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button type="button" onClick={copyEmail} className="btn-ink min-w-[8.5rem] justify-center">
            {copy === 'copied' ? 'Copied ✓' : copy === 'failed' ? 'Copy failed' : 'Copy Email'}
          </button>
          <a
            href={`mailto:${SITE.email}`}
            className="btn-ghost"
          >
            Send Email <span aria-hidden>↗</span>
          </a>
          <span role="status" aria-live="polite" className="sr-only">
            {copy === 'copied' ? 'Email address copied' : copy === 'failed' ? 'Could not copy email address' : ''}
          </span>
        </div>

        <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-ink/[0.12] pt-6 text-[13px] font-medium text-ink-soft">
          <div className="flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-ink font-display text-[12px] font-semibold text-on-ink">
              PJ
            </span>
            <span className="font-display text-sm font-semibold tracking-tight text-ink">
              © {new Date().getFullYear()} {SITE.fullName}
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a href={SITE.github} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ink">
              GitHub
            </a>
            <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ink">
              LinkedIn
            </a>
            <button
              type="button"
              onClick={() => scrollToSection('home')}
              className="cursor-pointer font-mono text-xs uppercase transition-colors hover:text-ink"
            >
              Top ↑
            </button>
          </div>
        </footer>
      </FadeUp>
    </Section>
  );
};

export default Contact;

import { useEffect, useState } from 'react';
import { motion, useScroll } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { scrollToSection } from '@/lib/scroll';
import ThemeToggle from './ThemeToggle';

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
] as const;

type SectionId = (typeof NAV_ITEMS)[number]['id'];

const Navigation = () => {
  const [active, setActive] = useState<SectionId>('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();

  // Highlight whichever section crosses the middle of the viewport.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id as SectionId);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const go = (id: string) => {
    setMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-40 px-3 sm:top-4 sm:px-6 lg:px-10">
      <div className="pointer-events-auto relative mx-auto max-w-5xl">
        <nav
          aria-label="Primary"
          className="relative flex items-center justify-between gap-2 overflow-hidden rounded-full border border-ink/10 bg-surface/95 px-2 py-1.5 shadow-[0_8px_30px_rgba(20,22,18,0.08)] backdrop-blur-md sm:px-2.5 sm:py-2"
        >
          <button
            type="button"
            onClick={() => go('home')}
            aria-label="Paul Joel, back to top"
            className="group flex min-w-0 shrink-0 cursor-pointer items-center gap-2.5 rounded-full py-0.5 pl-1 pr-2 text-left"
          >
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ink font-display text-[12px] font-semibold tracking-tight text-on-ink transition-transform duration-200 group-hover:scale-105">
              PJ
            </span>
            <span className="truncate font-display text-[13px] font-semibold tracking-tight text-ink sm:text-sm md:hidden lg:inline">
              Paul Joel
            </span>
          </button>

          <ul className="hidden items-center gap-0.5 rounded-full bg-ink/[0.05] p-1 md:flex">
            {NAV_ITEMS.map(({ id, label }) => (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => go(id)}
                  aria-current={active === id ? 'true' : undefined}
                  className={cn(
                    'cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium tracking-[-0.01em] transition-colors duration-200',
                    active === id ? 'bg-ink text-on-ink shadow-sm' : 'text-ink/65 hover:bg-surface hover:text-ink',
                  )}
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>

          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => go('contact')}
              className="hidden cursor-pointer items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-medium tracking-[-0.01em] text-on-ink transition-[background-color,transform] hover:bg-ink-hover active:scale-[0.98] motion-safe:hover:scale-[1.02] sm:inline-flex"
            >
              Let&apos;s Talk <span aria-hidden className="text-[11px] opacity-75">↗</span>
            </button>
            <button
              type="button"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((o) => !o)}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-ink/15 bg-surface text-ink transition-transform active:scale-95 md:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>

          {/* Reading progress */}
          <div className="pointer-events-none absolute inset-x-6 bottom-0 h-[2px] overflow-hidden rounded-full bg-ink/[0.06] sm:inset-x-8">
            <motion.div className="h-full origin-left bg-ink/75" style={{ scaleX: scrollYProgress }} />
          </div>
        </nav>

        {menuOpen && (
          <ul
            id="mobile-menu"
            className="absolute inset-x-0 top-full mt-2 grid gap-1 rounded-3xl border border-ink/10 bg-surface/95 p-2 shadow-[0_16px_40px_rgba(20,22,18,0.12)] backdrop-blur-md md:hidden"
          >
            {NAV_ITEMS.map(({ id, label }) => (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => go(id)}
                  aria-current={active === id ? 'true' : undefined}
                  className={cn(
                    'flex w-full cursor-pointer items-center justify-between rounded-2xl px-4 py-3 text-left text-[15px] font-medium tracking-[-0.01em]',
                    active === id ? 'bg-ink text-on-ink' : 'text-ink hover:bg-ink/[0.05]',
                  )}
                >
                  {label}
                  <span aria-hidden className="font-mono text-[11px] opacity-60">
                    {String(NAV_ITEMS.findIndex((n) => n.id === id) + 1).padStart(2, '0')}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </header>
  );
};

export default Navigation;

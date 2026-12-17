import { motion, useReducedMotion } from 'framer-motion';
import { scrollToSection } from '@/lib/scroll';
import { SITE } from '@/lib/site';

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const Hero = () => {
  const reduce = useReducedMotion();

  return (
    <section
      id="home"
      tabIndex={-1}
      className="flex min-h-[100dvh] items-start focus:outline-none lg:items-center"
    >
      {/* Bottom padding on mobile keeps the text clear of the portrait below it */}
      <div className="mx-auto w-full max-w-7xl px-5 pb-[46dvh] pt-28 sm:px-6 sm:pt-32 lg:px-12 lg:py-28">
        <motion.div
          className="max-w-xl lg:max-w-[33rem] xl:max-w-[36rem]"
          variants={reduce ? undefined : container}
          initial={reduce ? false : 'hidden'}
          animate="visible"
        >
          <motion.p
            variants={item}
            className="mb-5 inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink-soft sm:text-xs"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-signal" />
            {SITE.location} · Remote worldwide
          </motion.p>

          <motion.h1
            variants={item}
            className="font-display text-[2.9rem] font-semibold leading-[0.95] tracking-[-0.035em] text-ink sm:text-6xl lg:text-[5rem]"
          >
            Hi, I&apos;m <br />
            {SITE.name}.
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-5 max-w-lg text-[16px] leading-[1.62] tracking-[-0.01em] text-ink/90 sm:mt-6 sm:text-[19px]"
          >
            Senior software engineer building the backend systems, cloud infrastructure and
            event-driven services that products quietly depend on.
          </motion.p>

          <motion.div variants={item} className="mt-7 flex flex-wrap items-center gap-3 sm:mt-9">
            <button type="button" onClick={() => scrollToSection('projects')} className="btn-ink">
              View Projects
            </button>
            <a href={SITE.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              Resume (PDF) <span aria-hidden>↗</span>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

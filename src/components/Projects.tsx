import { lazy, Suspense, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import FadeUp from './ui/FadeUp';
import Section from './ui/Section';

const ProjectDetailDialog = lazy(() => import('./ProjectDetailDialog.tsx'));

export type Project = {
  title: string;
  tagline: string;
  description: string;
  image: string;
  gallery?: string[];
  tech: string[];
  github?: string;
  demo?: string;
};

const normalizeUrl = (url?: string): string | undefined => {
  if (!url || url === 'undefined') return undefined;
  return url.startsWith('http://') || url.startsWith('https://') ? url : `https://${url}`;
};

const PROJECTS: Project[] = [
  {
    title: 'Sugar Queen Bead Business',
    tagline: 'E-commerce landing page for a handcrafted bead brand',
    description:
      'E-commerce landing page for Sugar Queen, a handcrafted bead business. Focused on brand storytelling, product showcase, and conversion-optimised layout.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&h=800&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1559028012-481c04fa702d?w=1200&h=800&fit=crop',
    ],
    tech: ['React', 'Next.js', 'Docker', 'Tailwind CSS'],
    github: 'https://github.com/Jaaystones/sugar-queen-landing-page',
    demo: 'https://sugar-queen-landing-page.onrender.com',
  },
  {
    title: 'E Africa Website',
    tagline: 'Corporate site for a pan-African digital solutions firm',
    description:
      'Corporate website for E Africa Services — a pan-African digital solutions firm. Includes service listings, case studies, and a contact pipeline.',
    image: '/e-africa copy.png',
    gallery: [
      '/e-africa copy.png',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=800&fit=crop',
    ],
    tech: ['TypeScript', 'Next.js', 'PostgreSQL', 'Apache Kafka'],
    github: 'https://github.com/Jaaystones/enterprise-ui',
    demo: 'https://www.eafricaservices.com/',
  },
  {
    title: 'Spotter Logistics',
    tagline: 'Truck logistics platform with real-time load tracking',
    description:
      'Full-stack truck logistics management platform. Drivers, dispatchers, and admins each get tailored dashboards with real-time load tracking.',
    image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1200&h=800&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1200&h=800&fit=crop',
    ],
    tech: ['Django', 'React', 'Python', 'PostgreSQL', 'Redis'],
    github: 'https://github.com/Jaaystones/spotter_api',
    demo: 'https://spotter-client.onrender.com/',
  },
  {
    title: 'Iriju Alufaa',
    tagline: 'AI assistant for sermon preparation and graphics',
    description:
      'AI-powered pastor assistant that renders Bible passages with rich contextual captions and automatically formats sermon graphics for social media.',
    image: '/iriju.png',
    gallery: [
      '/iriju.png',
      'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=1200&h=800&fit=crop',
    ],
    tech: ['FastAPI', 'React', 'Python', 'PostgreSQL'],
    // Private repo — linking to profile instead
    github: 'https://github.com/Jaaystones',
    demo: 'https://www.irijuai.com/',
  },
  {
    title: 'GosPool App',
    tagline: 'Carpooling for church communities',
    description:
      'Ride-sharing platform built specifically for church communities. Members can post, join, and manage carpools to services and events.',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200&h=800&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&h=800&fit=crop',
    ],
    tech: ['TypeScript', 'Vite', 'Tailwind CSS', 'PostgreSQL'],
    github: 'https://github.com/Jaaystones/MindWave_v3',
    demo: 'https://www.gospool.com/',
  },
  {
    title: 'Eventnoire Event Platform',
    tagline: 'AI-assisted event discovery for the Black community',
    description:
      'AI-assisted event scheduling and discovery platform for the Black community. Features intelligent venue matching and automated social promotion.',
    image: '/event-noire.png',
    gallery: [
      '/event-noire.png',
      'https://images.unsplash.com/photo-1511578314322-379afb476865?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1515169067868-5387ec356754?w=1200&h=800&fit=crop',
    ],
    tech: ['TypeScript', 'Redis', 'PostgreSQL', 'Docker'],
    // Private repo — linking to profile instead
    github: 'https://github.com/Jaaystones',
    demo: 'https://www.eventnoire.com',
  },
];

const fallbackToPlaceholder = (e: React.SyntheticEvent<HTMLImageElement>) => {
  const img = e.currentTarget;
  if (!img.dataset.fallback) {
    img.dataset.fallback = 'true';
    img.src = '/placeholder.svg';
  }
};

type RowProps = {
  project: Project;
  index: number;
  open: boolean;
  onToggle: () => void;
  onOpenCaseStudy: () => void;
  reduce: boolean;
};

const ProjectRow = ({ project, index, open, onToggle, onOpenCaseStudy, reduce }: RowProps) => {
  const demoUrl = normalizeUrl(project.demo);
  const codeUrl = normalizeUrl(project.github);
  const panelId = `project-panel-${index}`;

  return (
    <li className="py-4">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={panelId}
        className="group flex w-full cursor-pointer items-center justify-between gap-3.5 text-left"
      >
        <span className="flex min-w-0 items-center gap-3.5">
          <img
            src={project.image}
            alt=""
            loading="lazy"
            decoding="async"
            onError={fallbackToPlaceholder}
            className="h-12 w-20 shrink-0 rounded-lg border border-ink/10 bg-paper-deep object-cover"
          />
          <span className="min-w-0">
            <span className="flex items-baseline gap-2">
              <span className="font-mono text-[11px] font-medium tabular-nums text-ink-muted">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="truncate font-display text-lg font-semibold tracking-[-0.02em] text-ink transition-transform duration-200 group-hover:translate-x-0.5 sm:text-[1.3rem]">
                {project.title}
              </span>
            </span>
            <span className="mt-0.5 block truncate text-[13px] tracking-[-0.01em] text-ink-soft sm:text-[14px]">
              {project.tagline}
            </span>
          </span>
        </span>
        <span
          aria-hidden
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink/15 text-sm font-medium transition-colors group-hover:bg-ink group-hover:text-on-ink"
        >
          {open ? '−' : '+'}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            key="panel"
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="space-y-3.5 pt-4 text-[14px] leading-[1.65] text-ink/90 sm:text-[15px]">
              <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-ink/10 bg-paper-deep">
                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                  loading="lazy"
                  decoding="async"
                  onError={fallbackToPlaceholder}
                  className="h-full w-full object-cover"
                />
              </div>
              <p>{project.description}</p>
              <ul className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <li key={t} className="tag">
                    {t}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                {demoUrl && (
                  <a href={demoUrl} target="_blank" rel="noopener noreferrer" className="btn-ink px-4 py-2 text-[13px]">
                    Live Site <span aria-hidden>↗</span>
                  </a>
                )}
                {codeUrl && (
                  <a href={codeUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost bg-surface px-4 py-2 text-[13px]">
                    Code <span aria-hidden>↗</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={onOpenCaseStudy}
                  className="cursor-pointer px-2 py-2 text-[13px] font-medium text-ink-soft underline decoration-ink/30 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
                >
                  Case study
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
};

const Projects = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [caseStudy, setCaseStudy] = useState<Project | null>(null);
  const reduce = useReducedMotion() ?? false;

  return (
    <Section id="projects">
      <FadeUp>
        <p className="eyebrow">Selected Work</p>
        <h2 className="section-title mb-6">Things I&apos;ve built.</h2>
      </FadeUp>

      <FadeUp delay={0.05} className="glass rounded-2xl px-4 sm:px-5">
        <ul className="divide-y divide-ink/10">
          {PROJECTS.map((project, index) => (
            <ProjectRow
              key={project.title}
              project={project}
              index={index}
              open={openIndex === index}
              onToggle={() => setOpenIndex((cur) => (cur === index ? null : index))}
              onOpenCaseStudy={() => setCaseStudy(project)}
              reduce={reduce}
            />
          ))}
        </ul>
      </FadeUp>

      {caseStudy && (
        <Suspense fallback={null}>
          <ProjectDetailDialog
            project={caseStudy}
            open
            shouldReduceMotion={reduce}
            onOpenChange={(open) => !open && setCaseStudy(null)}
          />
        </Suspense>
      )}
    </Section>
  );
};

export default Projects;

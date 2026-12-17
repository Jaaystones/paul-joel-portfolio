import FadeUp from './ui/FadeUp';
import Section from './ui/Section';
import { scrollToSection } from '@/lib/scroll';
import { SITE } from '@/lib/site';

const STATS = [
  { value: '5+', label: 'Years of experience' },
  { value: '7', label: 'Engineering roles' },
  { value: '800+', label: 'Tests on payments & KYC' },
  { value: '8', label: 'Certifications' },
];

const About = () => (
  <Section id="about">
    <FadeUp className="glass rounded-3xl p-6 sm:p-8">
      <p className="eyebrow">About Me</p>
      <h2 className="section-title">Backend engineer &amp; cloud builder.</h2>

      <p className="mt-4 text-[15px] leading-[1.65] tracking-[-0.01em] text-ink/85 sm:mt-5 sm:text-[17px]">
        I trained as a petroleum engineer and moved into software through ALX Africa. Since then
        I&apos;ve designed REST APIs, payment and identity services, Kafka pipelines and AWS
        infrastructure, and I care as much about tests, monitoring and cloud cost as about shipping
        the feature.
      </p>

      <dl className="mt-7 grid grid-cols-2 gap-4 border-y border-ink/[0.12] py-5 sm:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className="flex flex-col-reverse">
            <dt className="mt-1 text-xs font-medium leading-snug text-ink-soft sm:text-[13px]">{s.label}</dt>
            <dd className="font-display text-3xl font-semibold tabular-nums tracking-[-0.03em] text-ink sm:text-4xl">
              {s.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <a href={SITE.resumeUrl} download={SITE.resumeFileName} className="btn-ink px-5 py-3 text-[13px] sm:text-[14px]">
          Download Resume <span aria-hidden>↓</span>
        </a>
        <button
          type="button"
          onClick={() => scrollToSection('experience')}
          className="btn-ghost bg-surface px-5 py-3 text-[13px] sm:text-[14px]"
        >
          View Experience
        </button>
      </div>
    </FadeUp>
  </Section>
);

export default About;

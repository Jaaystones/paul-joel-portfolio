import FadeUp from './ui/FadeUp';
import Section from './ui/Section';

type Role = {
  role: string;
  company: string;
  dates: string;
  highlight: string;
};

const ROLES: Role[] = [
  {
    role: 'Senior Backend & DevOps Engineer',
    company: 'Expert Listing',
    dates: 'Oct 2026 – Now',
    highlight:
      'Built a crypto-to-naira payments product, a double-entry naira wallet and tiered KYC with Smile ID. Led an AWS cost and security audit targeting ~27% lower spend.',
  },
  {
    role: 'Senior Software Engineer',
    company: 'E-Africa',
    dates: '2024 – Now',
    highlight:
      'Production REST APIs in Node.js and TypeScript, Kafka event streaming for onboarding and billing, and 100+ tests at 90%+ coverage.',
  },
  {
    role: 'AI Software Engineer',
    company: 'Punch LLC',
    dates: '2025 – 2026',
    highlight: 'Backend services for AI features, including a production chatbot built on external AI APIs.',
  },
  {
    role: 'Software Engineer',
    company: 'Mark Patteson Software Inc',
    dates: '2025',
    highlight: 'Node.js APIs, MongoDB schema tuning, Kafka billing pipelines and Terraform-managed Lambda and DynamoDB.',
  },
  {
    role: 'DevOps Engineer',
    company: 'Practical DevOps',
    dates: '2024 – 2025',
    highlight: 'CI/CD for 30+ deployments a week, Terraform infrastructure that cut hosting cost 35%, and 99.9% uptime.',
  },
  {
    role: 'Backend Engineer',
    company: 'Max Migold',
    dates: '2023 – 2024',
    highlight: 'Node.js and MongoDB services handling 10,000+ requests a minute under 150 ms.',
  },
  {
    role: 'Software Engineer Intern',
    company: 'ALX Africa',
    dates: '2021 – 2023',
    highlight: 'Server automation in Bash, SSL/TLS automation and API documentation with Swagger.',
  },
];

const CERTIFICATIONS = [
  'AWS · DevOps on AWS',
  'AWS · Cloud Computing & Storage',
  'ALX · Software Engineering',
  'ALX · AI for Devs',
  'ALX · AI & Career Essentials',
  'DataCamp · Associate Data Scientist',
  'Cisco · Networking Basics',
  'Ensign College · Technical Support Engineer',
];

const Experience = () => (
  <Section id="experience">
    <FadeUp>
      <p className="eyebrow">Experience</p>
      <h2 className="section-title mb-6">Five years of production work.</h2>
    </FadeUp>

    <FadeUp delay={0.05} className="glass rounded-2xl px-4 sm:px-5">
      <ol className="divide-y divide-ink/10">
        {ROLES.map((r) => (
          <li key={`${r.company}-${r.role}`} className="py-4">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-ink sm:text-xl">{r.role}</h3>
              <span className="shrink-0 whitespace-nowrap rounded-full bg-ink/[0.06] px-2.5 py-0.5 font-mono text-[11px] font-medium tabular-nums text-ink-muted">
                {r.dates}
              </span>
            </div>
            <p className="mt-0.5 text-[13px] font-medium tracking-[-0.01em] text-ink-soft sm:text-sm">{r.company}</p>
            <p className="mt-1.5 text-[14px] leading-[1.6] tracking-[-0.01em] text-ink/85 sm:text-[15px]">{r.highlight}</p>
          </li>
        ))}
      </ol>
    </FadeUp>

    <FadeUp delay={0.1} className="glass mt-3.5 rounded-2xl p-5">
      <div>
        <div className="mb-3 flex items-baseline justify-between gap-4">
          <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-ink sm:text-xl">Certifications</h3>
          <span className="font-mono text-xs font-medium tabular-nums text-ink-muted">
            {String(CERTIFICATIONS.length).padStart(2, '0')}
          </span>
        </div>
        <ul className="flex flex-wrap gap-1.5">
          {CERTIFICATIONS.map((c) => (
            <li key={c} className="tag">
              {c}
            </li>
          ))}
        </ul>
      </div>
    </FadeUp>
  </Section>
);

export default Experience;

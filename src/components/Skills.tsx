import FadeUp from './ui/FadeUp';
import Section from './ui/Section';

const GROUPS = [
  {
    title: 'Languages & Frameworks',
    items: ['TypeScript', 'JavaScript', 'Python', 'SQL', 'Node.js', 'Express', 'Django', 'Flask', 'FastAPI', 'React'],
  },
  {
    title: 'Architecture & APIs',
    items: ['Kafka', 'Event-driven systems', 'Serverless', 'REST', 'OAuth2 / JWT', 'OpenAPI', 'Webhooks (HMAC)'],
  },
  {
    title: 'Data & AI',
    items: ['PostgreSQL / PostGIS', 'MongoDB', 'MySQL', 'Redis', 'Pandas', 'scikit-learn', 'AI API integration'],
  },
  {
    title: 'Cloud & DevOps',
    items: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'Jenkins', 'CloudWatch'],
  },
];

const Skills = () => (
  <Section id="skills">
    <FadeUp>
      <p className="eyebrow">Skills &amp; Tools</p>
      <h2 className="section-title mb-6">A backend-first toolkit.</h2>
    </FadeUp>

    <div className="space-y-3.5">
      {GROUPS.map((group, i) => (
        <FadeUp key={group.title} delay={i * 0.06} className="glass rounded-2xl p-5">
          <article>
            <div className="mb-3 flex items-baseline justify-between gap-4">
              <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-ink sm:text-[1.3rem]">
                {group.title}
              </h3>
              <span className="font-mono text-xs font-medium tabular-nums text-ink-muted">
                {String(i + 1).padStart(2, '0')}
              </span>
            </div>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <li key={skill} className="pill">
                  {skill}
                </li>
              ))}
            </ul>
          </article>
        </FadeUp>
      ))}
    </div>
  </Section>
);

export default Skills;

import { skillGroups } from '../../data/portfolio'
import { Container } from '../layout/Container'
import { SectionHeading } from '../ui/SectionHeading'

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-t border-ink-border/70 py-20 sm:py-24"
      aria-labelledby="skills-title"
    >
      <Container>
        <SectionHeading
          id="skills-title"
          eyebrow="Core toolkit"
          title="Skills"
          description="A snapshot of the technologies and tools I use and explore."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group) => (
            <article
              key={group.name}
              className="group rounded-2xl border border-ink-border bg-ink-900 p-5 transition duration-200 hover:-translate-y-0.5 hover:border-accent/50 sm:p-6"
            >
              <div className="mb-5 flex items-center justify-between">
                <h3 className="font-display font-semibold text-copy">
                  {group.name}
                </h3>
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-accent/80"
                />
              </div>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map(({ name, icon: Icon }) => (
                  <li
                    key={name}
                    className="inline-flex items-center gap-2 rounded-lg border border-ink-border/80 bg-ink-950/60 px-3 py-2 text-sm text-copy-muted transition-colors group-hover:border-ink-border"
                  >
                    <Icon aria-hidden="true" className="text-accent" size={16} />
                    {name}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}

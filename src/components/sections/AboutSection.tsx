import { FiBriefcase, FiCompass, FiCpu, FiTarget } from 'react-icons/fi'
import { aboutMe } from '../../data/portfolio'
import { Container } from '../layout/Container'
import { SectionHeading } from '../ui/SectionHeading'

const highlights = [
  {
    label: 'Current role',
    value: aboutMe.currentRole,
    icon: FiBriefcase,
  },
  {
    label: 'Exploring',
    value: 'AI-powered applications',
    icon: FiCpu,
  },
  {
    label: 'Career goal',
    value: 'Grow through an internship',
    icon: FiTarget,
  },
]

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-t border-ink-border/70 py-20 sm:py-24"
      aria-labelledby="about-title"
    >
      <Container>
        <SectionHeading
          id="about-title"
          eyebrow="A little about me"
          title="Learning by building"
          description={aboutMe.introduction}
        />

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div className="space-y-5">
            <div className="flex gap-4">
              <span className="mt-1 flex size-10 shrink-0 items-center justify-center rounded-xl border border-ink-border bg-ink-900 text-accent">
                <FiCompass aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display font-semibold text-copy">
                  My development journey
                </h3>
                <p className="mt-2 leading-7 text-copy-muted">
                  {aboutMe.journey}
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="mt-1 flex size-10 shrink-0 items-center justify-center rounded-xl border border-ink-border bg-ink-900 text-accent">
                <FiCpu aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display font-semibold text-copy">
                  What I’m curious about
                </h3>
                <p className="mt-2 leading-7 text-copy-muted">
                  {aboutMe.interests}
                </p>
              </div>
            </div>
            <p className="border-l-2 border-accent/70 pl-4 leading-7 text-copy-muted">
              {aboutMe.careerGoal}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {highlights.map(({ label, value, icon: Icon }) => (
              <article
                key={label}
                className="group rounded-xl border border-ink-border bg-ink-900 p-5 transition duration-200 hover:-translate-y-0.5 hover:border-accent/50"
              >
                <div className="flex items-center gap-3">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-ink-800 text-accent">
                    <Icon aria-hidden="true" />
                  </span>
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-copy-subtle">
                    {label}
                  </p>
                </div>
                <p className="mt-4 font-display font-semibold text-copy">
                  {value}
                </p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}

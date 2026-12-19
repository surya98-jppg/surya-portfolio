import { FiBriefcase } from 'react-icons/fi'
import { experience } from '../../data/career'
import { Container } from '../layout/Container'
import { SectionHeading } from '../ui/SectionHeading'

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-t border-ink-border/70 py-20 sm:py-24"
      aria-labelledby="experience-title"
    >
      <Container>
        <SectionHeading
          id="experience-title"
          eyebrow="Professional experience"
          title="Experience"
          description="My current role and professional experience."
        />

        <div className="relative space-y-5 before:absolute before:bottom-8 before:left-[15px] before:top-8 before:w-px before:bg-ink-border">
          {experience.map((entry) => {
            const hasDetails =
              entry.company ||
              entry.location ||
              entry.duration ||
              entry.responsibilities?.length ||
              entry.achievements?.length

            return (
              <article
                key={entry.id}
                className="relative pl-10"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-2 top-6 z-[1] flex size-4 items-center justify-center rounded-full border border-accent/70 bg-ink-950"
                >
                  <span className="size-1.5 rounded-full bg-accent" />
                </span>
                <div className="rounded-2xl border border-ink-border bg-ink-900 p-5 transition-colors hover:border-accent/40 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-ink-border bg-ink-800 text-accent">
                        <FiBriefcase aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-semibold text-copy sm:text-xl">
                          {entry.role}
                        </h3>
                        {entry.company && (
                          <p className="mt-1 text-sm text-copy-muted">
                            {entry.company}
                          </p>
                        )}
                      </div>
                    </div>
                    {entry.isCurrent && (
                      <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
                        Current role
                      </span>
                    )}
                  </div>

                  {(entry.location || entry.duration) && (
                    <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-ink-border pt-4 text-sm text-copy-subtle">
                      {entry.location && <span>{entry.location}</span>}
                      {entry.duration && <span>{entry.duration}</span>}
                    </div>
                  )}

                  {entry.responsibilities && entry.responsibilities.length > 0 && (
                    <div className="mt-5">
                      <h4 className="text-sm font-semibold text-copy">
                        Responsibilities
                      </h4>
                      <ul className="mt-2 list-inside list-disc space-y-1 text-sm leading-6 text-copy-muted">
                        {entry.responsibilities.map((responsibility) => (
                          <li key={responsibility}>{responsibility}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {entry.achievements && entry.achievements.length > 0 && (
                    <div className="mt-5">
                      <h4 className="text-sm font-semibold text-copy">
                        Achievements
                      </h4>
                      <ul className="mt-2 list-inside list-disc space-y-1 text-sm leading-6 text-copy-muted">
                        {entry.achievements.map((achievement) => (
                          <li key={achievement}>{achievement}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {!hasDetails && (
                    <p className="mt-5 border-t border-ink-border pt-4 text-sm leading-6 text-copy-subtle">
                      Company, location, dates, responsibilities, and
                      achievements have not been provided.
                    </p>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

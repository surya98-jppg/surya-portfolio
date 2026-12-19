import { FiBookOpen } from 'react-icons/fi'
import { education } from '../../data/career'
import { Container } from '../layout/Container'
import { SectionHeading } from '../ui/SectionHeading'

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-t border-ink-border/70 py-20 sm:py-24"
      aria-labelledby="education-title"
    >
      <Container>
        <SectionHeading
          id="education-title"
          eyebrow="Academic background"
          title="Education"
          description="My current course of study."
        />

        <div className="relative space-y-5 before:absolute before:bottom-8 before:left-[15px] before:top-8 before:w-px before:bg-ink-border">
          {education.map((entry) => (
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
                      <FiBookOpen aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-copy sm:text-xl">
                        {entry.course}
                      </h3>
                      <p className="mt-1 text-sm text-copy-muted">
                        {entry.institution}
                      </p>
                    </div>
                  </div>
                  {entry.graduationYear && (
                    <span className="rounded-full border border-ink-border px-3 py-1 text-xs text-copy-muted">
                      {entry.graduationYear}
                    </span>
                  )}
                </div>

                {entry.relevantCoursework &&
                  entry.relevantCoursework.length > 0 && (
                    <div className="mt-5 border-t border-ink-border pt-4">
                      <h4 className="text-sm font-semibold text-copy">
                        Relevant coursework
                      </h4>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {entry.relevantCoursework.map((coursework) => (
                          <li
                            key={coursework}
                            className="rounded-full border border-ink-border px-3 py-1 text-xs text-copy-muted"
                          >
                            {coursework}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}

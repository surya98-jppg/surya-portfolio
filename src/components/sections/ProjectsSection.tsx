import { useState } from 'react'
import { projectFilters, projects } from '../../data/projects'
import type { ProjectFilter } from '../../types/portfolio'
import { ProjectCard } from '../projects/ProjectCard'
import { Container } from '../layout/Container'
import { SectionHeading } from '../ui/SectionHeading'

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All')
  const visibleProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.category === activeFilter)

  return (
    <section
      id="projects"
      className="border-t border-ink-border/70 py-20 sm:py-24"
      aria-labelledby="projects-title"
    >
      <Container>
        <SectionHeading
          id="projects-title"
          eyebrow="Selected work"
          title="Projects"
          description="Project details reflect the information currently available. Missing assets and links are marked as placeholders."
        />

        <div
          className="mb-7 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter projects by category"
        >
          {projectFilters.map((filter) => {
            const isActive = activeFilter === filter

            return (
              <button
                key={filter}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                  isActive
                    ? 'border-accent bg-accent text-ink-950'
                    : 'border-ink-border bg-ink-900 text-copy-muted hover:border-copy-subtle hover:text-copy'
                }`}
              >
                {filter}
              </button>
            )
          })}
        </div>

        <div className="grid items-stretch gap-5 md:grid-cols-2">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </Container>
    </section>
  )
}

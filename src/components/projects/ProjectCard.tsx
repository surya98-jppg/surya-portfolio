import { FiArrowUpRight, FiGithub } from 'react-icons/fi'
import type { PortfolioProject } from '../../types/portfolio'

interface ProjectCardProps {
  project: PortfolioProject
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink-border bg-ink-900 transition duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-lg hover:shadow-black/20"
    >
      <div className="relative aspect-[16/9] overflow-hidden border-b border-ink-border bg-ink-950">
        <img
          src={project.image}
          alt={project.imageAlt}
          width={960}
          height={540}
          loading="lazy"
          decoding="async"
          className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
        {project.imagePlaceholder && (
          <span className="absolute left-4 top-4 rounded-full border border-ink-border/80 bg-ink-950/85 px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-copy-muted backdrop-blur">
            Screenshot placeholder
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="rounded-full border border-accent/25 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
            {project.category}
          </span>
        </div>

        <h3 className="font-display text-xl font-semibold text-copy">
          {project.name}
        </h3>
        <p className="mt-2 text-sm font-medium leading-6 text-copy">
          {project.summary}
        </p>
        <p className="mt-3 text-sm leading-7 text-copy-muted">
          {project.description}
        </p>

        <div className="mt-5">
          <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-copy-subtle">
            Key features
          </h4>
          <ul className="mt-3 space-y-2">
            {project.keyFeatures.map((feature) => (
              <li
                key={feature}
                className="flex gap-2 text-sm leading-6 text-copy-muted"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 size-1 shrink-0 rounded-full bg-accent"
                />
                {feature}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs leading-5 text-copy-subtle">
            {project.detailsNote}
          </p>
        </div>

        <div className="mt-5">
          <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-copy-subtle">
            Technologies
          </h4>
          {project.technologies?.length ? (
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <li
                  key={technology}
                  className="rounded-full border border-ink-border px-3 py-1 text-xs text-copy-muted"
                >
                  {technology}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-copy-subtle">
              Technology stack not provided yet.
            </p>
          )}
        </div>

        <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 border-t border-ink-border pt-4 text-sm">
          {project.repositoryUrl ? (
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-copy transition-colors hover:text-accent"
            >
              <FiGithub aria-hidden="true" />
              GitHub repository
              <FiArrowUpRight aria-hidden="true" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 text-copy-subtle">
              <FiGithub aria-hidden="true" />
              GitHub link not provided
            </span>
          )}

          {project.liveDemoUrl ? (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-copy transition-colors hover:text-accent"
            >
              Live demo
              <FiArrowUpRight aria-hidden="true" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 text-copy-subtle">
              Live demo not provided
            </span>
          )}
        </div>
      </div>
    </article>
  )
}

import { FiGithub } from 'react-icons/fi'
import { profile } from '../../data/portfolio'
import { Container } from './Container'

const currentYear = new Date().getFullYear()

export function SiteFooter() {
  return (
    <footer className="border-t border-ink-border/70 py-6">
      <Container className="flex flex-col items-start justify-between gap-3 text-sm text-copy-subtle sm:flex-row sm:items-center">
        <p>
          © {currentYear} {profile.fullName}
        </p>
        <a
          href={profile.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 transition-colors hover:text-copy"
        >
          <FiGithub aria-hidden="true" />
          GitHub
        </a>
      </Container>
    </footer>
  )
}

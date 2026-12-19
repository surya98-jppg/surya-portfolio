import {
  FiArrowDownRight,
  FiDownload,
  FiGithub,
  FiLinkedin,
} from 'react-icons/fi'
import { profile } from '../../data/portfolio'
import { Container } from '../layout/Container'
import { ButtonLink } from '../ui/ButtonLink'

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden py-16 sm:py-20 lg:py-24"
      aria-labelledby="hero-title"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 top-0 -z-10 size-[28rem] rounded-full bg-gradient-to-br from-accent/15 via-accent-violet/5 to-transparent opacity-70"
      />
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <div className="motion-rise-in">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-ink-border bg-ink-900/80 px-3 py-1.5 text-xs font-medium text-copy-muted sm:text-sm">
              <span className="size-1.5 rounded-full bg-emerald-400" />
              {profile.status}
              <span className="text-copy-subtle">/</span>
              {profile.role}
            </p>
            <h1
              id="hero-title"
              className="max-w-3xl font-display text-4xl font-semibold leading-[1.08] tracking-tight text-copy sm:text-6xl lg:text-7xl"
            >
              Hi, I’m
              <br />
              <span className="bg-gradient-to-r from-copy via-copy to-accent bg-clip-text text-transparent">
                {profile.fullName}
              </span>
              <span className="text-accent">.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-copy-muted sm:text-lg sm:leading-8">
              {profile.introduction}
            </p>
            <p className="mt-3 text-sm text-copy-subtle">{profile.location}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="#projects">
                View projects <FiArrowDownRight aria-hidden="true" />
              </ButtonLink>
              {profile.resumeUrl && (
                <ButtonLink href={profile.resumeUrl} variant="secondary" download>
                  Download resume <FiDownload aria-hidden="true" />
                </ButtonLink>
              )}
            </div>

            <div className="mt-8 flex items-center gap-5">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm text-copy-muted transition-colors hover:text-copy"
              >
                <FiGithub aria-hidden="true" size={17} />
                GitHub
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm text-copy-muted transition-colors hover:text-copy"
              >
                <FiLinkedin aria-hidden="true" size={17} />
                LinkedIn
              </a>
            </div>
          </div>

          <div className="motion-rise-in-delayed relative mx-auto w-full max-w-sm lg:max-w-md">
            <div
              aria-hidden="true"
              className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-accent/15 via-transparent to-accent-violet/10"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-ink-border bg-gradient-to-br from-ink-800 via-ink-900 to-ink-950 p-3 shadow-2xl shadow-black/30">
              {profile.profileImageUrl ? (
                <img
                  src={profile.profileImageUrl}
                  alt={`Portrait of ${profile.fullName}`}
                  width={600}
                  height={800}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  className="size-full rounded-[1.25rem] object-cover"
                />
              ) : (
                <div
                  role="img"
                  aria-label="Profile image placeholder"
                  className="flex size-full flex-col items-center justify-center overflow-hidden rounded-[1.25rem] border border-white/5 bg-[radial-gradient(ellipse_at_50%_35%,rgba(105,167,255,0.2),transparent_55%)]"
                >
                  <div className="font-display text-7xl font-semibold tracking-tight text-copy/90 sm:text-8xl">
                    SPR<span className="text-accent">.</span>
                  </div>
                  <span className="mt-4 rounded-full border border-ink-border bg-ink-950/60 px-3 py-1 text-xs text-copy-subtle">
                    Profile photo placeholder
                  </span>
                </div>
              )}
              <div className="absolute bottom-7 left-7 rounded-xl border border-ink-border/80 bg-ink-950/80 px-4 py-3 shadow-lg backdrop-blur">
                <p className="text-xs text-copy-subtle">Building with</p>
                <p className="mt-1 text-sm font-medium text-copy">MERN stack</p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

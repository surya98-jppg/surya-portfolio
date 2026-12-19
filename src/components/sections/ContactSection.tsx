import { useState, type FormEvent } from 'react'
import {
  FiArrowUpRight,
  FiGithub,
  FiLinkedin,
  FiMail,
} from 'react-icons/fi'
import { profile } from '../../data/portfolio'
import { Container } from '../layout/Container'
import { SectionHeading } from '../ui/SectionHeading'

interface ContactFormValues {
  name: string
  email: string
  subject: string
  message: string
}

type ContactField = keyof ContactFormValues
type ContactErrors = Partial<Record<ContactField, string>>

type FormStatus =
  | { type: 'success'; message: string }
  | { type: 'error'; message: string }

const initialValues: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const fieldClassName =
  'w-full rounded-xl border border-ink-border bg-ink-950 px-4 py-3 text-sm text-copy placeholder:text-copy-subtle transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20'

export function ContactSection() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [status, setStatus] = useState<FormStatus | null>(null)

  function updateField(field: ContactField, value: string) {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    setStatus(null)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const nextErrors: ContactErrors = {}
    const name = values.name.trim()
    const email = values.email.trim()
    const subject = values.subject.trim()
    const message = values.message.trim()

    if (!name) nextErrors.name = 'Enter your name.'
    if (!email) {
      nextErrors.email = 'Enter your email address.'
    } else if (!emailPattern.test(email)) {
      nextErrors.email = 'Enter a valid email address.'
    }
    if (!subject) nextErrors.subject = 'Enter a subject.'
    if (!message) nextErrors.message = 'Enter a message.'

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setStatus({
        type: 'error',
        message: 'Please correct the highlighted fields and try again.',
      })
      return
    }

    setErrors({})
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`
    const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

    setStatus({
      type: 'success',
      message:
        'Your email app should open with a draft. Review it and send it there to complete your message.',
    })
    window.location.href = mailtoUrl
  }

  return (
    <section
      id="contact"
      className="border-t border-ink-border/70 py-20 sm:py-24"
      aria-labelledby="contact-title"
    >
      <Container>
        <SectionHeading
          id="contact-title"
          eyebrow="Get in touch"
          title="Contact"
          description="Have an opportunity or project to discuss? Send me a message or connect through my profiles."
        />

        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <aside className="space-y-4">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-start gap-4 rounded-2xl border border-ink-border bg-ink-900 p-5 transition-colors hover:border-accent/50"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-ink-800 text-accent">
                <FiMail aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-medium uppercase tracking-[0.14em] text-copy-subtle">
                  Email
                </span>
                <span className="mt-2 block break-all text-sm text-copy">
                  {profile.email}
                </span>
              </span>
              <FiArrowUpRight
                aria-hidden="true"
                className="ml-auto shrink-0 text-copy-subtle"
              />
            </a>

            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-ink-border bg-ink-900 p-5 transition-colors hover:border-accent/50"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-ink-800 text-accent">
                <FiLinkedin aria-hidden="true" />
              </span>
              <span className="text-sm font-medium text-copy">LinkedIn</span>
              <FiArrowUpRight
                aria-hidden="true"
                className="ml-auto text-copy-subtle"
              />
            </a>

            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-ink-border bg-ink-900 p-5 transition-colors hover:border-accent/50"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-ink-800 text-accent">
                <FiGithub aria-hidden="true" />
              </span>
              <span className="text-sm font-medium text-copy">GitHub</span>
              <FiArrowUpRight
                aria-hidden="true"
                className="ml-auto text-copy-subtle"
              />
            </a>
          </aside>

          <form
            className="rounded-2xl border border-ink-border bg-ink-900 p-5 sm:p-7"
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-medium text-copy"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={100}
                  value={values.name}
                  onChange={(event) =>
                    updateField('name', event.currentTarget.value)
                  }
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={
                    errors.name ? 'contact-name-error' : undefined
                  }
                  className={`${fieldClassName} ${errors.name ? 'border-rose-400' : ''}`}
                  placeholder="Your name"
                />
                {errors.name && (
                  <p
                    id="contact-name-error"
                    className="mt-2 text-sm text-rose-300"
                  >
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm font-medium text-copy"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  value={values.email}
                  onChange={(event) =>
                    updateField('email', event.currentTarget.value)
                  }
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? 'contact-email-error' : undefined
                  }
                  className={`${fieldClassName} ${errors.email ? 'border-rose-400' : ''}`}
                  placeholder="you@example.com"
                />
                {errors.email && (
                  <p
                    id="contact-email-error"
                    className="mt-2 text-sm text-rose-300"
                  >
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-sm font-medium text-copy"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  maxLength={150}
                  value={values.subject}
                  onChange={(event) =>
                    updateField('subject', event.currentTarget.value)
                  }
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={
                    errors.subject ? 'contact-subject-error' : undefined
                  }
                  className={`${fieldClassName} ${errors.subject ? 'border-rose-400' : ''}`}
                  placeholder="What would you like to discuss?"
                />
                {errors.subject && (
                  <p
                    id="contact-subject-error"
                    className="mt-2 text-sm text-rose-300"
                  >
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-medium text-copy"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  maxLength={5000}
                  value={values.message}
                  onChange={(event) =>
                    updateField('message', event.currentTarget.value)
                  }
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? 'contact-message-error' : undefined
                  }
                  className={`${fieldClassName} resize-y ${errors.message ? 'border-rose-400' : ''}`}
                  placeholder="Write your message..."
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    className="mt-2 text-sm text-rose-300"
                  >
                    {errors.message}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6 flex flex-col items-start gap-4">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-accent bg-accent px-5 py-3 text-sm font-semibold text-ink-950 transition-colors hover:border-[#8bbaff] hover:bg-[#8bbaff]"
              >
                Submit message <FiArrowUpRight aria-hidden="true" />
              </button>
              <p className="text-xs leading-5 text-copy-subtle">
                Submitting opens a prefilled email draft; it does not send
                automatically.
              </p>
              {status && (
                <p
                  role={status.type === 'error' ? 'alert' : 'status'}
                  aria-live={status.type === 'error' ? 'assertive' : 'polite'}
                  className={`text-sm leading-6 ${
                    status.type === 'error'
                      ? 'text-rose-300'
                      : 'text-emerald-300'
                  }`}
                >
                  {status.message}
                </p>
              )}
            </div>
          </form>
        </div>
      </Container>
    </section>
  )
}

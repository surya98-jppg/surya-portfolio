interface SectionHeadingProps {
  id?: string
  eyebrow: string
  title: string
  description?: string
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-8 max-w-2xl">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
        {eyebrow}
      </p>
      <h2
        id={id}
        className="font-display text-2xl font-semibold tracking-tight text-copy sm:text-3xl"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-3 leading-7 text-copy-muted">{description}</p>
      )}
    </div>
  )
}

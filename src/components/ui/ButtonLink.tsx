import type { AnchorHTMLAttributes, ReactNode } from 'react'

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode
  variant?: 'primary' | 'secondary'
}

export function ButtonLink({
  children,
  className = '',
  variant = 'primary',
  ...props
}: ButtonLinkProps) {
  const variantClasses =
    variant === 'primary'
      ? 'border-accent bg-accent text-ink-950 hover:border-[#8bbaff] hover:bg-[#8bbaff]'
      : 'border-ink-border bg-ink-900 text-copy hover:border-copy-subtle hover:bg-ink-800'

  return (
    <a
      className={`inline-flex items-center justify-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition-colors ${variantClasses} ${className}`}
      {...props}
    >
      {children}
    </a>
  )
}

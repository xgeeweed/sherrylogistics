import Link from 'next/link'

interface ButtonProps {
  children: React.ReactNode
  href?: string
  variant?: 'primary' | 'secondary'
  className?: string
  type?: 'button' | 'submit'
  onClick?: () => void
}

export function Button({
  children,
  href,
  variant = 'primary',
  className = '',
  type = 'button',
  onClick,
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center font-mono text-xs tracking-[0.15em] uppercase transition-all duration-300 hover:-translate-y-[2px]'

  const variants = {
    primary:
      'px-7 py-3.5 bg-weathered-gold text-warm-white rounded-sm hover:bg-driftwood hover:shadow-md',
    secondary:
      'px-7 py-3.5 border border-nantucket-slate text-nantucket-slate rounded-sm hover:bg-nantucket-slate hover:text-warm-white',
  }

  const styles = `${baseStyles} ${variants[variant]} ${className}`

  if (href) {
    return (
      <Link href={href} className={styles}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} onClick={onClick} className={styles}>
      {children}
    </button>
  )
}

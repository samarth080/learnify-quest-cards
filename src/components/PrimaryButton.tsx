import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface PrimaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: 'gold' | 'dark' | 'ghost'
  full?: boolean
}

export function PrimaryButton({ children, variant = 'gold', full = true, className = '', ...props }: PrimaryButtonProps) {
  const variants = {
    gold: 'bg-brand-gold text-brand-inkDeep hover:bg-[#ffe13b] active:bg-brand-goldDeep',
    dark: 'bg-brand-ink text-white hover:bg-brand-inkSoft active:bg-brand-inkDeep',
    ghost: 'border border-brand-line bg-white text-brand-ink hover:bg-brand-paper',
  }
  return (
    <button
      className={`tap inline-flex min-h-12 items-center justify-center rounded-xl px-5 font-semibold shadow-sm disabled:cursor-not-allowed disabled:opacity-40 ${full ? 'w-full' : ''} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

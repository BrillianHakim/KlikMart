// components/Button.tsx
'use client'
import React from 'react'

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'ghost'
}

export default function Button({
  children,
  className = '',
  variant = 'primary',
  ...rest
}: Props) {
  const base =
    'px-4 py-2 rounded-md font-medium shadow-sm focus:outline-none transition cursor-pointer'
  const style =
    variant === 'primary'
      ? 'bg-[#FCC61D] text-black hover:bg-[#e6b319]'
      : 'bg-transparent text-black border border-gray-300 hover:bg-black/5'

  return (
    <button className={`${base} ${style} ${className}`} {...rest}>
      {children}
    </button>
  )
}

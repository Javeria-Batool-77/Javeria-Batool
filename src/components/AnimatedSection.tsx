'use client'

import React from 'react'
import { useInView } from '@/hooks/useInView'

interface AnimatedSectionProps {
  children: React.ReactNode
  className?: string
}

export function AnimatedSection({ children, className = '' }: AnimatedSectionProps) {
  const [ref, isInView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

  return (
    <div
      ref={ref}
      className={`transition-all duration-[900ms] ease-out ${
        isInView
          ? 'opacity-100 blur-0 scale-100'
          : 'opacity-0 blur-md scale-[0.97]'
      } ${className}`}
    >
      {children}
    </div>
  )
}


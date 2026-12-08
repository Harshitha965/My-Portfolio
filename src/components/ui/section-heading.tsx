import { type ReactNode } from 'react'
import { m } from 'motion/react'
import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  id?: string
  kicker: string
  title: ReactNode
  subtitle?: string
  className?: string
}

export function SectionHeading({ id, kicker, title, subtitle, className }: SectionHeadingProps) {
  return (
    <m.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={cn('max-w-2xl', className)}
    >
      <div className='inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-wider text-[#3B82F6] uppercase'>
        <span className='h-px w-5 bg-[#3B82F6]' aria-hidden />
        <span>{kicker}</span>
      </div>
      <h2 id={id} className='mt-2 text-2xl font-medium tracking-[-0.03em] text-[#172B4D] sm:text-[2rem] sm:leading-[1.18]'>
        {title}
      </h2>
      {subtitle && <p className='mt-2 text-sm leading-relaxed text-[#64748B] sm:text-base'>{subtitle}</p>}
    </m.div>
  )
}

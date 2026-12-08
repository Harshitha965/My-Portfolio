import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type ReactNode
} from 'react'
import {
  AnimatePresence,
  LayoutGroup,
  LazyMotion,
  MotionConfig,
  domMax,
  m,
  useMotionValue,
  useSpring
} from 'motion/react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { NavItem } from '@/data/portfolio'

/* ---------------------------------------------------------------------------------------------------------------
 * Public types
 * ------------------------------------------------------------------------------------------------------------- */

export interface HeroNotebookProps {
  greeting: string
  roleLabel: string
  headlinePrefix: string
  headlineHighlight: string
  headlineSuffix: string
  description: string
  primaryAction: { label: string; href: string }
  secondaryAction: { label: string; href: string }
  statusText: string
  nav: NavItem[]
  children?: ReactNode
  className?: string
}

/* ---------------------------------------------------------------------------------------------------------------
 * Timing & media helpers (adapted from notebook hero sequence, tuned for snappy entrance)
 * ------------------------------------------------------------------------------------------------------------- */

const TIMING = {
  typeStart: 0.16,
  typeSpeed: 0.04,
  typeJitter: 0.024,
  typePause: 0.12,
  typeHold: 0.24,
  dock: 0.68,
  navDelay: 0.16,
  navStagger: 0.05,
  contentDelay: 0.26,
  contentStagger: 0.1,
  revealDuration: 0.58,
  markerDelay: 0.12,
  markerDraw: 0.72
} as const

const EASE_OUT = [0.22, 1, 0.36, 1] as const
const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const

const useMediaQuery = (query: string) => {
  return useSyncExternalStore(
    onChange => {
      const list = window.matchMedia(query)
      list.addEventListener('change', onChange)
      return () => list.removeEventListener('change', onChange)
    },
    () => window.matchMedia(query).matches,
    () => false
  )
}

/* ---------------------------------------------------------------------------------------------------------------
 * Inline vector art: refined soft-blue highlighter & pen underline
 * ------------------------------------------------------------------------------------------------------------- */

const MarkerStroke = ({ className }: { className?: string }) => {
  const filterId = `hk-marker-${useId().replace(/[^\w-]/g, '')}`

  return (
    <svg viewBox='0 0 300 60' preserveAspectRatio='none' aria-hidden className={className}>
      <defs>
        <filter id={filterId} x='-3%' y='-12%' width='106%' height='124%' colorInterpolationFilters='sRGB'>
          <feTurbulence type='fractalNoise' baseFrequency='0.015 0.18' numOctaves={2} seed={6} result='noise' />
          <feDisplacementMap in='SourceGraphic' in2='noise' scale={2.2} xChannelSelector='R' yChannelSelector='G' />
        </filter>
      </defs>
      {/* Soft blue highlight wash */}
      <path
        d='M8 10 C 86 6, 212 7, 294 9 L 288 52 C 194 55, 92 54, 4 51 Z'
        fill='#DCE7F5'
        filter={`url(#${filterId})`}
      />
      {/* Subtle accent stroke along the bottom edge */}
      <path
        d='M6 50 C 98 52, 206 51, 289 49'
        fill='none'
        stroke='#3B82F6'
        strokeOpacity='0.45'
        strokeWidth='2.5'
        strokeLinecap='round'
      />
    </svg>
  )
}

export function MarkerHighlight({
  children,
  docked,
  reduce
}: {
  children: ReactNode
  docked: boolean
  reduce: boolean
}) {
  const delay = TIMING.contentDelay + TIMING.contentStagger + TIMING.revealDuration * 0.65 + TIMING.markerDelay

  return (
    <span className='relative isolate inline-block px-1.5 font-serif text-[1.1em] font-normal italic text-[#2563EB]'>
      <m.span
        aria-hidden
        initial={reduce ? { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)' } : { clipPath: 'polygon(0% 0%, 0% 0%, -8% 100%, 0% 100%)' }}
        animate={
          docked
            ? { clipPath: 'polygon(0% 0%, 105% 0%, 100% 100%, 0% 100%)' }
            : undefined
        }
        transition={
          reduce
            ? { duration: 0 }
            : { delay, duration: TIMING.markerDraw, ease: [0.4, 0, 0.25, 1] }
        }
        className='pointer-events-none absolute -inset-x-1 top-[0.14em] bottom-[0.06em] -z-10'
      >
        <MarkerStroke className='block size-full overflow-visible' />
      </m.span>
      {children}
    </span>
  )
}

const PenUnderline = ({ className }: { className?: string }) => (
  <svg viewBox='0 0 120 10' preserveAspectRatio='none' aria-hidden className={className}>
    <path
      d='M2 5.5 C 32 3.4, 72 3.6, 118 4.8'
      pathLength={1}
      fill='none'
      stroke='currentColor'
      strokeWidth='1.6'
      strokeLinecap='round'
      className='transition-all duration-300 ease-out [stroke-dasharray:1] [stroke-dashoffset:1] group-hover:[stroke-dashoffset:0] group-focus-visible:[stroke-dashoffset:0]'
    />
    <path
      d='M10 8.2 C 42 6.8, 82 7, 112 7.6'
      pathLength={1}
      fill='none'
      stroke='currentColor'
      strokeWidth='1.1'
      strokeLinecap='round'
      opacity='0.6'
      className='transition-all delay-75 duration-300 ease-out [stroke-dasharray:1] [stroke-dashoffset:1] group-hover:[stroke-dashoffset:0] group-focus-visible:[stroke-dashoffset:0]'
    />
  </svg>
)

/* ---------------------------------------------------------------------------------------------------------------
 * Typed greeting + Dockable Navigation Header
 * ------------------------------------------------------------------------------------------------------------- */

const TypedGreeting = ({ greeting, onDone }: { greeting: string; onDone: () => void }) => {
  const [count, setCount] = useState(0)
  const onDoneRef = useRef(onDone)
  onDoneRef.current = onDone

  useEffect(() => {
    let timer = 0

    const typeNext = (next: number) => {
      setCount(next)

      if (next >= greeting.length) {
        timer = window.setTimeout(() => onDoneRef.current(), TIMING.typeHold * 1000)
        return
      }

      const prevChar = greeting[next - 1] ?? ''
      const pause = /[,.]/.test(prevChar) ? TIMING.typePause : 0
      const delay = TIMING.typeSpeed + Math.random() * TIMING.typeJitter + pause
      timer = window.setTimeout(() => typeNext(next + 1), delay * 1000)
    }

    timer = window.setTimeout(() => typeNext(1), TIMING.typeStart * 1000)
    return () => window.clearTimeout(timer)
  }, [greeting])

  const splitAt = Math.max(0, greeting.lastIndexOf(' ') + 1)
  const prefixText = greeting.slice(0, Math.min(count, splitAt))
  const accentText = count > splitAt ? greeting.slice(splitAt, count) : ''

  return (
    <div aria-hidden className='pointer-events-none fixed inset-0 z-50 flex items-center justify-center px-5'>
      <m.span
        layoutId='hk-greeting'
        className='relative inline-flex items-center gap-3 whitespace-nowrap text-3xl font-medium tracking-tight text-[#172B4D] sm:text-5xl'
      >
        <span className='inline-block size-2.5 rounded-full bg-[#3B82F6] sm:size-3' />
        <span className='relative'>
          <span className='invisible'>
            {greeting.slice(0, splitAt)}
            <span className='font-serif text-[1.14em] font-normal italic'>{greeting.slice(splitAt)}</span>
          </span>
          <span className='absolute inset-0 flex items-center'>
            <span>
              {prefixText}
              {accentText && (
                <span className='font-serif text-[1.14em] font-normal italic text-[#3B82F6]'>{accentText}</span>
              )}
            </span>
            <span className='ml-1 inline-block h-[0.92em] w-[2.5px] animate-pulse bg-[#3B82F6]' />
          </span>
        </span>
      </m.span>
    </div>
  )
}

const HeroNavbar = ({
  greeting,
  nav,
  docked,
  reduce
}: {
  greeting: string
  nav: NavItem[]
  docked: boolean
  reduce: boolean
}) => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const listRef = useRef<HTMLUListElement>(null)

  // Keyboard shortcut navigation (a/s/p/e/c)
  useEffect(() => {
    if (!docked) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.repeat) return
      if ((event.target as Element | null)?.closest('input, textarea, select, [contenteditable="true"]')) return

      const match = nav.find(item => item.shortcut.toLowerCase() === event.key.toLowerCase())
      if (match) {
        const targetEl = document.querySelector(match.href)
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
        }
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [docked, nav, reduce])

  const splitAt = Math.max(0, greeting.lastIndexOf(' ') + 1)

  return (
    <header className='sticky top-0 z-40 bg-[#F8FAFC]/80 backdrop-blur-md'>
      <div className='mx-auto max-w-6xl px-5 sm:px-8 lg:px-10'>
        <div className='flex h-16 items-center justify-between gap-4 sm:h-18'>
          {/* Left slot: greeting docks here */}
          <div className='flex min-w-0 items-center'>
            {docked && (
              <m.a
                href='#top'
                layoutId='hk-greeting'
                transition={
                  reduce
                    ? { duration: 0 }
                    : { layout: { duration: TIMING.dock, ease: EASE_IN_OUT } }
                }
                className='inline-flex items-center gap-2 whitespace-nowrap text-base font-medium tracking-tight text-[#172B4D] transition-colors hover:text-[#3B82F6] sm:text-lg'
              >
                <span className='inline-block size-2 rounded-full bg-[#3B82F6]' aria-hidden />
                <span>
                  {greeting.slice(0, splitAt)}
                  <span className='font-serif text-[1.15em] font-normal italic text-[#3B82F6]'>
                    {greeting.slice(splitAt)}
                  </span>
                </span>
              </m.a>
            )}
          </div>

          {/* Desktop nav links */}
          <m.nav
            aria-label='Primary navigation'
            initial={reduce ? 'shown' : 'hidden'}
            animate={docked ? 'shown' : 'hidden'}
            variants={{
              shown: {
                transition: reduce
                  ? { duration: 0 }
                  : { delayChildren: TIMING.navDelay, staggerChildren: TIMING.navStagger }
              }
            }}
            className='hidden md:block'
          >
            <ul ref={listRef} className='flex items-center gap-7 lg:gap-9'>
              {nav.map(item => (
                <m.li
                  key={item.href}
                  variants={{
                    hidden: { opacity: 0, y: -6 },
                    shown: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: reduce ? 0 : 0.45, ease: EASE_OUT }
                    }
                  }}
                >
                  <a
                    href={item.href}
                    aria-keyshortcuts={item.shortcut}
                    className='group relative inline-flex items-center py-2 text-sm font-medium text-[#EA1A85] transition-colors hover:text-[#B81167]'
                  >
                    <span>{item.label}</span>
                    <span
                      aria-hidden
                      className='absolute inset-x-0 bottom-1 h-[1.5px] origin-left scale-x-0 bg-[#EA1A85] transition-transform duration-300 ease-out group-hover:scale-x-100'
                    />
                  </a>
                </m.li>
              ))}
            </ul>
          </m.nav>

          {/* Mobile menu toggle */}
          <m.button
            type='button'
            aria-expanded={mobileOpen}
            aria-controls='mobile-nav-drawer'
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            initial={reduce ? { opacity: 1 } : { opacity: 0 }}
            animate={docked ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.3, delay: reduce ? 0 : TIMING.navDelay }}
            onClick={() => setMobileOpen(prev => !prev)}
            className='inline-flex size-10 items-center justify-center rounded-lg border border-[#F0B8D4] bg-white text-[#EA1A85] transition-colors hover:border-[#EA1A85] hover:bg-[#FCEBF3] md:hidden'
          >
            {mobileOpen ? <X className='size-5' /> : <Menu className='size-5' />}
          </m.button>
        </div>

        {/* Ruled notebook line drawing across */}
        <m.div
          aria-hidden
          initial={reduce ? { scaleX: 1 } : { scaleX: 0 }}
          animate={docked ? { scaleX: 1 } : { scaleX: 0 }}
          transition={
            reduce ? { duration: 0 } : { delay: TIMING.navDelay, duration: 0.75, ease: EASE_OUT }
          }
          className='h-px origin-left bg-[#E2E8F0]'
        />
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <m.nav
            id='mobile-nav-drawer'
            aria-label='Mobile navigation'
            initial={reduce ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: reduce ? 0 : 0.22, ease: EASE_OUT }}
            className='overflow-hidden border-b border-[#E2E8F0] bg-[#FFFFFF] md:hidden'
          >
            <ul className='mx-auto flex max-w-6xl flex-col px-5 py-3 sm:px-8'>
              {nav.map(item => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className='flex items-center rounded-md px-2 py-3 text-sm font-medium text-[#EA1A85] transition-colors hover:bg-[#FCEBF3] hover:text-[#B81167]'
                  >
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

/* ---------------------------------------------------------------------------------------------------------------
 * Desktop cursor-responsive AI Systems Schematic (clean architectural visual)
 * ------------------------------------------------------------------------------------------------------------- */

const AISystemsVisual = ({
  containerRef,
  docked,
  reduce,
  enableCursor
}: {
  containerRef: React.RefObject<HTMLElement | null>
  docked: boolean
  reduce: boolean
  enableCursor: boolean
}) => {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null)
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const spotlightX = useMotionValue(50)
  const spotlightY = useMotionValue(50)

  const smoothX = useSpring(rawX, { stiffness: 120, damping: 20 })
  const smoothY = useSpring(rawY, { stiffness: 120, damping: 20 })
  const innerX = useSpring(useMotionValue(0), { stiffness: 140, damping: 22 })
  const innerY = useSpring(useMotionValue(0), { stiffness: 140, damping: 22 })

  useEffect(() => {
    const area = containerRef.current
    if (!area || !enableCursor || reduce) return

    const handleMove = (event: PointerEvent) => {
      const rect = area.getBoundingClientRect()
      const nx = (event.clientX - rect.left) / rect.width - 0.5
      const ny = (event.clientY - rect.top) / rect.height - 0.5
      rawX.set(nx * -14)
      rawY.set(ny * -10)
      innerX.set(nx * 10)
      innerY.set(ny * 8)
      spotlightX.set(((event.clientX - rect.left) / rect.width) * 100)
      spotlightY.set(((event.clientY - rect.top) / rect.height) * 100)
    }

    const handleLeave = () => {
      rawX.set(0)
      rawY.set(0)
      innerX.set(0)
      innerY.set(0)
    }

    area.addEventListener('pointermove', handleMove, { passive: true })
    area.addEventListener('pointerleave', handleLeave)
    return () => {
      area.removeEventListener('pointermove', handleMove)
      area.removeEventListener('pointerleave', handleLeave)
    }
  }, [containerRef, enableCursor, reduce, rawX, rawY, innerX, innerY, spotlightX, spotlightY])

  const nodes = [
    {
      id: 'rag',
      title: 'Hybrid RAG',
      sub: 'Vector + Retrieval',
      pos: 'top-4 left-3.5 sm:top-6 sm:left-7',
      tag: '01'
    },
    {
      id: 'twin',
      title: 'Digital Twin',
      sub: 'Knowledge Extraction',
      pos: 'top-4 right-3.5 sm:top-6 sm:right-7',
      tag: '02'
    },
    {
      id: 'apis',
      title: 'Backend APIs',
      sub: 'FastAPI · NestJS',
      pos: 'bottom-4 left-3.5 sm:bottom-6 sm:left-7',
      tag: '03'
    },
    {
      id: 'health',
      title: 'Healthcare Tech',
      sub: 'HIMS · LIMS · ABDM',
      pos: 'bottom-4 right-3.5 sm:bottom-6 sm:right-7',
      tag: '04'
    }
  ]

  return (
    <m.div
      initial={reduce ? { opacity: 1 } : { opacity: 0, y: 16 }}
      animate={docked ? { opacity: 1, y: 0 } : undefined}
      transition={reduce ? { duration: 0 } : { delay: 0.52, duration: 0.75, ease: EASE_OUT }}
      className='relative mx-auto w-full max-w-[460px] select-none lg:mx-0 lg:ml-auto'
    >
      {/* Subtle architectural blueprint frame */}
      <m.div
        style={enableCursor && !reduce ? { x: smoothX, y: smoothY } : undefined}
        className='relative min-h-[330px] w-full overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 shadow-[0_12px_36px_-24px_rgba(23,43,77,0.22)] sm:min-h-0 sm:aspect-[4/3.6] sm:p-5'
      >
        {/* Fine architectural grid lines */}
        <div
          aria-hidden
          className='pointer-events-none absolute inset-0 opacity-60'
          style={{
            backgroundImage:
              'linear-gradient(to right, #E2E8F0 1px, transparent 1px), linear-gradient(to bottom, #E2E8F0 1px, transparent 1px)',
            backgroundSize: '28px 28px',
            maskImage: 'radial-gradient(circle at 50% 50%, black 35%, transparent 92%)'
          }}
        />

        {/* Interconnecting neural / workflow SVG lines */}
        <svg
          viewBox='0 0 400 360'
          aria-hidden
          className='pointer-events-none absolute inset-0 size-full'
        >
          <g stroke='#CBD5E1' strokeWidth='1.25' fill='none' strokeDasharray='4 4'>
            <path d='M95 82 C 145 110, 165 135, 200 180' />
            <path d='M305 82 C 255 110, 235 135, 200 180' />
            <path d='M95 278 C 145 250, 165 225, 200 180' />
            <path d='M305 278 C 255 250, 235 225, 200 180' />
          </g>

          {/* Accent flow arcs */}
          <g stroke='#3B82F6' strokeOpacity='0.45' strokeWidth='1.5' fill='none'>
            <path d='M95 82 C 145 110, 165 135, 200 180' />
            <path d='M305 278 C 255 250, 235 225, 200 180' />
          </g>

          {/* Subtle center orbit ring */}
          <circle cx='200' cy='180' r='54' fill='none' stroke='#DCE7F5' strokeWidth='1.5' />
          <circle cx='200' cy='180' r='82' fill='none' stroke='#E2E8F0' strokeWidth='1' strokeDasharray='3 5' />
        </svg>

        {/* Central Hub Card */}
        <m.div
          style={enableCursor && !reduce ? { x: innerX, y: innerY } : undefined}
          className='absolute top-1/2 left-1/2 z-10 w-40 -translate-x-1/2 -translate-y-1/2 rounded-xl border border-[#3B82F6]/30 bg-[#FFFFFF] px-3 py-2.5 text-center shadow-[0_8px_24px_-14px_rgba(59,130,246,0.35)] sm:w-44 sm:px-4 sm:py-3'
        >
          <div className='mx-auto mb-1.5 inline-flex items-center gap-1.5 rounded-full bg-[#DCE7F5] px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#172B4D] uppercase'>
            <span className='size-1.5 rounded-full bg-[#3B82F6]' aria-hidden />
            Core Engine
          </div>
          <p className='text-xs font-semibold text-[#172B4D] sm:text-sm'>LLMs &amp; Agentic Flow</p>
          <p className='mt-0.5 text-[10px] text-[#64748B] sm:text-[11px]'>Context · Reasoning · UI</p>
        </m.div>

        {/* Surrounding System Nodes */}
        {nodes.map(node => {
          const isHovered = hoveredNode === node.id
          return (
            <div
              key={node.id}
              onPointerEnter={() => setHoveredNode(node.id)}
              onPointerLeave={() => setHoveredNode(null)}
              className={cn(
                'absolute z-10 w-[126px] rounded-xl border bg-[#FFFFFF] px-2.5 py-2 transition-all duration-200 sm:w-[158px] sm:px-3 sm:py-2.5',
                node.pos,
                isHovered
                  ? 'border-[#3B82F6] shadow-[0_10px_22px_-12px_rgba(59,130,246,0.35)] -translate-y-0.5'
                  : 'border-[#E2E8F0] shadow-[0_4px_14px_-10px_rgba(23,43,77,0.12)]'
              )}
            >
              <div className='flex items-center justify-between gap-2'>
                <span className='text-[10px] font-semibold tracking-wider text-[#3B82F6]'>{node.tag}</span>
                <span
                  className={cn(
                    'size-1.5 rounded-full transition-colors',
                    isHovered ? 'bg-[#3B82F6]' : 'bg-[#CBD5E1]'
                  )}
                />
              </div>
              <p className='mt-1 text-xs font-semibold text-[#172B4D]'>{node.title}</p>
              <p className='text-[11px] text-[#64748B]'>{node.sub}</p>
            </div>
          )
        })}

        {/* Tasteful architectural stamp seal (adapted from Henry stamp motif) */}
        <m.div
          initial={reduce ? { opacity: 1, rotate: -6 } : { opacity: 0, scale: 0.85, rotate: -12 }}
          animate={docked ? { opacity: 1, scale: 1, rotate: -6 } : undefined}
          transition={reduce ? { duration: 0 } : { delay: 0.95, duration: 0.45, ease: EASE_OUT }}
          aria-hidden
          className='pointer-events-none absolute right-3 bottom-3 z-20 hidden rounded-md border border-[#3B82F6]/40 bg-[#DCE7F5]/75 px-2 py-0.5 text-[10px] font-semibold tracking-widest text-[#172B4D] uppercase sm:block'
        >
          AI · Full-Stack
        </m.div>
      </m.div>
    </m.div>
  )
}

/* ---------------------------------------------------------------------------------------------------------------
 * Subtle Animated Soft-Blue Ambient Background
 * ------------------------------------------------------------------------------------------------------------- */

const AmbientBackground = ({ reduce }: { reduce: boolean }) => (
  <div aria-hidden className='pointer-events-none fixed inset-0 z-0 overflow-hidden'>
    {/* Subtle top-to-bottom soft blue atmospheric tint */}
    <div
      className='absolute inset-0'
      style={{
        background:
          'linear-gradient(180deg, rgba(220, 231, 245, 0.34) 0%, rgba(248, 250, 252, 0.72) 45%, rgba(220, 231, 245, 0.26) 100%)'
      }}
    />

    {/* Delicate architectural dot grid */}
    <div
      className='absolute inset-0 opacity-45'
      style={{
        backgroundImage: 'radial-gradient(#CBD5E1 1px, transparent 1px)',
        backgroundSize: '28px 28px',
        maskImage: 'radial-gradient(ellipse 85% 85% at 50% 35%, black 35%, transparent 100%)'
      }}
    />

    {/* Soft animated blue-shade washes */}
    <div
      className={cn(
        'absolute -top-36 -right-24 h-[520px] w-[520px] rounded-full blur-3xl will-change-transform',
        !reduce && 'ambient-orb-a'
      )}
      style={{
        background:
          'radial-gradient(circle, rgba(59, 130, 246, 0.16) 0%, rgba(220, 231, 245, 0.55) 45%, transparent 72%)'
      }}
    />
    <div
      className={cn(
        'absolute top-[36%] -left-32 h-[480px] w-[480px] rounded-full blur-3xl will-change-transform',
        !reduce && 'ambient-orb-b'
      )}
      style={{
        background:
          'radial-gradient(circle, rgba(147, 197, 253, 0.28) 0%, rgba(220, 231, 245, 0.45) 50%, transparent 74%)'
      }}
    />
    <div
      className={cn(
        'absolute -bottom-32 right-[12%] h-[460px] w-[460px] rounded-full blur-3xl will-change-transform',
        !reduce && 'ambient-orb-c'
      )}
      style={{
        background:
          'radial-gradient(circle, rgba(59, 130, 246, 0.12) 0%, rgba(220, 231, 245, 0.5) 48%, transparent 75%)'
      }}
    />
  </div>
)

/* ---------------------------------------------------------------------------------------------------------------
 * Main Exported Hero Component
 * ------------------------------------------------------------------------------------------------------------- */

export function HeroNotebook({
  greeting,
  roleLabel,
  headlinePrefix,
  headlineHighlight,
  headlineSuffix,
  description,
  primaryAction,
  secondaryAction,
  statusText,
  nav,
  children,
  className
}: HeroNotebookProps) {
  const [typed, setTyped] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  const systemReduce = useMediaQuery('(prefers-reduced-motion: reduce)')
  const finePointer = useMediaQuery('(min-width: 1024px) and (hover: hover) and (pointer: fine)')

  const docked = typed || systemReduce || !greeting

  const reveal = useMemo(() => {
    return (index: number) => {
      if (systemReduce) {
        return {
          initial: { opacity: 1, y: 0 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0 }
        }
      }
      return {
        initial: { opacity: 0, y: 14 },
        animate: docked ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 },
        transition: {
          delay: TIMING.contentDelay + index * TIMING.contentStagger,
          duration: TIMING.revealDuration,
          ease: EASE_OUT
        }
      }
    }
  }, [docked, systemReduce])

  const cssVars = {
    '--hk-bg': '#F8FAFC'
  } as CSSProperties

  return (
    <MotionConfig reducedMotion='user'>
      <LazyMotion features={domMax}>
        <LayoutGroup>
          <div id='top' style={cssVars} className={cn('relative isolate min-h-dvh bg-[#F8FAFC] text-[#172B4D]', className)}>
            <AmbientBackground reduce={systemReduce} />
            {!docked && <TypedGreeting greeting={greeting} onDone={() => setTyped(true)} />}
            <HeroNavbar greeting={greeting} nav={nav} docked={docked} reduce={systemReduce} />

            <main className='relative z-10'>
              <section
                ref={sectionRef}
                aria-label='Introduction'
                className='relative overflow-x-clip border-b border-[#E2E8F0]'
              >
                <div className='mx-auto grid max-w-6xl items-center gap-10 px-5 pt-16 pb-12 sm:px-8 sm:pt-20 sm:pb-14 lg:min-h-[calc(100dvh-4rem)] lg:grid-cols-12 lg:gap-10 lg:px-10 lg:py-10'>
                  {/* Left Column: Role + Headline + Description + CTAs */}
                  <div className='relative lg:col-span-7'>

                    {/* Role Label */}
                    <m.div {...reveal(0)} className='inline-flex items-center gap-2.5'>
                      <span className='inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 py-1 text-xs font-semibold tracking-wider text-[#172B4D] uppercase shadow-[0_1px_2px_rgba(23,43,77,0.04)]'>
                        <span className='size-1.5 rounded-full bg-[#3B82F6]' aria-hidden />
                        {roleLabel}
                      </span>
                    </m.div>

                    {/* Headline with Soft Blue Highlighter & Editorial Serif Emphasis */}
                    <m.h1
                      {...reveal(1)}
                      className='mt-6 text-[2.2rem] leading-[1.12] font-normal tracking-[-0.03em] text-[#172B4D] sm:text-5xl lg:text-[3.5rem]'
                    >
                      {headlinePrefix}
                      <MarkerHighlight docked={docked} reduce={systemReduce}>
                        {headlineHighlight}
                      </MarkerHighlight>
                      {headlineSuffix}
                    </m.h1>

                    {/* Supporting Description */}
                    <m.p
                      {...reveal(2)}
                      className='mt-6 max-w-2xl text-base leading-relaxed text-[#64748B] sm:text-lg sm:leading-relaxed'
                    >
                      {description}
                    </m.p>

                    {/* Primary & Secondary CTAs */}
                    <m.div {...reveal(3)} className='mt-8 flex flex-wrap items-center gap-x-8 gap-y-4'>
                      <a
                        href={primaryAction.href}
                        className='group inline-flex items-center gap-2 rounded-lg bg-[#EA1A85] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_8px_20px_-10px_rgba(234,26,133,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D11576] hover:shadow-[0_12px_26px_-10px_rgba(234,26,133,0.7)]'
                      >
                        <span>{primaryAction.label}</span>
                        <ArrowUpRight className='size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5' />
                      </a>

                      <a
                        href={secondaryAction.href}
                        className='group relative inline-flex items-center py-2.5 text-sm font-semibold text-[#172B4D] transition-colors hover:text-[#3B82F6]'
                      >
                        <span>{secondaryAction.label}</span>
                        <PenUnderline className='pointer-events-none absolute -bottom-0.5 left-0 h-2.5 w-full text-[#3B82F6]' />
                      </a>
                    </m.div>

                    {/* Subtle Status Line */}
                    <m.div {...reveal(4)} className='mt-10 flex items-center gap-3 pt-4 text-xs font-medium text-[#64748B] sm:text-sm'>
                      <span className='relative flex size-2.5 items-center justify-center' aria-hidden>
                        {!systemReduce && (
                          <span className='absolute inline-flex size-full animate-ping rounded-full bg-[#3B82F6] opacity-50' />
                        )}
                        <span className='relative inline-flex size-2 rounded-full bg-[#3B82F6]' />
                      </span>
                      <span>{statusText}</span>
                    </m.div>
                  </div>

                  {/* Right Column: Subtle AI Developer Systems Schematic */}
                  <div className='lg:col-span-5'>
                    <AISystemsVisual
                      containerRef={sectionRef}
                      docked={docked}
                      reduce={systemReduce}
                      enableCursor={finePointer}
                    />
                  </div>
                </div>
              </section>
              {children}
            </main>
          </div>
        </LayoutGroup>
      </LazyMotion>
    </MotionConfig>
  )
}

export default HeroNotebook

import { useMemo, useState } from 'react'
import { BrainCircuit, HeartPulse, Layers, Megaphone } from 'lucide-react'
import { PROJECTS, type ProjectItem } from '@/data/portfolio'
import { SectionHeading } from '@/components/ui/section-heading'
import { CoverflowCarousel, type CoverflowSlide } from '@/components/ui/coverflow-carousel'
import { cn } from '@/lib/utils'

const CATEGORIES = ['All', 'AI Systems', 'Healthcare Tech', 'Full-Stack', 'Growth'] as const
type CategoryFilter = (typeof CATEGORIES)[number]

const CATEGORY_ICONS: Record<ProjectItem['category'], typeof BrainCircuit> = {
  'AI Systems': BrainCircuit,
  'Healthcare Tech': HeartPulse,
  'Full-Stack': Layers,
  Growth: Megaphone
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<CategoryFilter>('All')
  const [activeIndex, setActiveIndex] = useState(0)

  const carouselProjects = useMemo(() => {
    if (filter === 'All') return PROJECTS
    return PROJECTS.filter(p => p.category === filter)
  }, [filter])

  const slides: CoverflowSlide[] = useMemo(
    () =>
      carouselProjects.map(project => ({
        src: project.image,
        alt: `${project.title} — ${project.accentLabel}`,
        title: project.title,
        subtitle: project.accentLabel
      })),
    [carouselProjects]
  )

  const safeIndex = Math.min(activeIndex, Math.max(0, carouselProjects.length - 1))
  const activeProject = carouselProjects[safeIndex]
  const ActiveIcon = activeProject ? CATEGORY_ICONS[activeProject.category] : BrainCircuit

  const handleFilterChange = (category: CategoryFilter) => {
    setFilter(category)
    setActiveIndex(0)
  }

  return (
    <section
      id='projects'
      aria-labelledby='projects-heading'
      className='flex items-center border-b border-[#E2E8F0] py-10 sm:py-12 lg:min-h-[calc(100dvh-4rem)]'
    >
      <div className='mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10'>
        <div className='flex flex-col justify-between gap-4 lg:flex-row lg:items-end'>
          <SectionHeading
            id='projects-heading'
            kicker='Projects'
            title={
              <>
                Selected applications{' '}
                <span className='font-serif text-[1.12em] font-normal italic text-[#3B82F6]'>
                  and systems.
                </span>
              </>
            }
            subtitle='Drag, click any card, or use arrow keys to explore all 10 projects.'
          />

          <div role='group' aria-label='Filter projects by category' className='flex flex-wrap gap-2'>
            {CATEGORIES.map(category => {
              const active = filter === category
              return (
                <button
                  key={category}
                  type='button'
                  aria-pressed={active}
                  onClick={() => handleFilterChange(category)}
                  className={cn(
                    'rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors',
                    active
                      ? 'border-[#172B4D] bg-[#172B4D] text-white'
                      : 'border-[#E2E8F0] bg-[#FFFFFF] text-[#64748B] hover:border-[#3B82F6]/50 hover:text-[#172B4D]'
                  )}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </div>

        {/* Coverflow Showcase + Synchronized Active Project Card */}
        <div className='mt-6 rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] px-3 pt-4 pb-5 sm:px-6 sm:pt-5 sm:pb-6'>
          <div className='flex items-center justify-between px-1'>
            <span className='text-xs font-semibold tracking-wider text-[#64748B] uppercase'>
              {filter === 'All' ? 'All Projects' : `${filter} Projects`}
            </span>
            <span className='font-mono text-xs font-medium text-[#64748B]'>
              {String(safeIndex + 1).padStart(2, '0')} / {String(carouselProjects.length).padStart(2, '0')}
            </span>
          </div>

          <CoverflowCarousel
            key={filter}
            slides={slides}
            cardWidth='clamp(160px, 16vw, 204px)'
            rotate={40}
            depth={0.58}
            perspective={3.1}
            falloff={0.58}
            fade={0.13}
            gap={0.08}
            loop={carouselProjects.length >= 3}
            showNavigation
            showPagination
            onSlideChange={setActiveIndex}
            label='Projects carousel'
          />

          {activeProject && (
            <div
              key={activeProject.id}
              className='mx-auto mt-4 max-w-3xl rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 duration-300 animate-in fade-in sm:p-5'
            >
              <div className='flex flex-wrap items-center justify-between gap-2'>
                <span className='inline-flex items-center gap-1.5 rounded-md bg-[#DCE7F5] px-2.5 py-0.5 text-xs font-semibold text-[#172B4D]'>
                  <ActiveIcon className='size-3.5 text-[#3B82F6]' aria-hidden />
                  {activeProject.accentLabel}
                </span>
                <span className='text-xs font-medium text-[#64748B]'>{activeProject.category}</span>
              </div>

              <h3 className='mt-2.5 text-base font-bold tracking-tight text-[#EA1A85] sm:text-lg'>
                {activeProject.title}
              </h3>

              <p className='mt-1.5 text-xs leading-relaxed text-[#64748B] sm:text-sm'>
                {activeProject.summary}
              </p>

              <div className='mt-3 rounded-lg border border-[#E2E8F0] border-l-2 border-l-[#3B82F6] bg-[#FFFFFF] px-3.5 py-2.5'>
                <p className='text-[10px] font-semibold tracking-wider text-[#64748B] uppercase'>
                  Contribution
                </p>
                <p className='mt-0.5 text-xs leading-relaxed text-[#172B4D] sm:text-sm'>
                  {activeProject.contribution}
                </p>
              </div>

              <ul className='mt-3 flex flex-wrap gap-1.5' aria-label='Technologies used'>
                {activeProject.technologies.map(tech => (
                  <li
                    key={tech}
                    className='rounded-md border border-[#E2E8F0] bg-[#FFFFFF] px-2 py-0.5 text-[11px] font-medium text-[#172B4D]'
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

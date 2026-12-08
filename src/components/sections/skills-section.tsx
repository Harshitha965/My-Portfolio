import { m } from 'motion/react'
import { Cpu, Database, Layout, Server, Wrench } from 'lucide-react'
import { SKILL_GROUPS } from '@/data/portfolio'
import { SectionHeading } from '@/components/ui/section-heading'

const GROUP_ICONS: Record<string, typeof Cpu> = {
  ai: Cpu,
  backend: Server,
  frontend: Layout,
  database: Database,
  tools: Wrench
}

export function SkillsSection() {
  return (
    <section
      id='skills'
      aria-labelledby='skills-heading'
      className='flex items-center border-b border-[#E2E8F0] py-12 sm:py-16 lg:min-h-[calc(100dvh-4rem)]'
    >
      <div className='mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10'>
        <SectionHeading
          id='skills-heading'
          kicker='Technical Skills'
          title={
            <>
              <span className='text-[#EA1A85]'>Capabilities</span> across AI and{' '}
              <span className='font-serif text-[1.12em] font-normal italic text-[#3B82F6]'>
                full-stack software.
              </span>
            </>
          }
          subtitle='Retrieval architectures, backend APIs, relational databases, and modern web interfaces.'
        />

        <div className='mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3'>
          {SKILL_GROUPS.map((group, index) => {
            const Icon = GROUP_ICONS[group.id] ?? Cpu
            return (
              <m.div
                key={group.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
                className='rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 transition-all duration-200 hover:border-[#3B82F6]/40 hover:shadow-[0_10px_24px_-18px_rgba(23,43,77,0.18)]'
              >
                <div className='flex items-center gap-3'>
                  <span className='inline-flex size-8 items-center justify-center rounded-lg bg-[#FDE8F2]'>
                    <Icon className='size-4 text-[#EA1A85]' aria-hidden />
                  </span>
                  <h3 className='text-sm font-semibold text-[#172B4D] sm:text-base'>{group.title}</h3>
                </div>

                <ul className='mt-4 flex flex-wrap gap-1.5'>
                  {group.skills.map(skill => (
                    <li
                      key={skill}
                      className='rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-xs font-medium text-[#172B4D]'
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </m.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

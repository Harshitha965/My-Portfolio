import { m } from 'motion/react'
import { Briefcase, Calendar, MapPin } from 'lucide-react'
import { EXPERIENCE } from '@/data/portfolio'
import { SectionHeading } from '@/components/ui/section-heading'

export function ExperienceSection() {
  return (
    <section
      id='experience'
      aria-labelledby='experience-heading'
      className='flex items-center border-b border-[#E2E8F0] py-12 sm:py-16 lg:min-h-[calc(100dvh-4rem)]'
    >
      <div className='mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10'>
        <SectionHeading
          id='experience-heading'
          kicker='Experience'
          title={
            <>
              Professional{' '}
              <span className='font-serif text-[1.12em] font-normal italic text-[#3B82F6]'>
                industry experience.
              </span>
            </>
          }
          subtitle='AI application development, backend services, healthcare systems, and Agile delivery.'
        />

        <div className='mt-8 space-y-5'>
          {EXPERIENCE.map(item => (
            <m.article
              key={`${item.company}-${item.period}`}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className='rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 sm:p-7'
            >
              <div className='flex flex-col justify-between gap-3 border-b border-[#E2E8F0] pb-5 sm:flex-row sm:items-center'>
                <div>
                  <div className='inline-flex items-center gap-2 rounded-md bg-[#FDE8F2] px-2.5 py-0.5 text-xs font-semibold text-[#EA1A85]'>
                    <Briefcase className='size-3.5 text-[#EA1A85]' aria-hidden />
                    {item.type}
                  </div>
                  <h3 className='mt-2.5 text-lg font-bold tracking-tight text-[#172B4D] sm:text-xl'>{item.role}</h3>
                  <p className='mt-0.5 text-sm font-medium text-[#3B82F6] sm:text-base'>{item.company}</p>
                </div>

                <div className='flex flex-col gap-1 text-xs text-[#64748B] sm:items-end sm:text-sm'>
                  <span className='inline-flex items-center gap-1.5 font-medium text-[#172B4D]'>
                    <Calendar className='size-3.5 text-[#3B82F6]' aria-hidden />
                    {item.period}
                  </span>
                  <span className='inline-flex items-center gap-1.5'>
                    <MapPin className='size-3.5 text-[#64748B]' aria-hidden />
                    {item.location}
                  </span>
                </div>
              </div>

              <ul className='mt-5 grid gap-3 sm:grid-cols-2'>
                {item.highlights.map((highlight, idx) => (
                  <li
                    key={idx}
                    className='flex items-start gap-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 text-xs leading-relaxed text-[#64748B] sm:text-sm'
                  >
                    <span className='mt-1.5 size-1.5 flex-none rounded-full bg-[#3B82F6]' aria-hidden />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </m.article>
          ))}
        </div>
      </div>
    </section>
  )
}

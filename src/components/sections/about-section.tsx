import { m } from 'motion/react'
import { Globe, MapPin } from 'lucide-react'
import { PROFILE } from '@/data/portfolio'
import { SectionHeading } from '@/components/ui/section-heading'

export function AboutSection() {
  return (
    <section
      id='about'
      aria-labelledby='about-heading'
      className='flex items-center border-b border-[#E2E8F0] py-12 sm:py-16 lg:min-h-[calc(100dvh-4rem)]'
    >
      <div className='mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10'>
        <div className='grid items-center gap-10 lg:grid-cols-12 lg:gap-12'>
          <div className='lg:col-span-5'>
            <SectionHeading
              id='about-heading'
              kicker='About'
              title={
                <>
                  Practical AI applications with{' '}
                  <span className='font-serif text-[1.12em] font-normal italic text-[#3B82F6]'>
                    engineering discipline.
                  </span>
                </>
              }
            />

            <div className='mt-5 space-y-3.5 text-sm leading-relaxed text-[#64748B] sm:text-base'>
              {PROFILE.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className='mt-6 flex flex-wrap gap-2.5'>
              <span className='inline-flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#172B4D]'>
                <MapPin className='size-3.5 text-[#3B82F6]' aria-hidden />
                {PROFILE.location}
              </span>
              <span className='inline-flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#172B4D]'>
                <Globe className='size-3.5 text-[#3B82F6]' aria-hidden />
                {PROFILE.languages.join(', ')}
              </span>
            </div>
          </div>

          <div className='grid gap-4 sm:grid-cols-2 lg:col-span-7'>
            {PROFILE.focusPillars.map((pillar, index) => (
              <m.div
                key={pillar.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className='rounded-xl border border-[#F0B8D4] bg-[#FCEBF3] p-5 transition-colors hover:border-[#EA1A85]/60'
              >
                <span className='inline-block rounded-md bg-[#DCE7F5] px-2 py-0.5 text-xs font-semibold text-[#172B4D]'>
                  0{index + 1}
                </span>
                <h3 className='mt-3 text-base font-semibold text-[#172B4D]'>{pillar.title}</h3>
                <p className='mt-1.5 text-sm leading-relaxed text-[#64748B]'>{pillar.detail}</p>
              </m.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

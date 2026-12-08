import { m } from 'motion/react'
import { Award, GraduationCap } from 'lucide-react'
import { CERTIFICATIONS, EDUCATION } from '@/data/portfolio'
import { SectionHeading } from '@/components/ui/section-heading'

export function EducationCertificationsSection() {
  return (
    <section
      id='education'
      aria-labelledby='education-heading'
      className='flex items-center border-b border-[#E2E8F0] py-12 sm:py-16 lg:min-h-[calc(100dvh-4rem)]'
    >
      <div className='mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10'>
        <SectionHeading
          id='education-heading'
          kicker='Education & Credentials'
          title={
            <>
              Academic background &amp;{' '}
              <span className='font-serif text-[1.12em] font-normal italic text-[#3B82F6]'>
                certifications.
              </span>
            </>
          }
        />

        <div className='mt-8 grid gap-6 lg:grid-cols-12'>
          {/* Education Card */}
          <m.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className='lg:col-span-5'
          >
            <div className='flex h-full flex-col justify-between rounded-xl border border-[#F0B8D4] bg-[#FCEBF3] p-6'>
              <div>
                <div className='inline-flex size-9 items-center justify-center rounded-lg bg-[#DCE7F5] text-[#3B82F6]'>
                  <GraduationCap className='size-4' aria-hidden />
                </div>

                <p className='mt-4 text-xs font-semibold tracking-wider text-[#3B82F6] uppercase'>Education</p>
                <h3 className='mt-1.5 text-lg font-bold text-[#172B4D]'>{EDUCATION.degree}</h3>
                <p className='mt-1 text-sm font-medium text-[#64748B]'>{EDUCATION.institution}</p>
              </div>

              <dl className='mt-5 grid grid-cols-2 gap-3 border-t border-[#F0B8D4]/70 pt-4 text-sm'>
                <div>
                  <dt className='text-xs text-[#64748B]'>Duration</dt>
                  <dd className='mt-0.5 font-semibold text-[#172B4D]'>{EDUCATION.period}</dd>
                </div>
                <div>
                  <dt className='text-xs text-[#64748B]'>Score</dt>
                  <dd className='mt-0.5 font-semibold text-[#172B4D]'>{EDUCATION.score}</dd>
                </div>
                <div className='col-span-2'>
                  <dt className='text-xs text-[#64748B]'>Location</dt>
                  <dd className='mt-0.5 font-medium text-[#172B4D]'>{EDUCATION.location}</dd>
                </div>
              </dl>
            </div>
          </m.div>

          {/* Certifications Grid */}
          <div className='grid gap-3.5 sm:grid-cols-2 lg:col-span-7'>
            {CERTIFICATIONS.map((group, index) => (
              <m.div
                key={group.issuer}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.38, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
                className='rounded-xl border border-[#F0B8D4] bg-[#FCEBF3] p-4 transition-colors hover:border-[#EA1A85]/60'
              >
                <div className='flex items-center gap-2'>
                  <Award className='size-4 text-[#3B82F6]' aria-hidden />
                  <h3 className='text-xs font-bold tracking-wide text-[#172B4D] uppercase'>{group.issuer}</h3>
                </div>
                <ul className='mt-2.5 space-y-1.5'>
                  {group.items.map(cert => (
                    <li key={cert} className='flex items-start gap-2 text-xs leading-snug text-[#64748B] sm:text-[13px]'>
                      <span className='mt-1.5 size-1 flex-none rounded-full bg-[#3B82F6]' aria-hidden />
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </m.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

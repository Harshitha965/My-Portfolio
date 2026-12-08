import { useState } from 'react'
import { m } from 'motion/react'
import { ArrowUp, ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { PROFILE } from '@/data/portfolio'
import { SectionHeading } from '@/components/ui/section-heading'

export function ContactSection() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      // Fallback: mailto still works if clipboard API is unavailable
    }
  }

  return (
    <section id='contact' aria-labelledby='contact-heading' className='py-12 sm:py-16'>
      <div className='mx-auto max-w-6xl px-5 sm:px-8 lg:px-10'>
        <m.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className='rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 sm:p-9'
        >
          <div className='grid gap-8 lg:grid-cols-12 lg:items-center'>
            <div className='lg:col-span-6'>
              <SectionHeading
                id='contact-heading'
                kicker='Contact'
                title={
                  <>
                    Let’s connect on{' '}
                    <span className='font-serif text-[1.12em] font-normal italic text-[#3B82F6]'>
                      AI applications.
                    </span>
                  </>
                }
                subtitle='Reach out via email, LinkedIn, or GitHub for AI App Developer roles, full-stack projects, or collaborations.'
              />

              <div className='mt-5 inline-flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-xs font-medium text-[#172B4D]'>
                <MapPin className='size-3.5 text-[#3B82F6]' aria-hidden />
                <span>{PROFILE.location}</span>
              </div>
            </div>

            <div className='space-y-3 lg:col-span-6'>
              {/* Email Card */}
              <div className='flex flex-col gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 sm:flex-row sm:items-center sm:justify-between'>
                <a href={`mailto:${PROFILE.email}`} className='group flex min-w-0 items-center gap-3'>
                  <span className='inline-flex size-9 flex-none items-center justify-center rounded-lg bg-[#DCE7F5] text-[#3B82F6]'>
                    <Mail className='size-4' aria-hidden />
                  </span>
                  <div className='min-w-0'>
                    <p className='text-[11px] font-medium text-[#64748B]'>Email</p>
                    <p className='truncate text-sm font-semibold text-[#172B4D] transition-colors group-hover:text-[#3B82F6]'>
                      {PROFILE.email}
                    </p>
                  </div>
                </a>

                <button
                  type='button'
                  onClick={handleCopyEmail}
                  className='inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-1.5 text-xs font-semibold text-[#172B4D] transition-colors hover:border-[#3B82F6] hover:text-[#3B82F6]'
                >
                  {copied ? (
                    <>
                      <Check className='size-3.5 text-[#3B82F6]' aria-hidden />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className='size-3.5' aria-hidden />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* LinkedIn & GitHub Cards */}
              <div className='grid gap-3 sm:grid-cols-2'>
                <a
                  href={PROFILE.linkedin}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='group flex items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 transition-colors hover:border-[#3B82F6]/50'
                >
                  <div className='flex min-w-0 items-center gap-3'>
                    <span className='inline-flex size-9 flex-none items-center justify-center rounded-lg bg-[#DCE7F5] text-[#3B82F6]'>
                      <Linkedin className='size-4' aria-hidden />
                    </span>
                    <div className='min-w-0'>
                      <p className='text-[11px] font-medium text-[#64748B]'>LinkedIn</p>
                      <p className='truncate text-sm font-semibold text-[#172B4D] transition-colors group-hover:text-[#3B82F6]'>
                        Harshitha Kosana
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className='size-4 flex-none text-[#64748B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#3B82F6]' aria-hidden />
                </a>

                <a
                  href={PROFILE.github}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='group flex items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 transition-colors hover:border-[#3B82F6]/50'
                >
                  <div className='flex min-w-0 items-center gap-3'>
                    <span className='inline-flex size-9 flex-none items-center justify-center rounded-lg bg-[#DCE7F5] text-[#3B82F6]'>
                      <Github className='size-4' aria-hidden />
                    </span>
                    <div className='min-w-0'>
                      <p className='text-[11px] font-medium text-[#64748B]'>GitHub</p>
                      <p className='truncate text-sm font-semibold text-[#172B4D] transition-colors group-hover:text-[#3B82F6]'>
                        @Harshitha965
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className='size-4 flex-none text-[#64748B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#3B82F6]' aria-hidden />
                </a>
              </div>
            </div>
          </div>
        </m.div>

        <footer className='mt-8 flex flex-col items-center justify-between gap-3 border-t border-[#E2E8F0] pt-6 text-xs text-[#64748B] sm:flex-row'>
          <p>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.role}
          </p>
          <a
            href='#top'
            className='inline-flex items-center gap-1.5 font-medium text-[#172B4D] transition-colors hover:text-[#3B82F6]'
          >
            <span>Back to top</span>
            <ArrowUp className='size-3.5' aria-hidden />
          </a>
        </footer>
      </div>
    </section>
  )
}

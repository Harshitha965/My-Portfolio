import HeroNotebook from '@/components/ui/hero-notebook'
import { AboutSection } from '@/components/sections/about-section'
import { SkillsSection } from '@/components/sections/skills-section'
import { ProjectsSection } from '@/components/sections/projects-section'
import { ExperienceSection } from '@/components/sections/experience-section'
import { EducationCertificationsSection } from '@/components/sections/education-certifications-section'
import { ContactSection } from '@/components/sections/contact-section'
import { NAV_ITEMS, PROFILE } from '@/data/portfolio'

export function App() {
  return (
    <HeroNotebook
      greeting={PROFILE.greeting}
      roleLabel={PROFILE.role}
      headlinePrefix={PROFILE.heroHeadlinePrefix}
      headlineHighlight={PROFILE.heroHeadlineHighlight}
      headlineSuffix={PROFILE.heroHeadlineSuffix}
      description={PROFILE.heroDescription}
      primaryAction={{ label: 'View My Projects', href: '#projects' }}
      secondaryAction={{ label: 'Contact Me', href: '#contact' }}
      statusText={`5 months industry experience · ${PROFILE.location}`}
      nav={NAV_ITEMS}
    >
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <EducationCertificationsSection />
      <ContactSection />
    </HeroNotebook>
  )
}

export default App

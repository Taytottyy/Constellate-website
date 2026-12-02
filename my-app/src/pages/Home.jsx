import AboutUs from '../components/AboutUs'
import ContactCTA from '../components/ContactCTA'
import Hero from '../components/Hero'
import HomeSummary from '../components/HomeSummary'
import UniversityBanner from '../components/UniversityBanner'
import { PROCESS, stepNumber } from '../data/process'
import { SERVICES } from '../data/services'

export default function Home() {
  return (
    <>
      <Hero />
      <UniversityBanner />
      <AboutUs />
      <HomeSummary
        eyebrow={SERVICES.eyebrow}
        title={SERVICES.title}
        linkTo="/services"
        linkLabel="See our services"
        items={SERVICES.items.map(({ Icon, title, points }) => ({ title, points, mark: <Icon /> }))}
      />
      <HomeSummary
        eyebrow={PROCESS.eyebrow}
        title={PROCESS.title}
        linkTo="/how-it-works"
        linkLabel="See how it works"
        items={PROCESS.steps.map(({ title, points }, i) => ({ title, points, mark: stepNumber(i) }))}
      />
      <ContactCTA />
    </>
  )
}

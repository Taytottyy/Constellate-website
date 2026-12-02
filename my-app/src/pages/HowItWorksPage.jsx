import ContactCTA from '../components/ContactCTA'
import HowItWorks from '../components/HowItWorks'
import PageHeader from '../components/PageHeader'

export default function HowItWorksPage() {
  return (
    <>
      <PageHeader eyebrow="Our Process" title={<>How it <span className="accent">works</span></>}>
        From first conversation to final deliverable, we guide every engagement with structure, mentorship, and a
        shared commitment to impact.
      </PageHeader>
      <HowItWorks />
      <ContactCTA />
    </>
  )
}

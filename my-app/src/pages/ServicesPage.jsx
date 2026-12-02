import ContactCTA from '../components/ContactCTA'
import PageHeader from '../components/PageHeader'
import Services from '../components/Services'

export default function ServicesPage() {
  return (
    <>
      <PageHeader eyebrow="What We Offer" title={<>Our <span className="accent">services</span></>}>
        Student-led teams deliver professional-grade consulting across the disciplines that matter most to small
        businesses and nonprofits.
      </PageHeader>
      <Services />
      <ContactCTA />
    </>
  )
}

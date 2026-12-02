import JoinTeamCTA from '../components/JoinTeamCTA'
import PageHeader from '../components/PageHeader'
import TeamGrid from '../components/TeamGrid'

export default function TeamPage() {
  return (
    <>
      <PageHeader eyebrow="Our Team" title={<>Meet the <span className="accent">people</span> behind Constellate</>}>
        Student leaders from universities across the country, united by a belief that consulting can be a force for
        community good.
      </PageHeader>
      <TeamGrid />
      <JoinTeamCTA />
    </>
  )
}

import ConstellationBackground from './ConstellationBackground'
import '../styles/layout.css'

export default function PageHeader({ eyebrow, title, children }) {
  return (
    <section className="page-header">
      <ConstellationBackground />
      <div className="container">
        <div className="page-header__inner">
          <span className="eyebrow" style={{ color: 'var(--gold)' }}>{eyebrow}</span>
          <h1 className="heading-xl">{title}</h1>
          <p className="lead">{children}</p>
        </div>
      </div>
    </section>
  )
}

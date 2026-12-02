import FormButtons from './FormButtons'
import '../styles/home.css'

export default function ContactCTA() {
  return (
    <section id="contact" className="section section--surface cta">
      <div className="container cta__inner">
        <h2 className="heading-lg">Let’s work together.</h2>
        <p className="lead">
          Whether you are a small business, a nonprofit, or an ambitious student, we would love to hear from you.
        </p>
        <div className="btn-row"><FormButtons light={false} /></div>
      </div>
    </section>
  )
}

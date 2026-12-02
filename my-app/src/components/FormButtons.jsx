import { JOIN_FORM, PARTNER_FORM } from '../data/links'

export default function FormButtons({ small = false, onClick, light = true }) {
  const size = small ? ' btn--sm' : ''
  return (
    <>
      <a className={`btn ${light ? 'btn--ghost-light' : 'btn--ghost-dark'}${size}`} href={PARTNER_FORM} target="_blank" rel="noopener noreferrer" onClick={onClick}>
        Partner With Us
      </a>
      <a className={`btn btn--gold${size}`} href={JOIN_FORM} target="_blank" rel="noopener noreferrer" onClick={onClick}>
        Join Our Team
      </a>
    </>
  )
}

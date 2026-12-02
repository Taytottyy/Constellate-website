import { useEffect, useRef, useState } from 'react'

// Fades its child in once it scrolls into view. Motion is turned off in CSS for reduced-motion users.
export default function Reveal({ as: Tag = 'div', index = 0, className = '', style, children, ...rest }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); io.disconnect() }
    }, { rootMargin: '0px 0px -60px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Tag ref={ref} className={`reveal ${visible ? 'is-visible' : ''} ${className}`} style={{ '--i': index, ...style }} {...rest}>
      {children}
    </Tag>
  )
}

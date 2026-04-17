import { useRef, useState, useEffect } from 'react'
import useCounter from '../../hooks/useCounter'

const STATS = [
  { icon: 'currency-rupee', target: 55,  suffix: ' Cr+', label: 'AUM Managed',       delay: 1 },
  { icon: 'clock-history',  target: 25,  suffix: '+ Yrs',label: 'Market Experience', delay: 2 },
  { icon: 'people-fill',    target: 500, suffix: '+',    label: 'Happy Investors',   delay: 3 },
  { icon: 'geo-alt-fill',   target: 4,   suffix: '',     label: 'Cities Covered',    delay: 4 },
]

function StatItem({ icon, target, suffix, label, delay, inView }) {
  const count = useCounter(target, 1800, inView)
  return (
    <div className={`col-6 col-md-3 reveal delay-${delay}`}>
      <div className="stat-card">
        <div className="stat-icon"><i className={`bi bi-${icon}`}></i></div>
        <div className="stat-num">{target >= 1 ? count.toLocaleString('en-IN') : count}{suffix}</div>
        <div className="stat-label">{label}</div>
      </div>
    </div>
  )
}

export default function StatsBar() {
  const ref    = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true) },
      { threshold: 0.3 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section className="stats-bar" ref={ref}>
      <div className="container">
        <div className="row g-0 justify-content-center">
          {STATS.map((s, i) => (
            <StatItem key={i} {...s} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  )
}

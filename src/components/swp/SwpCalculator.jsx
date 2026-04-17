import { useState } from 'react'
import { WA_SWP } from '../../constants/whatsapp'

const SLIDERS = [
  { label: 'Total Corpus (₹)',       key: 'corpus',  min: 100000,  max: 50000000, step: 100000, fmt: v => '₹' + Number(v).toLocaleString('en-IN') },
  { label: 'Monthly Withdrawal (₹)', key: 'monthly', min: 5000,    max: 500000,   step: 1000,   fmt: v => '₹' + Number(v).toLocaleString('en-IN') },
  { label: 'Duration (Years)',        key: 'years',   min: 1,       max: 40,       step: 1,      fmt: v => v + ' yrs' },
  { label: 'Expected Return (%)',     key: 'rate',    min: 6,       max: 18,       step: 0.5,    fmt: v => v + '%' },
]

function calcSWP(corpus, monthly, years, rate) {
  const r = rate / 100 / 12
  const n = years * 12
  const totalWithdrawn = monthly * n
  const fv = corpus * Math.pow(1 + r, n) - monthly * ((Math.pow(1 + r, n) - 1) / r)
  return { totalWithdrawn, endValue: Math.max(fv, 0) }
}

export default function SwpCalculator() {
  const [values, setValues] = useState({ corpus: 5000000, monthly: 30000, years: 20, rate: 11 })
  const set = (key, val) => setValues(v => ({ ...v, [key]: val }))
  const fmt = v => '₹' + Math.round(v).toLocaleString('en-IN')

  const { corpus, monthly, years, rate } = values
  const { totalWithdrawn, endValue } = calcSWP(corpus, monthly, years, rate)

  const SUMMARY = [
    { label: 'Starting Corpus',                      val: fmt(corpus),         icon: 'bi-bank2'           },
    { label: 'Monthly Income',                        val: fmt(monthly),         icon: 'bi-calendar-check', highlight: true },
    { label: `Total Withdrawn over ${years} yrs`,    val: fmt(totalWithdrawn),  icon: 'bi-cash-stack'      },
    { label: 'Corpus Remaining',                      val: fmt(endValue),        icon: 'bi-graph-up-arrow', green: true },
  ]

  return (
    <section style={{ padding: '80px 0', background: 'var(--light-bg)' }}>
      <div className="container">
        <div className="text-center mb-5 reveal">
          <span className="section-label">Plan Your Retirement</span>
          <h2 className="section-heading">SWP Calculator</h2>
          <div className="section-divider"></div>
          <p className="section-desc mt-3">See how much monthly income your corpus can generate.</p>
        </div>
        <div className="row g-4 align-items-start">

          {/* Sliders */}
          <div className="col-lg-7 reveal-left">
            <div style={{ background: '#fff', borderRadius: 20, padding: '36px', boxShadow: 'var(--shadow-md)' }}>
              {SLIDERS.map(f => (
                <div key={f.key} className="mb-4">
                  <div className="d-flex justify-content-between mb-2">
                    <label style={{ fontFamily: 'Poppins,sans-serif', fontWeight: 600, fontSize: '0.88rem', color: 'var(--navy)' }}>{f.label}</label>
                    <span style={{ fontFamily: 'Poppins,sans-serif', fontWeight: 700, color: 'var(--green)', fontSize: '0.95rem' }}>{f.fmt(values[f.key])}</span>
                  </div>
                  <input
                    type="range"
                    className="form-range"
                    min={f.min} max={f.max} step={f.step}
                    value={values[f.key]}
                    onChange={e => set(f.key, Number(e.target.value))}
                    style={{ accentColor: 'var(--green)' }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Summary */}
          <div className="col-lg-5 reveal-right">
            <div style={{ background: 'var(--navy)', borderRadius: 20, padding: '36px', boxShadow: 'var(--shadow-lg)', color: '#fff' }}>
              <h4 style={{ fontFamily: 'Poppins,sans-serif', fontWeight: 700, marginBottom: 28 }}>Your SWP Summary</h4>
              {SUMMARY.map((r, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '14px 0',
                  borderBottom: i < 3 ? '1px solid rgba(255,255,255,0.1)' : 'none',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <i className={`bi ${r.icon}`} style={{ color: r.green ? 'var(--green)' : 'var(--gold)', fontSize: '1rem' }}></i>
                    <span style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.65)' }}>{r.label}</span>
                  </div>
                  <span style={{
                    fontFamily: 'Poppins,sans-serif', fontWeight: 700,
                    fontSize: r.highlight ? '1.1rem' : '0.95rem',
                    color: r.highlight ? 'var(--gold)' : r.green ? 'var(--green)' : '#fff',
                  }}>{r.val}</span>
                </div>
              ))}
              <p style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.35)', marginTop: 20, marginBottom: 0 }}>
                *Assumed {rate}% p.a. return. For illustration only. Actual returns may vary.
              </p>
            </div>
            <a href={WA_SWP} target="_blank" rel="noopener noreferrer" className="btn-primary-custom text-decoration-none mt-4 w-100 justify-content-center">
              <i className="bi bi-whatsapp"></i> Start My SWP Plan
            </a>
          </div>

        </div>
      </div>
    </section>
  )
}

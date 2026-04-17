const ITEMS = [
  { icon: 'bi-shield-lock-fill',    label: 'SEBI Regulated'    },
  { icon: 'bi-patch-check-fill',    label: 'AMFI Registered'   },
  { icon: 'bi-trophy-fill',         label: 'NJ Wealth Partner' },
  { icon: 'bi-bank2',               label: 'All Major AMCs'    },
  { icon: 'bi-phone-fill',          label: 'Digital KYC'       },
]

export default function TrustStrip() {
  return (
    <section className="trust-strip">
      <div className="container">
        <div className="row align-items-center justify-content-center g-3">
          {ITEMS.map((item, i) => (
            <div key={i} className="col-6 col-md reveal">
              <div className="trust-strip-item">
                <i className={`bi ${item.icon}`}></i>
                <span>{item.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

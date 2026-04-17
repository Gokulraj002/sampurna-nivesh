const CARDS = [
  { img: '/images/promo-4-stages-wealth.jpeg',       label: '4 Stages of Wealth'              },
  { img: '/images/promo-4-advantages-mfd.jpeg',      label: '4 Advantages of MFD Guidance'   },
  { img: '/images/promo-real-returns-inflation.jpeg', label: 'Real Returns vs Inflation'       },
  { img: '/images/promo-portfolio-review.jpeg',       label: 'Portfolio Review'                },
  { img: '/images/promo-long-term-vision.jpeg',       label: 'Long-Term Vision'                },
  { img: '/images/promo-asset-allocation.jpeg',       label: 'Asset Allocation'                },
  { img: '/images/promo-360-mfd-support.jpeg',        label: '360° MFD Support'                },
  { img: '/images/promo-early-vs-late-investor.jpeg', label: 'Start Early vs Late'             },
  { img: '/images/promo-sip-time-crease.jpeg',        label: 'Time in SIPs'                    },
  { img: '/images/promo-stay-invested.jpeg',          label: 'Stay Invested'                   },
  { img: '/images/promo-wealth-consistency.jpeg',     label: 'Consistency + Patience'          },
  { img: '/images/promo-rainy-day-mf.jpeg',           label: 'Financial Emergency Fund'        },
  { img: '/images/promo-mf-for-everyone.jpeg',        label: 'MF for Everyone'                 },
  { img: '/images/promo-traditional-to-mf.jpeg',      label: 'Upgrade to Mutual Funds'         },
  { img: '/images/promo-swp-cashflow.jpeg',           label: 'SWP Cash Flow'                   },
  { img: '/images/promo-3es-investing.jpeg',           label: 'Control Your 3 Es'               },
  { img: '/images/promo-building-blocks.jpeg',        label: 'Building Blocks'                 },
]

// First 8 repeated for seamless loop
const LOOP_EXTRA = CARDS.slice(0, 8)

export default function InsightsGallery() {
  return (
    <section className="insights-section">
      <div className="container">
        <div className="text-center mb-5 reveal">
          <span className="section-label">Knowledge Hub</span>
          <h2 className="section-heading">Financial Insights &amp; Tips</h2>
          <div className="section-divider"></div>
          <p className="section-desc mt-3">
            Practical wisdom to help you invest smarter, save more, and build lasting wealth.
          </p>
        </div>
        <div className="insights-marquee-wrap">
          <div className="insights-marquee">
            {CARDS.map((item, i) => (
              <div key={i} className="insight-card">
                <img src={item.img} alt={item.label} loading="lazy" />
                <div className="insight-card-label">{item.label}</div>
              </div>
            ))}
            {LOOP_EXTRA.map((item, i) => (
              <div key={`dup-${i}`} className="insight-card" aria-hidden="true">
                <img src={item.img} alt="" loading="lazy" />
                <div className="insight-card-label">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

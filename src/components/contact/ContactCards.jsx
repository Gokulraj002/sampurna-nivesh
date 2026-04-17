import { WA_GENERAL } from '../../constants/whatsapp'
import { PHONE, PHONE_HREF, EMAIL, EMAIL_HREF } from '../../constants/siteConfig'

const CARDS = [
  {
    icon: 'bi-whatsapp', iconColor: '#25D366', bg: 'rgba(37,211,102,0.08)',
    title: 'WhatsApp', sub: 'Fastest Response',
    line1: PHONE, line2: 'Available 9 AM – 8 PM, Mon–Sat',
    href: WA_GENERAL, cta: 'Chat Now', delay: 1,
  },
  {
    icon: 'bi-telephone-fill', iconColor: 'var(--navy)', bg: 'rgba(30,43,77,0.06)',
    title: 'Phone Call', sub: 'Direct Line',
    line1: PHONE, line2: 'Call anytime 9 AM – 7 PM',
    href: PHONE_HREF, cta: 'Call Now', delay: 2,
  },
  {
    icon: 'bi-envelope-fill', iconColor: 'var(--gold)', bg: 'rgba(200,155,85,0.08)',
    title: 'Email', sub: 'For Documents',
    line1: EMAIL, line2: 'Reply within 24 hours',
    href: EMAIL_HREF, cta: 'Send Email', delay: 3,
  },
]

export default function ContactCards() {
  return (
    <section style={{ padding: '80px 0', background: '#fff' }}>
      <div className="container">
        <div className="text-center mb-5 reveal">
          <span className="section-label">Reach Us</span>
          <h2 className="section-heading">Multiple Ways to Connect</h2>
          <div className="section-divider"></div>
        </div>
        <div className="row g-4">
          {CARDS.map((c, i) => (
            <div key={i} className={`col-md-4 reveal delay-${c.delay}`}>
              <div style={{
                background: '#fff', borderRadius: 20, padding: '36px 28px', textAlign: 'center',
                boxShadow: 'var(--shadow-md)', border: '1px solid rgba(0,0,0,0.06)',
                height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center',
              }}>
                <div style={{
                  width: 72, height: 72, borderRadius: 20, background: c.bg,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20,
                }}>
                  <i className={`bi ${c.icon}`} style={{ fontSize: '1.8rem', color: c.iconColor }}></i>
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--green)', fontFamily: 'Poppins,sans-serif', fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 6 }}>{c.sub}</div>
                <h5 style={{ fontFamily: 'Poppins,sans-serif', color: 'var(--navy)', marginBottom: 12 }}>{c.title}</h5>
                <p style={{ color: 'var(--navy)', fontWeight: 600, fontSize: '0.95rem', marginBottom: 4 }}>{c.line1}</p>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: 24 }}>{c.line2}</p>
                <a
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="btn-primary-custom text-decoration-none mt-auto"
                >
                  <i className={`bi ${c.icon}`}></i> {c.cta}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

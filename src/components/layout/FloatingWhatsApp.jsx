import { WA_FLOAT } from '../../constants/whatsapp'

export default function FloatingWhatsApp() {
  return (
    <a
      href={WA_FLOAT}
      target="_blank"
      rel="noopener noreferrer"
      className="float-wa"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
    >
      <i className="bi bi-whatsapp"></i>
    </a>
  )
}

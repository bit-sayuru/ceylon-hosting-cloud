import { whatsappNumber } from '../data/plans'

export default function FloatingWhatsApp() {
  return (
    <a href={`https://wa.me/${whatsappNumber}`} className="floating-whatsapp" aria-label="WhatsApp">
      <i className="fab fa-whatsapp"></i>
    </a>
  )
}

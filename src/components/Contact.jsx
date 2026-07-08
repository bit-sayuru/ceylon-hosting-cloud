import { whatsappNumber } from '../data/plans'

export default function Contact() {
  return (
    <section id="contact" className="py-100 bg-black">
      <div className="container">
        <div className="contact-card text-center mx-auto" style={{ maxWidth: 900 }}>
          <h2 className="section-title mb-3">Contact <span className="text-primary">Support</span></h2>
          <p className="text-secondary mb-4">Need V2Ray VPN or website hosting? Contact us on WhatsApp.</p>
          <a href={`https://wa.me/${whatsappNumber}`} className="btn btn-primary btn-lg px-5 py-3 rounded-pill glow-btn fw-bold">
            <i className="fab fa-whatsapp me-2"></i> +94 77 725 3576
          </a>
        </div>
      </div>
    </section>
  )
}

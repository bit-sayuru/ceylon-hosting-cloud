import { whatsappNumber } from '../data/plans'
import logo from '../assets/logo.png'

export default function Hero() {
  return (
    <header id="home" className="hero-section d-flex align-items-center">
      <div className="container text-center">
        <div>
          <img src={logo} alt="Ceylon Hosting Logo" className="hero-logo mb-4" />
          <span className="badge rounded-pill premium-badge mb-3">🔥 V2Ray VPN & Website Hosting in Sri Lanka</span>
          <h1 className="display-2 fw-bold mb-3">Fast <span className="gradient-text">Digital</span> Solutions</h1>
          <p className="lead text-light-50 mb-5 mx-auto" style={{ maxWidth: 760 }}>
            Get affordable V2Ray VPN packages and professional website hosting with free SSL certificate included.
          </p>
          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <a href="#pricing" className="btn btn-primary btn-lg px-5 py-3 rounded-pill glow-btn">View Plans</a>
            <a href={`https://wa.me/${whatsappNumber}`} className="btn btn-outline-light btn-lg px-5 py-3 rounded-pill">
              <i className="fab fa-whatsapp"></i> Contact Support
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}

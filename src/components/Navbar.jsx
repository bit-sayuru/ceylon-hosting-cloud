import { whatsappNumber } from '../data/plans'
import logo from '../assets/logo.png'

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark fixed-top glass-nav">
      <div className="container">
        <a className="navbar-brand fw-bold fs-3 d-flex align-items-center gap-2" href="#home">
          <img
            src={logo}
            alt="Ceylon Hosting Logo"
            className="brand-logo"
          />
          <span><span className="text-primary">CEYLON</span>HOSTING</span>
        </a>

        <button className="navbar-toggler border-0 shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center mt-3 mt-lg-0">
            <li className="nav-item"><a className="nav-link active" href="#home"><i className="fa-solid fa-house me-1"></i> Home</a></li>
            <li className="nav-item"><a className="nav-link" href="#features"><i className="fa-solid fa-star me-1"></i> Features</a></li>
            <li className="nav-item"><a className="nav-link" href="#pricing"><i className="fa-solid fa-tags me-1"></i> Pricing</a></li>
            <li className="nav-item"><a className="nav-link" href="#setup"><i className="fa-solid fa-download me-1"></i> Setup</a></li>
            <li className="nav-item me-lg-3"><a className="nav-link" href="#faq"><i className="fa-solid fa-circle-question me-1"></i> FAQ</a></li>
            <li className="nav-item mt-3 mt-lg-0">
              <a href={`https://wa.me/${whatsappNumber}`} className="btn btn-primary rounded-pill px-4 py-2 glow-btn fw-bold">
                Order Now
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

import { whatsappNumber } from '../data/plans'

export default function Footer() {
  return (
    <footer className="footer py-5 border-top border-dark">
      <div className="container text-center">
        <h4 className="fw-bold mb-3"><span className="text-primary">CEYLON</span>HOSTING</h4>
        <div className="social-links mb-4">
          <a href={`https://wa.me/${whatsappNumber}`}><i className="fab fa-whatsapp"></i></a>
        </div>
        <p className="text-secondary mb-0">© 2026 CeylonHosting. All Rights Reserved.</p>
        <p className="small text-muted mt-1">Powered by <strong>Freekey Store</strong></p>
      </div>
    </footer>
  )
}

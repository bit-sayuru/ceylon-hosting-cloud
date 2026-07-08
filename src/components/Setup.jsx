export default function Setup() {
  return (
    <section id="setup" className="py-100">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="section-title">VPN <span className="text-primary">Setup Guide</span></h2>
          <div className="title-underline mx-auto"></div>
          <p className="text-secondary mt-3">Setting up your V2Ray VPN only takes a few minutes.</p>
        </div>

        <div className="row g-4">
          <div className="col-md-3">
            <div className="setup-card text-center h-100">
              <div className="icon-box"><i className="fa-solid fa-download"></i></div>
              <h4>1. Download App</h4>
              <p className="text-secondary">Install a supported V2Ray client for your device.</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="setup-card text-center h-100">
              <div className="icon-box"><i className="fa-solid fa-file-import"></i></div>
              <h4>2. Import Config</h4>
              <p className="text-secondary">Import the configuration file or subscription link we provide.</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="setup-card text-center h-100">
              <div className="icon-box"><i className="fa-solid fa-power-off"></i></div>
              <h4>3. Connect</h4>
              <p className="text-secondary">Select the server and tap Connect.</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="setup-card text-center h-100">
              <div className="icon-box"><i className="fa-brands fa-whatsapp"></i></div>
              <h4>4. Need Help?</h4>
              <p className="text-secondary">Contact our WhatsApp support if you need assistance.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

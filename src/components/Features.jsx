const features = [
  {
    icon: 'fa-shield-halved',
    title: 'V2Ray VPN Plans',
    text: '50GB, 100GB and Unlimited V2Ray plans with easy setup support.',
  },
  {
    icon: 'fa-globe',
    title: 'Website Hosting',
    text: '1 year hosting packages for personal and business websites.',
  },
  {
    icon: 'fa-lock',
    title: 'Free SSL Certificate',
    text: 'SSL certificate is included free with both V2Ray and hosting plans.',
  },
]

export default function Features() {
  return (
    <section id="features" className="py-100">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="section-title">Premium <span className="text-primary">Features</span></h2>
          <div className="title-underline mx-auto"></div>
        </div>

        <div className="row g-4">
          {features.map((item) => (
            <div className="col-md-4" key={item.title}>
              <div className="feature-card-new text-center">
                <div className="icon-box"><i className={`fa-solid ${item.icon}`}></i></div>
                <h4 className="fw-bold mb-3">{item.title}</h4>
                <p className="text-secondary">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

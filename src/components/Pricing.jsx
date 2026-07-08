import { hostingPlans, v2rayPlans, whatsappNumber } from '../data/plans'

export default function Pricing() {
  return (
    <section id="pricing" className="py-100 bg-black">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="section-title">Choose Your <span className="text-primary">Plan</span></h2>
          <div className="title-underline mx-auto"></div>
          <p className="text-secondary mt-4">V2Ray VPN plans and website hosting plans are listed separately below.</p>
        </div>

        <PlanSection title="V2Ray VPN Plans" plans={v2rayPlans} />
        <div className="my-5"></div>
        <PlanSection title="Website Hosting Plans" plans={hostingPlans} twoColumns />
      </div>
    </section>
  )
}

function PlanSection({ title, plans, twoColumns = false }) {
  return (
    <div>
      <h3 className="plan-section-label mb-4">{title}</h3>
      <div className="row g-4 justify-content-center">
        {plans.map((plan) => (
          <div className={twoColumns ? 'col-md-6 col-lg-5' : 'col-md-4'} key={plan.name}>
            <div className={`premium-card h-100 ${plan.popular ? 'featured-card' : ''}`}>
              {plan.popular && <span className="popular-tag">POPULAR</span>}
              <h4 className="fw-bold">{plan.name}</h4>
              <p className="text-secondary mb-0">{plan.description}</p>
              <div className="price">{plan.price}<span> / {plan.name.includes('Hosting') ? '1 Year' : 'Package'}</span></div>

              <ul className="package-features">
                {plan.features.map((feature) => (
                  <li key={feature}><i className="fa-solid fa-check"></i>{feature}</li>
                ))}
              </ul>

              <a
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hello CeylonHosting, I want to order ' + plan.name)}`}
                className="btn btn-primary w-100 rounded-pill py-3 glow-btn fw-bold"
              >
                Order This Plan
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

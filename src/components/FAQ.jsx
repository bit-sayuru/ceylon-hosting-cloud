const faqs = [
  {
    q: 'Do you provide free SSL certificate?',
    a: 'Yes. Free SSL certificate is included with both V2Ray and website hosting plans.',
  },
  {
    q: 'What V2Ray plans are available?',
    a: 'We provide GB 50 for LKR 150, GB 100 for LKR 250 and Unlimited for LKR 500.',
  },
  {
    q: 'What website hosting plans are available?',
    a: 'Hosting only 1 year is LKR 8,000. Hosting + Domain 1 year is LKR 12,000 with .LK or .COM domain.',
  },
  {
    q: 'How can I order?',
    a: 'Click Order Now or WhatsApp button and message us directly.',
  },
]

export default function FAQ() {
  return (
    <section id="faq" className="py-100 bg-black">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="section-title">Frequently Asked <span className="text-primary">Questions</span></h2>
          <div className="title-underline mx-auto"></div>
        </div>

        <div className="accordion accordion-custom mx-auto" style={{ maxWidth: 900 }} id="faqAccordion">
          {faqs.map((item, index) => (
            <div className="accordion-item mb-3" key={item.q}>
              <h2 className="accordion-header">
                <button className={`accordion-button ${index === 0 ? '' : 'collapsed'}`} type="button" data-bs-toggle="collapse" data-bs-target={`#faq${index}`}>
                  {item.q}
                </button>
              </h2>
              <div id={`faq${index}`} className={`accordion-collapse collapse ${index === 0 ? 'show' : ''}`} data-bs-parent="#faqAccordion">
                <div className="accordion-body text-secondary">{item.a}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const reviews = [
  ['Kasun Perera', 'Fast support and good value plans. Setup was very simple.'],
  ['Shenali Silva', 'Website hosting package was clear and SSL setup was included.'],
  ['Lahiru Dananjaya', 'Good prices for V2Ray packages. WhatsApp support was helpful.'],
]

export default function Reviews() {
  return (
    <section className="py-100">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="section-title">What Our <span className="text-primary">Clients</span> Say</h2>
          <div className="title-underline mx-auto"></div>
        </div>

        <div className="row g-4">
          {reviews.map(([name, text], index) => (
            <div className="col-md-4" key={name}>
              <div className="review-card">
                <div className="d-flex text-warning mb-3">
                  <i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i>
                </div>
                <p className="text-light-50">"{text}"</p>
                <h6 className="fw-bold mt-3">- {name}</h6>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function About() {
  return (
    <section id="about" className="px-5 py-20">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2">
        <div>
          <h2 className="mb-4 text-3xl font-bold md:text-5xl">Why Choose Us?</h2>
          <p className="text-slate-300">
            Ceylon Hosting Cloud provides affordable VPN and hosting services for customers in Sri Lanka. We focus on fast delivery, simple setup and friendly support.
          </p>
        </div>

        <div className="grid gap-4">
          <div className="rounded-2xl bg-slate-900 p-5">
            <h3 className="font-bold">Fast Delivery</h3>
            <p className="text-sm text-slate-400">Orders are handled quickly through WhatsApp.</p>
          </div>
          <div className="rounded-2xl bg-slate-900 p-5">
            <h3 className="font-bold">Affordable Prices</h3>
            <p className="text-sm text-slate-400">Plans for beginners, businesses and developers.</p>
          </div>
          <div className="rounded-2xl bg-slate-900 p-5">
            <h3 className="font-bold">Support Included</h3>
            <p className="text-sm text-slate-400">Setup help available for VPN files and hosting services.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

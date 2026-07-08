import { Globe, Shield, Headphones, Lock } from 'lucide-react'

const services = [
  { icon: <Shield />, title: 'V2Ray VPN Plans', text: '50GB, 100GB and Unlimited packages available at affordable prices.' },
  { icon: <Globe />, title: 'Website Hosting', text: '1 year hosting packages for business and personal websites.' },
  { icon: <Lock />, title: 'Free SSL Certificate', text: 'SSL certificate is included free with both V2Ray and website hosting plans.' },
  { icon: <Headphones />, title: 'Setup Support', text: 'Need help? Get support through WhatsApp after purchase.' },
]

export default function Services() {
  return (
    <section id="services" className="px-5 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-3xl font-bold md:text-5xl">Our Services</h2>
          <p className="text-slate-400">V2Ray VPN plans and website hosting packages in one place.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-4">
          {services.map((service) => (
            <div key={service.title} className="rounded-3xl border border-white/10 bg-slate-900 p-6 hover:border-blue-500/60">
              <div className="mb-4 inline-flex rounded-2xl bg-blue-600/20 p-3 text-blue-400">
                {service.icon}
              </div>
              <h3 className="mb-2 text-xl font-bold">{service.title}</h3>
              <p className="text-sm text-slate-400">{service.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

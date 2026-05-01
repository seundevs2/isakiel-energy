import Link from 'next/link'

// ─── EDIT THIS DATA ──────────────────────────────────────────────────────────
const DIFFERENTIATORS = [
  {
    icon: '🔄',
    title: 'Instant-Swap Warranty',
    problem: 'Other distributors make you wait weeks for warranty replacements, leaving your client unhappy and your reputation at risk.',
    solution: 'IsaKiel Energy operates an Instant-Swap policy. If a product is faulty within the warranty period, we swap it immediately — no long processes, no drama.',
    highlight: true,
  },
  {
    icon: '🚚',
    title: 'Same-Day Lagos Delivery',
    problem: 'Equipment arriving late means delayed installations, unhappy clients, and unpaid invoices.',
    solution: 'Orders placed before 12pm are delivered same day across Lagos. Next-day delivery is guaranteed for all other areas we serve.',
    highlight: false,
  },
  {
    icon: '📦',
    title: 'Always In Stock',
    problem: 'Running to three distributors because no one has everything you need wastes time and money.',
    solution: 'We maintain strategic stock levels of all our product lines. Solar modules, inverters, batteries, and accessories — all available from one order.',
    highlight: false,
  },
  {
    icon: '💰',
    title: 'Installer Pricing',
    problem: 'Retail pricing kills your margin and makes you uncompetitive.',
    solution: 'We offer trade pricing for registered installers, with volume discounts for bulk orders. The more you buy, the better your margin.',
    highlight: false,
  },
  {
    icon: '🛡️',
    title: '100% Genuine Products',
    problem: 'Counterfeit and grey-market solar equipment is a serious problem in Nigeria. It fails early, voids warranties, and damages your reputation.',
    solution: 'Every product we stock is sourced directly from authorised manufacturers or their official Nigerian distributors. All products come with manufacturer serial numbers and warranty documentation.',
    highlight: false,
  },
  {
    icon: '📞',
    title: 'Technical Support',
    problem: 'Getting stuck on a technical issue mid-installation with no one to call.',
    solution: 'Our team includes experienced solar engineers. Call us before, during, or after an installation and we\'ll help you resolve any technical challenge.',
    highlight: false,
  },
]

const COMPARISON = [
  { feature: 'Warranty Swap Speed', isakiel: '✅ Immediate', others: '❌ 2–6 weeks' },
  { feature: 'Lagos Delivery', isakiel: '✅ Same day', others: '❌ 1–3 days' },
  { feature: 'Product Authenticity', isakiel: '✅ Guaranteed genuine', others: '⚠️ Not always verified' },
  { feature: 'Technical Support', isakiel: '✅ Expert team available', others: '❌ Limited or none' },
  { feature: 'Installer Pricing', isakiel: '✅ Trade rates + volume discounts', others: '⚠️ Often retail pricing' },
  { feature: 'Single Source', isakiel: '✅ Full system in one order', others: '❌ Multiple suppliers needed' },
]
// ─────────────────────────────────────────────────────────────────────────────

export default function WhyUsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 md:px-12"
        style={{ background: 'linear-gradient(135deg, #0A3D0A 0%, #1B5E20 100%)' }}>
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gold font-semibold tracking-widest uppercase text-sm mb-4">Why Choose Us</p>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}>
            Why IsaKiel Energy?
          </h1>
          <p className="text-green-100 text-lg max-w-2xl mx-auto">
            We built the solar equipment company we wish had existed when we started. Here's what makes us different.
          </p>
        </div>
      </section>

      {/* Differentiators */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {DIFFERENTIATORS.map(d => (
              <div key={d.title}
                className={`p-8 border-2 transition-all duration-300 ${
                  d.highlight
                    ? 'border-gold bg-gold/5 shadow-xl'
                    : 'border-gray-100 hover:border-primary-200 hover:shadow-lg'
                }`}>
                {d.highlight && (
                  <span className="inline-block bg-gold text-primary-900 text-xs font-bold px-3 py-1 mb-4 tracking-wide">
                    ★ SIGNATURE BENEFIT
                  </span>
                )}
                <div className="text-4xl mb-5">{d.icon}</div>
                <h3 className="text-xl font-bold text-primary-900 mb-4"
                  style={{ fontFamily: 'Playfair Display, serif' }}>{d.title}</h3>
                <div className="mb-3 p-3 bg-red-50 border-l-3 border-red-300">
                  <p className="text-red-700 text-sm leading-relaxed">
                    <span className="font-semibold">The problem: </span>{d.problem}
                  </p>
                </div>
                <div className="p-3 bg-green-50 border-l-4 border-primary-600">
                  <p className="text-primary-800 text-sm leading-relaxed">
                    <span className="font-semibold">Our solution: </span>{d.solution}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="section-padding bg-gray-50">
        <div className="container-max">
          <div className="text-center mb-12">
            <p className="text-gold font-semibold tracking-widest uppercase text-sm mb-3">How We Compare</p>
            <h2 className="text-4xl font-bold text-primary-900"
              style={{ fontFamily: 'Playfair Display, serif' }}>
              IsaKiel vs. The Rest
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse bg-white shadow-lg">
              <thead>
                <tr>
                  <th className="text-left p-5 bg-gray-100 text-gray-600 font-semibold text-sm uppercase tracking-wide">Feature</th>
                  <th className="text-center p-5 bg-primary-800 text-white font-bold text-sm uppercase tracking-wide">IsaKiel Energy</th>
                  <th className="text-center p-5 bg-gray-200 text-gray-600 font-semibold text-sm uppercase tracking-wide">Typical Distributor</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((row, i) => (
                  <tr key={row.feature} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="p-5 font-medium text-gray-700 border-b border-gray-100">{row.feature}</td>
                    <td className="p-5 text-center text-sm font-medium text-primary-700 border-b border-gray-100">{row.isakiel}</td>
                    <td className="p-5 text-center text-sm text-gray-500 border-b border-gray-100">{row.others}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gold">
        <div className="container-max text-center">
          <h2 className="text-4xl font-bold text-primary-900 mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}>
            Experience the IsaKiel Difference
          </h2>
          <p className="text-primary-800 mb-8 text-lg max-w-xl mx-auto">
            Place your first order today and see why Nigeria's best installers trust IsaKiel Energy.
          </p>
          <Link href="/contact" className="btn-primary">Contact Us Today →</Link>
        </div>
      </section>
    </>
  )
}

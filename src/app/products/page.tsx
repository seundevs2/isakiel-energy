import Link from 'next/link'

// ─── EDIT THIS DATA ──────────────────────────────────────────────────────────
const CATEGORIES = [
  {
    id: 'solar-modules',
    icon: '☀️',
    title: 'Solar Modules',
    description: 'Tier-1 monocrystalline and bifacial panels for residential and commercial installations.',
    brands: ['Trina Solar', 'Jinko Solar'],
    products: [
      {
        name: 'Trina Vertex S+ 435W', // EDIT
        specs: '435W | Monocrystalline | 21.8% Efficiency',
        price: 'Contact for pricing', // EDIT or set actual price
        tag: 'Best Seller',
      },
      {
        name: 'Jinko Tiger Neo 580W', // EDIT
        specs: '580W | N-Type Bifacial | 22.3% Efficiency',
        price: 'Contact for pricing',
        tag: 'High Performance',
      },
      {
        name: 'Trina Vertex 670W', // EDIT
        specs: '670W | Bifacial | Commercial Grade',
        price: 'Contact for pricing',
        tag: '',
      },
    ]
  },
  {
    id: 'inverters',
    icon: '⚡',
    title: 'Hybrid Inverters',
    description: 'Grid-tied and off-grid hybrid inverters for seamless solar + battery + grid management.',
    brands: ['Deye', 'Growatt'],
    products: [
      {
        name: 'Deye SUN-5K-SG05LP1', // EDIT
        specs: '5kW | Single Phase | Low Voltage Battery',
        price: 'Contact for pricing',
        tag: 'Popular',
      },
      {
        name: 'Growatt SPF 5000 ES', // EDIT
        specs: '5kW | Off-Grid | MPPT 80A',
        price: 'Contact for pricing',
        tag: '',
      },
      {
        name: 'Deye SUN-12K-SG04LP3', // EDIT
        specs: '12kW | Three Phase | Hybrid',
        price: 'Contact for pricing',
        tag: 'Commercial',
      },
    ]
  },
  {
    id: 'batteries',
    icon: '🔋',
    title: 'LiFePO4 Batteries',
    description: 'Safe, high-cycle lithium iron phosphate batteries built for Nigeria\'s climate.',
    brands: ['Pylontech', 'Victron Energy'],
    products: [
      {
        name: 'Pylontech US5000', // EDIT
        specs: '4.8kWh | 48V | 6000+ Cycles',
        price: 'Contact for pricing',
        tag: 'Best Seller',
      },
      {
        name: 'Pylontech Force H2', // EDIT
        specs: '10.65kWh | High Voltage | Stackable',
        price: 'Contact for pricing',
        tag: '',
      },
      {
        name: 'Victron LiFePO4 200Ah', // EDIT
        specs: '200Ah | 25.6V | Smart Battery',
        price: 'Contact for pricing',
        tag: 'Premium',
      },
    ]
  },
  {
    id: 'accessories',
    icon: '🔧',
    title: 'BOS & Accessories',
    description: 'Complete balance-of-system components for a professional installation finish.',
    brands: ['Various Brands'],
    products: [
      {
        name: 'Solar DC Cable (6mm²)', // EDIT
        specs: 'Red & Black | Per Metre | UV Resistant',
        price: 'Contact for pricing',
        tag: '',
      },
      {
        name: 'MC4 Connectors (Pair)', // EDIT
        specs: 'IP67 Rated | 1500V | Weatherproof',
        price: 'Contact for pricing',
        tag: '',
      },
      {
        name: 'Aluminium Mounting Structure', // EDIT
        specs: 'Per Panel | Flat Roof / Pitched Roof',
        price: 'Contact for pricing',
        tag: '',
      },
    ]
  },
]
// ─────────────────────────────────────────────────────────────────────────────

export default function ProductsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 md:px-12"
        style={{ background: 'linear-gradient(135deg, #0A3D0A 0%, #1B5E20 100%)' }}>
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gold font-semibold tracking-widest uppercase text-sm mb-4">Our Catalogue</p>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}>
            Products
          </h1>
          <p className="text-green-100 text-lg max-w-2xl mx-auto">
            Genuine Tier-1 equipment from the world's leading solar manufacturers — in stock and ready to deliver across Lagos.
          </p>
        </div>
      </section>

      {/* Product Categories */}
      {CATEGORIES.map((cat, i) => (
        <section key={cat.id} id={cat.id}
          className={`section-padding ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
          <div className="container-max">

            {/* Category header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-4xl">{cat.icon}</span>
                  <h2 className="text-4xl font-bold text-primary-900"
                    style={{ fontFamily: 'Playfair Display, serif' }}>{cat.title}</h2>
                </div>
                <p className="text-gray-500 max-w-xl">{cat.description}</p>
                <div className="flex gap-2 mt-3">
                  {cat.brands.map(b => (
                    <span key={b} className="text-xs bg-primary-50 text-primary-800 border border-primary-200 px-3 py-1 font-medium">
                      {b}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Products grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {cat.products.map(product => (
                <div key={product.name}
                  className="bg-white border border-gray-100 hover:border-primary-200 hover:shadow-xl transition-all duration-300 p-8 relative group">
                  {product.tag && (
                    <span className="absolute top-4 right-4 bg-gold text-primary-900 text-xs font-bold px-3 py-1">
                      {product.tag}
                    </span>
                  )}
                  <div className="text-3xl mb-4">{cat.icon}</div>
                  <h3 className="font-bold text-primary-900 text-xl mb-2"
                    style={{ fontFamily: 'Playfair Display, serif' }}>{product.name}</h3>
                  <p className="text-gray-400 text-sm mb-4">{product.specs}</p>
                  <div className="border-t border-gray-100 pt-4 flex items-center justify-between">
                    <span className="text-primary-700 font-semibold text-sm">{product.price}</span>
                    <Link href="/contact"
                      className="text-xs bg-primary-800 text-white px-4 py-2 hover:bg-gold hover:text-primary-900 transition-colors font-semibold">
                      Enquire →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="section-padding bg-primary-900">
        <div className="container-max text-center">
          <h2 className="text-4xl font-bold text-white mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}>
            Need a Custom Quote?
          </h2>
          <p className="text-green-200 mb-8 text-lg max-w-xl mx-auto">
            We cater to bulk orders, custom configurations, and project-specific requirements. Contact us and we'll put together a competitive quote.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-gold">Get a Quote →</Link>
            {/* EDIT: Replace with actual WhatsApp number */}
            <a href="https://wa.me/2348000000000" target="_blank" rel="noopener noreferrer"
              className="border-2 border-white/40 text-white px-8 py-4 font-semibold hover:bg-white/10 transition-all inline-flex items-center justify-center gap-2">
              💬 WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </>
  )
}

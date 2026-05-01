import Link from 'next/link'

// ─── EDIT THIS DATA ──────────────────────────────────────────────────────────
const STATS = [
  { value: '500+', label: 'Installations Supplied' },
  { value: '6+', label: 'Premium Brands' },
  { value: '5yr', label: 'Warranty Support' },
  { value: '24hr', label: 'Fast Delivery' },
]

const BRANDS = ['Trina', 'Jinko', 'Deye', 'Growatt', 'Pylontech', 'Victron']

const PRODUCT_HIGHLIGHTS = [
  {
    icon: '☀️',
    title: 'Solar Modules',
    description: 'Tier-1 monocrystalline panels from Trina and Jinko. 400W–700W options available for residential and commercial projects.',
    href: '/products',
  },
  {
    icon: '⚡',
    title: 'Hybrid Inverters',
    description: 'Grid-tied and off-grid hybrid inverters from Deye and Growatt. Single and three-phase configurations in stock.',
    href: '/products',
  },
  {
    icon: '🔋',
    title: 'LiFePO4 Batteries',
    description: 'Long-cycle lithium iron phosphate batteries from Pylontech and Victron. Safe, reliable, and built for Nigeria\'s climate.',
    href: '/products',
  },
  {
    icon: '🔧',
    title: 'BOS & Accessories',
    description: 'Complete balance-of-system components — cables, MC4 connectors, mounting structures, charge controllers and more.',
    href: '/products',
  },
]

const BENEFITS = [
  { icon: '🔄', title: 'Instant-Swap Warranty', desc: 'Faulty unit? We swap it — no waiting, no drama.' },
  { icon: '🚚', title: 'Fast Lagos Delivery', desc: 'Same-day or next-day delivery across Lagos.' },
  { icon: '📦', title: 'Bulk Pricing', desc: 'Competitive rates for installers buying at volume.' },
  { icon: '🤝', title: 'Installer Support', desc: 'Technical guidance before and after every sale.' },
]
// ─────────────────────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <>
      {/* ── HERO ──────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0A3D0A 0%, #1B5E20 50%, #2E7D32 100%)' }}>

        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 25% 25%, #F9A825 0%, transparent 50%), radial-gradient(circle at 75% 75%, #4CAF50 0%, transparent 50%)' }} />

        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-32 text-center">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 px-5 py-2 rounded-full mb-8">
            <span className="w-2 h-2 bg-gold rounded-full animate-pulse" />
            <span className="text-green-100 text-sm font-medium tracking-wide">
              Nigeria's Premium Solar Equipment Distributor
            </span>
          </div>

          {/* Headline - EDIT */}
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
            style={{ fontFamily: 'Playfair Display, serif' }}>
            Power Nigeria
            <br />
            <span className="text-gold">Without Compromise</span>
          </h1>

          {/* Subheadline - EDIT */}
          <p className="text-green-100 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Premium solar panels, hybrid inverters, and LiFePO4 batteries — sourced from the world's best manufacturers and delivered to your site in Lagos.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products"
              className="bg-gold text-primary-900 px-8 py-4 font-semibold tracking-wide hover:bg-yellow-400 transition-all duration-200 hover:shadow-xl hover:-translate-y-0.5 inline-flex items-center justify-center gap-2">
              View Products →
            </Link>
            <Link href="/contact"
              className="border-2 border-white/40 text-white px-8 py-4 font-semibold tracking-wide hover:bg-white/10 transition-all duration-200 inline-flex items-center justify-center gap-2">
              Get a Quote
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 max-w-3xl mx-auto">
            {STATS.map(stat => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-gold mb-1"
                  style={{ fontFamily: 'Playfair Display, serif' }}>{stat.value}</div>
                <div className="text-green-200 text-xs tracking-wide uppercase">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center pt-2">
            <div className="w-1 h-2 bg-white/60 rounded-full" />
          </div>
        </div>
      </section>

      {/* ── BRANDS STRIP ──────────────────────────────────────────── */}
      <section className="bg-gray-50 border-y border-gray-200 py-8 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <p className="text-center text-xs text-gray-400 tracking-widest uppercase mb-6">Authorised Distributor For</p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
            {BRANDS.map(brand => (
              <div key={brand} className="text-primary-800 font-bold text-lg tracking-wide opacity-60 hover:opacity-100 transition-opacity"
                style={{ fontFamily: 'Playfair Display, serif' }}>
                {brand}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRODUCTS HIGHLIGHT ────────────────────────────────────── */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-16">
            <p className="text-gold font-semibold tracking-widest uppercase text-sm mb-3">What We Stock</p>
            <h2 className="text-4xl md:text-5xl font-bold text-primary-900 mb-4"
              style={{ fontFamily: 'Playfair Display, serif' }}>
              Complete Solar Solutions
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Everything a professional installer needs — from panels to batteries to accessories — all under one roof.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRODUCT_HIGHLIGHTS.map((product) => (
              <Link href={product.href} key={product.title}
                className="group p-8 border border-gray-100 hover:border-primary-200 hover:shadow-xl transition-all duration-300 bg-white hover:-translate-y-1">
                <div className="text-4xl mb-5">{product.icon}</div>
                <h3 className="text-xl font-bold text-primary-900 mb-3"
                  style={{ fontFamily: 'Playfair Display, serif' }}>{product.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-5">{product.description}</p>
                <span className="text-primary-700 text-sm font-semibold group-hover:text-gold transition-colors">
                  View Range →
                </span>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/products" className="btn-primary">
              Browse Full Catalogue →
            </Link>
          </div>
        </div>
      </section>

      {/* ── WHY ISAKIEL ───────────────────────────────────────────── */}
      <section className="section-padding"
        style={{ background: 'linear-gradient(135deg, #0A3D0A 0%, #1B5E20 100%)' }}>
        <div className="container-max">
          <div className="text-center mb-16">
            <p className="text-gold font-semibold tracking-widest uppercase text-sm mb-3">Why Choose Us</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4"
              style={{ fontFamily: 'Playfair Display, serif' }}>
              Built for Nigerian Installers
            </h2>
            <p className="text-green-200 max-w-xl mx-auto">
              We understand the challenges of the Nigerian solar market because we operate in it every day.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {BENEFITS.map((b) => (
              <div key={b.title} className="bg-white/10 backdrop-blur-sm border border-white/10 p-8 hover:bg-white/15 transition-all duration-300">
                <div className="text-4xl mb-5">{b.icon}</div>
                <h3 className="text-white font-bold text-lg mb-3"
                  style={{ fontFamily: 'Playfair Display, serif' }}>{b.title}</h3>
                <p className="text-green-200 text-sm leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/why-us" className="btn-gold">
              Learn More About Us →
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ────────────────────────────────────────────── */}
      <section className="section-padding bg-gold">
        <div className="container-max text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-primary-900 mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}>
            Ready to Power Your Next Project?
          </h2>
          <p className="text-primary-800 max-w-xl mx-auto mb-8 text-lg">
            {/* EDIT: Customize this message */}
            Contact us today for competitive pricing, technical support, and fast Lagos delivery.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact"
              className="bg-primary-800 text-white px-8 py-4 font-semibold tracking-wide hover:bg-primary-700 transition-all duration-200 hover:shadow-xl inline-flex items-center justify-center gap-2">
              Contact Us Today →
            </Link>
            {/* EDIT: Replace with actual WhatsApp number */}
            <a href="https://wa.me/2348000000000" target="_blank" rel="noopener noreferrer"
              className="border-2 border-primary-800 text-primary-900 px-8 py-4 font-semibold tracking-wide hover:bg-primary-800 hover:text-white transition-all duration-200 inline-flex items-center justify-center gap-2">
              💬 WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </>
  )
}

import Link from 'next/link'

// ─── EDIT THIS DATA ──────────────────────────────────────────────────────────
const COMPANY = {
  name: 'IsaKiel Energy',
  founded: '2022', // EDIT: actual founding year
  tagline: 'Powering Nigeria, Without Compromise',
  story: `IsaKiel Energy was founded with a single mission: to make premium solar equipment reliably available to professional installers across Nigeria. We saw too many good installers losing jobs to substandard equipment — delayed deliveries, failed warranties, and no after-sales support.

We built IsaKiel Energy to be the distributor we wished existed. One that stocks genuine Tier-1 equipment, stands behind every product with a real warranty, and treats installers as the professionals they are.`,

  mission: 'To be the most trusted solar equipment distributor in Nigeria — reliable, fast, and always on the side of the installer.',
  vision: 'A Nigeria where every home and business has access to clean, reliable solar power, installed by skilled professionals using quality equipment.',
}

const FOUNDER = {
  name: '[Founder Name]', // EDIT
  title: 'Founder & Managing Director',
  bio: `[Replace this with the founder's actual biography. Include their background in the energy sector, what drove them to start IsaKiel Energy, and their vision for the company. 3-5 sentences works best.]`,
  // photo: '/images/founder.jpg' // EDIT: add photo path when available
}

const VALUES = [
  { icon: '🎯', title: 'Cash Discipline', desc: 'We run a lean, financially sound operation so we can always deliver on our promises.' },
  { icon: '🤝', title: 'Installer Loyalty', desc: 'Our installers are our partners. Their success is our success.' },
  { icon: '⚙️', title: 'Operational Excellence', desc: 'Every process — from ordering to delivery — is designed to save you time.' },
  { icon: '🛡️', title: 'Product Integrity', desc: 'We only stock equipment we would use ourselves. No counterfeits, no shortcuts.' },
  { icon: '🌍', title: 'Nigerian-First', desc: 'Built for Nigerian conditions, Nigerian grid challenges, and Nigerian timelines.' },
  { icon: '💡', title: 'Continuous Learning', desc: 'Solar technology evolves fast. We stay ahead so our installers stay ahead.' },
]
// ─────────────────────────────────────────────────────────────────────────────

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 md:px-12"
        style={{ background: 'linear-gradient(135deg, #0A3D0A 0%, #1B5E20 100%)' }}>
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gold font-semibold tracking-widest uppercase text-sm mb-4">Our Story</p>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}>
            About IsaKiel Energy
          </h1>
          <p className="text-green-100 text-lg max-w-2xl mx-auto">{COMPANY.tagline}</p>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-gold font-semibold tracking-widest uppercase text-sm mb-4">Who We Are</p>
              <h2 className="text-4xl font-bold text-primary-900 mb-6"
                style={{ fontFamily: 'Playfair Display, serif' }}>
                The Distributor Nigerian Installers Deserve
              </h2>
              {COMPANY.story.split('\n\n').map((para, i) => (
                <p key={i} className="text-gray-600 leading-relaxed mb-4">{para}</p>
              ))}
            </div>

            {/* Stats box */}
            <div className="grid grid-cols-2 gap-6">
              {[
                { value: COMPANY.founded, label: 'Founded' },
                { value: '500+', label: 'Projects Supplied' }, // EDIT
                { value: '6', label: 'Premium Brands' },
                { value: 'Lagos', label: 'Based In' }, // EDIT
              ].map(stat => (
                <div key={stat.label}
                  className="bg-primary-50 border border-primary-100 p-8 text-center">
                  <div className="text-3xl font-bold text-primary-800 mb-2"
                    style={{ fontFamily: 'Playfair Display, serif' }}>{stat.value}</div>
                  <div className="text-gray-500 text-sm tracking-wide uppercase">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-gray-50">
        <div className="container-max">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-10 border-l-4 border-primary-800">
              <h3 className="text-xl font-bold text-primary-900 mb-4 tracking-widest uppercase text-sm">Our Mission</h3>
              <p className="text-gray-700 leading-relaxed text-lg italic"
                style={{ fontFamily: 'Playfair Display, serif' }}>
                "{COMPANY.mission}"
              </p>
            </div>
            <div className="bg-primary-800 p-10 border-l-4 border-gold">
              <h3 className="text-xl font-bold text-gold mb-4 tracking-widest uppercase text-sm">Our Vision</h3>
              <p className="text-green-100 leading-relaxed text-lg italic"
                style={{ fontFamily: 'Playfair Display, serif' }}>
                "{COMPANY.vision}"
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-16">
            <p className="text-gold font-semibold tracking-widest uppercase text-sm mb-3">Leadership</p>
            <h2 className="text-4xl font-bold text-primary-900"
              style={{ fontFamily: 'Playfair Display, serif' }}>Meet the Founder</h2>
          </div>

          <div className="max-w-3xl mx-auto flex flex-col md:flex-row gap-10 items-center">
            {/* Photo placeholder — EDIT: replace with actual photo */}
            <div className="w-48 h-48 bg-primary-100 flex-shrink-0 flex items-center justify-center border-4 border-primary-200">
              <span className="text-6xl text-primary-300">👤</span>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-primary-900 mb-1"
                style={{ fontFamily: 'Playfair Display, serif' }}>{FOUNDER.name}</h3>
              <p className="text-gold font-semibold text-sm tracking-wide mb-4">{FOUNDER.title}</p>
              <p className="text-gray-600 leading-relaxed">{FOUNDER.bio}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding"
        style={{ background: 'linear-gradient(135deg, #0A3D0A 0%, #1B5E20 100%)' }}>
        <div className="container-max">
          <div className="text-center mb-16">
            <p className="text-gold font-semibold tracking-widest uppercase text-sm mb-3">What Drives Us</p>
            <h2 className="text-4xl font-bold text-white"
              style={{ fontFamily: 'Playfair Display, serif' }}>Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {VALUES.map(v => (
              <div key={v.title} className="bg-white/10 border border-white/10 p-8 hover:bg-white/15 transition-all">
                <div className="text-3xl mb-4">{v.icon}</div>
                <h3 className="text-white font-bold text-lg mb-2"
                  style={{ fontFamily: 'Playfair Display, serif' }}>{v.title}</h3>
                <p className="text-green-200 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gold">
        <div className="container-max text-center">
          <h2 className="text-4xl font-bold text-primary-900 mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}>
            Ready to Work With Us?
          </h2>
          <p className="text-primary-800 mb-8 text-lg max-w-xl mx-auto">
            Join hundreds of installers who trust IsaKiel Energy for their solar equipment needs.
          </p>
          <Link href="/contact" className="btn-primary">Get in Touch →</Link>
        </div>
      </section>
    </>
  )
}

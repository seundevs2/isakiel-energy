import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-primary-900 text-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

        {/* Brand */}
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-gold flex items-center justify-center">
              <span className="text-primary-900 font-bold text-lg" style={{ fontFamily: 'Playfair Display, serif' }}>IK</span>
            </div>
            <div>
              <div className="font-bold text-xl" style={{ fontFamily: 'Playfair Display, serif' }}>IsaKiel Energy</div>
              <div className="text-green-300 text-xs tracking-widest uppercase">Solar Equipment</div>
            </div>
          </div>
          <p className="text-green-200 leading-relaxed max-w-sm mb-6">
            {/* EDIT: Replace with your actual tagline/description */}
            Nigeria's trusted partner for premium solar equipment. Supplying professional installers with reliable, high-performance solar solutions.
          </p>
          {/* Social Links - EDIT: Add your actual social URLs */}
          <div className="flex gap-4">
            <a href="https://wa.me/2348000000000" target="_blank" rel="noopener noreferrer"
              className="w-10 h-10 bg-green-800 hover:bg-gold hover:text-primary-900 flex items-center justify-center transition-colors text-sm font-bold">
              WA
            </a>
            <a href="https://instagram.com/isakielenergy" target="_blank" rel="noopener noreferrer"
              className="w-10 h-10 bg-green-800 hover:bg-gold hover:text-primary-900 flex items-center justify-center transition-colors text-sm font-bold">
              IG
            </a>
            <a href="https://linkedin.com/company/isakielenergy" target="_blank" rel="noopener noreferrer"
              className="w-10 h-10 bg-green-800 hover:bg-gold hover:text-primary-900 flex items-center justify-center transition-colors text-sm font-bold">
              LI
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold text-gold tracking-widest uppercase text-sm mb-6">Quick Links</h4>
          <ul className="space-y-3">
            {[
              { href: '/', label: 'Home' },
              { href: '/about', label: 'About Us' },
              { href: '/products', label: 'Products' },
              { href: '/why-us', label: 'Why IsaKiel' },
              { href: '/contact', label: 'Contact Us' },
            ].map(link => (
              <li key={link.href}>
                <Link href={link.href} className="text-green-200 hover:text-gold transition-colors text-sm">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-semibold text-gold tracking-widest uppercase text-sm mb-6">Contact</h4>
          <ul className="space-y-4 text-sm text-green-200">
            <li className="flex gap-3">
              <span className="text-gold mt-0.5">📞</span>
              {/* EDIT: Replace with actual phone number */}
              <a href="tel:+2348000000000" className="hover:text-gold transition-colors">+234 800 000 0000</a>
            </li>
            <li className="flex gap-3">
              <span className="text-gold mt-0.5">✉️</span>
              {/* EDIT: Replace with actual email */}
              <a href="mailto:info@isakielenergy.com" className="hover:text-gold transition-colors">info@isakielenergy.com</a>
            </li>
            <li className="flex gap-3">
              <span className="text-gold mt-0.5">📍</span>
              {/* EDIT: Replace with actual address */}
              <span>Lagos, Nigeria</span>
            </li>
            <li className="flex gap-3">
              <span className="text-gold mt-0.5">🕐</span>
              <span>Mon – Fri: 8am – 6pm WAT</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-green-800">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-green-400">
          <span>© {new Date().getFullYear()} IsaKiel Energy. All rights reserved.</span>
          {/* EDIT: Add CAC number if desired */}
          <span>RC: [CAC NUMBER] · Lagos, Nigeria</span>
        </div>
      </div>
    </footer>
  )
}

'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/products', label: 'Products' },
  { href: '/why-us', label: 'Why IsaKiel' },
  { href: '/contact', label: 'Contact' },
  { href: '/tools.html', label: '🔧 Tools' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-primary-800 flex items-center justify-center rounded-sm">
            <span className="text-white font-bold text-lg" style={{ fontFamily: 'Playfair Display, serif' }}>IK</span>
          </div>
          <div>
            <div className={`font-bold text-lg leading-tight transition-colors ${scrolled ? 'text-primary-800' : 'text-white'}`}
              style={{ fontFamily: 'Playfair Display, serif' }}>
              IsaKiel Energy
            </div>
            <div className={`text-xs tracking-widest uppercase transition-colors ${scrolled ? 'text-gray-500' : 'text-green-200'}`}>
              Solar Equipment
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <Link key={link.href} href={link.href}
              className={`text-sm font-medium tracking-wide transition-colors hover:text-gold ${
                scrolled ? 'text-gray-700' : 'text-white'
              }`}>
              {link.label}
            </Link>
          ))}
          <Link href="/contact"
            className="bg-gold text-primary-900 px-5 py-2.5 text-sm font-semibold tracking-wide hover:bg-gold-dark transition-all duration-200">
            Get a Quote
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}>
          <span className={`block w-6 h-0.5 transition-all ${scrolled ? 'bg-primary-800' : 'bg-white'}`} />
          <span className={`block w-6 h-0.5 transition-all ${scrolled ? 'bg-primary-800' : 'bg-white'}`} />
          <span className={`block w-6 h-0.5 transition-all ${scrolled ? 'bg-primary-800' : 'bg-white'}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
          {navLinks.map(link => (
            <Link key={link.href} href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block px-6 py-4 text-gray-700 font-medium border-b border-gray-50 hover:bg-green-50 hover:text-primary-800 transition-colors">
              {link.label}
            </Link>
          ))}
          <div className="p-4">
            <Link href="/contact" onClick={() => setMenuOpen(false)}
              className="block text-center bg-gold text-primary-900 py-3 font-semibold">
              Get a Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}

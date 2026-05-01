'use client'
import { useState } from 'react'

// ─── EDIT THIS DATA ──────────────────────────────────────────────────────────
const CONTACT_INFO = {
  phone: '+234 800 000 0000',       // EDIT: actual phone number
  email: 'info@isakielenergy.com',   // EDIT: actual email
  whatsapp: '2348000000000',         // EDIT: actual WhatsApp number (no + or spaces)
  address: 'Lagos, Nigeria',         // EDIT: actual address
  hours: 'Monday – Friday: 8:00am – 6:00pm WAT',
}

// EDIT: Replace with your actual Formspree form ID
// Steps: 1. Go to formspree.io  2. Create account  3. Create form  4. Copy your form ID
// Form ID looks like: xpwzgkdo
const FORMSPREE_ID = 'YOUR_FORMSPREE_ID'
// ─────────────────────────────────────────────────────────────────────────────

type FormState = 'idle' | 'sending' | 'success' | 'error'

export default function ContactPage() {
  const [formState, setFormState] = useState<FormState>('idle')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormState('sending')

    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (res.ok) {
        setFormState('success')
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
      } else {
        setFormState('error')
      }
    } catch {
      setFormState('error')
    }
  }

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 md:px-12"
        style={{ background: 'linear-gradient(135deg, #0A3D0A 0%, #1B5E20 100%)' }}>
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gold font-semibold tracking-widest uppercase text-sm mb-4">Get In Touch</p>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}>
            Contact Us
          </h1>
          <p className="text-green-100 text-lg max-w-2xl mx-auto">
            Ready to order? Have a technical question? Our team is here to help.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-bold text-primary-900 mb-8"
                style={{ fontFamily: 'Playfair Display, serif' }}>
                Reach Us Directly
              </h2>

              <div className="space-y-6 mb-10">
                {[
                  { icon: '📞', label: 'Phone', value: CONTACT_INFO.phone, href: `tel:${CONTACT_INFO.phone}` },
                  { icon: '✉️', label: 'Email', value: CONTACT_INFO.email, href: `mailto:${CONTACT_INFO.email}` },
                  { icon: '📍', label: 'Address', value: CONTACT_INFO.address, href: null },
                  { icon: '🕐', label: 'Business Hours', value: CONTACT_INFO.hours, href: null },
                ].map(item => (
                  <div key={item.label} className="flex gap-5 items-start group">
                    <div className="w-12 h-12 bg-primary-50 border border-primary-100 flex items-center justify-center text-xl flex-shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 tracking-widest uppercase font-medium mb-1">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} className="text-primary-800 font-semibold hover:text-gold transition-colors">
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-primary-800 font-semibold">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* WhatsApp CTA */}
              <a href={`https://wa.me/${CONTACT_INFO.whatsapp}`} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-4 p-6 bg-green-50 border-2 border-green-200 hover:bg-green-100 transition-all group">
                <div className="w-14 h-14 bg-green-500 flex items-center justify-center text-2xl flex-shrink-0">
                  💬
                </div>
                <div>
                  <p className="font-bold text-primary-900">Chat on WhatsApp</p>
                  <p className="text-gray-500 text-sm">Get a response within minutes during business hours</p>
                </div>
                <span className="ml-auto text-green-600 font-bold group-hover:translate-x-1 transition-transform">→</span>
              </a>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-primary-900 mb-8"
                style={{ fontFamily: 'Playfair Display, serif' }}>
                Send Us a Message
              </h2>

              {formState === 'success' ? (
                <div className="bg-green-50 border-2 border-green-200 p-10 text-center">
                  <div className="text-5xl mb-4">✅</div>
                  <h3 className="text-xl font-bold text-primary-900 mb-2"
                    style={{ fontFamily: 'Playfair Display, serif' }}>Message Received!</h3>
                  <p className="text-gray-600">Thank you for reaching out. We'll get back to you within 24 hours.</p>
                  <button onClick={() => setFormState('idle')}
                    className="mt-6 text-primary-700 font-semibold text-sm hover:text-gold transition-colors">
                    Send another message →
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2">
                        Full Name *
                      </label>
                      <input type="text" name="name" required value={formData.name} onChange={handleChange}
                        placeholder="Your full name"
                        className="w-full border-2 border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-primary-600 transition-colors" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2">
                        Phone Number *
                      </label>
                      <input type="tel" name="phone" required value={formData.phone} onChange={handleChange}
                        placeholder="+234 800 000 0000"
                        className="w-full border-2 border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-primary-600 transition-colors" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2">
                      Email Address *
                    </label>
                    <input type="email" name="email" required value={formData.email} onChange={handleChange}
                      placeholder="your@email.com"
                      className="w-full border-2 border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-primary-600 transition-colors" />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2">
                      Subject *
                    </label>
                    <select name="subject" required value={formData.subject} onChange={handleChange}
                      className="w-full border-2 border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-primary-600 transition-colors bg-white">
                      <option value="">Select a subject...</option>
                      <option value="Product Enquiry">Product Enquiry</option>
                      <option value="Price Quote">Request a Price Quote</option>
                      <option value="Bulk Order">Bulk Order</option>
                      <option value="Warranty Claim">Warranty Claim</option>
                      <option value="Technical Support">Technical Support</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2">
                      Message *
                    </label>
                    <textarea name="message" required rows={5} value={formData.message} onChange={handleChange}
                      placeholder="Tell us what you need — products, quantities, project details..."
                      className="w-full border-2 border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-primary-600 transition-colors resize-none" />
                  </div>

                  {formState === 'error' && (
                    <p className="text-red-600 text-sm bg-red-50 p-3 border border-red-200">
                      ⚠️ Something went wrong. Please try again or contact us directly on WhatsApp.
                    </p>
                  )}

                  <button type="submit" disabled={formState === 'sending'}
                    className={`w-full py-4 font-semibold tracking-wide transition-all ${
                      formState === 'sending'
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        : 'bg-primary-800 text-white hover:bg-gold hover:text-primary-900 hover:shadow-lg'
                    }`}>
                    {formState === 'sending' ? 'Sending...' : 'Send Message →'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

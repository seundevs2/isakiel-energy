import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: 'IsaKiel Energy | Premium Solar Equipment in Nigeria',
  description: 'Nigeria\'s trusted distributor of solar panels, hybrid inverters, LiFePO4 batteries and accessories. Serving professional installers across Lagos and beyond.',
  keywords: 'solar panels Nigeria, inverters Lagos, LiFePO4 battery Nigeria, solar equipment distributor',
  openGraph: {
    title: 'IsaKiel Energy | Premium Solar Equipment in Nigeria',
    description: 'Nigeria\'s trusted distributor of solar panels, hybrid inverters, and batteries.',
    type: 'website',
    // url: 'https://isakielenergy.com',  // ← EDIT: add your domain
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}

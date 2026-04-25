import type { Metadata } from 'next'
import './globals.css'
import { Navbar } from './components/ui/Navbar'
import { Footer } from './components/ui/Footer'
// import { CartSidebar } from './components/cart/CartSidebar'
// import { UpsellToast } from './components/tests/UpsellToast'

export const metadata: Metadata = {
  title: 'Even Healthcare — Book Tests, Consult Doctors',
  description:
    'Book lab tests with free home collection, consult specialist doctors online or in-person. Reports in 12–24 hours. Even Healthcare, Bengaluru.',
  keywords: 'lab tests, doctor consultation, home sample collection, health checkup, Bengaluru',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        {/* <CartSidebar />
        <UpsellToast /> */}
      </body>
    </html>
  )
}
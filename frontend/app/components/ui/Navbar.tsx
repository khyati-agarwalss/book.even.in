'use client'
import Link from 'next/link'
import { ShoppingCart, Menu, X, Phone } from 'lucide-react'
import { useState } from 'react'
import { useCartStore } from '@/lib/cart-store'

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { totalCount, setCartOpen } = useCartStore()
  const count = totalCount()

  const nav = [
    { label: 'Lab Tests',       href: '/lab-tests' },
    { label: 'Doctors',         href: '/doctors' },
    { label: 'Facilities',      href: '/facilities' },
    { label: 'Corporate',       href: '/corporate' },
  ]

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                 style={{ background: 'var(--primary)' }}>
              <span className="text-white font-bold text-sm" style={{ fontFamily: 'var(--font-serif)' }}>E</span>
            </div>
            <span className="font-semibold text-gray-900 text-lg tracking-tight">
              Even
              <span className="font-light text-gray-400 ml-0.5">health</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {nav.map((item) => (
              <Link key={item.href} href={item.href}
                    className="px-4 py-2 rounded-lg text-sm font-medium text-gray-600
                               hover:text-gray-900 hover:bg-gray-50 transition-all">
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            <a href="tel:08047495555"
               className="hidden sm:flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900 transition-colors">
              <Phone size={14} />
              <span>080 4749 5555</span>
            </a>

            {/* Cart */}
            <button
              onClick={() => setCartOpen(true)}
              className="relative flex items-center gap-2 px-3 py-2 rounded-xl
                         text-sm font-medium transition-all hover:scale-105 active:scale-95"
              style={{ background: 'var(--primary)', color: 'white' }}
            >
              <ShoppingCart size={16} />
              <span className="hidden sm:inline">Cart</span>
              {count > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full
                                 text-xs flex items-center justify-center font-bold text-white"
                      style={{ background: 'var(--success)' }}>
                  {count}
                </span>
              )}
            </button>

            {/* Mobile menu toggle */}
            <button className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                    onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <nav className="md:hidden border-t border-gray-100 py-3 animate-fade-in">
            {nav.map((item) => (
              <Link key={item.href} href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center px-3 py-3 rounded-lg text-sm font-medium
                               text-gray-700 hover:bg-gray-50 transition-colors">
                {item.label}
              </Link>
            ))}
            <a href="tel:08047495555"
               className="flex items-center gap-2 px-3 py-3 text-sm text-gray-500">
              <Phone size={14} /> 080 4749 5555
            </a>
          </nav>
        )}
      </div>
    </header>
  )
}
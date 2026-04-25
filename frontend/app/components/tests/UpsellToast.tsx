'use client'
import { useEffect, useState } from 'react'
import { X, ShoppingCart, Sparkles } from 'lucide-react'
import { useCartStore } from '@/lib/cart-store'

export function UpsellToast() {
  const { upsellToast, setUpsellToast, addItem, items } = useCartStore()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (upsellToast) {
      setVisible(true)
      const t = setTimeout(() => { setVisible(false); setTimeout(() => setUpsellToast(null), 350) }, 9000)
      return () => clearTimeout(t)
    }
  }, [upsellToast, setUpsellToast])

  const handleDismiss = () => {
    setVisible(false)
    setTimeout(() => setUpsellToast(null), 350)
  }

  const handleAccept = () => {
    if (!upsellToast) return
    // Add all bundle tests not already in cart
    upsellToast.tests.forEach((test) => {
      if (!items.some((i) => i.test.id === test.id)) {
        addItem(test)
      }
    })
    handleDismiss()
  }

  if (!upsellToast) return null

  return (
    <div
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-sm px-4
                 transition-all duration-350 ease-in-out"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible
          ? 'translateX(-50%) translateY(0)'
          : 'translateX(-50%) translateY(24px)',
      }}
    >
      <div className="rounded-2xl shadow-2xl border border-amber-100 overflow-hidden"
           style={{ background: 'white' }}>
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3"
             style={{ background: 'var(--warning-light)' }}>
          <div className="flex items-center gap-2">
            <Sparkles size={14} style={{ color: 'var(--warning)' }} />
            <span className="text-xs font-bold uppercase tracking-wide"
                  style={{ color: '#92400E' }}>
              Patients also book
            </span>
          </div>
          <button onClick={handleDismiss}
                  className="p-1 rounded-md hover:bg-amber-100 transition-colors">
            <X size={13} className="text-amber-600" />
          </button>
        </div>

        {/* Bundle info */}
        <div className="px-4 py-4">
          <p className="font-semibold text-gray-900 text-sm mb-1">{upsellToast.label}</p>
          <p className="text-xs text-gray-400 mb-3">
            {upsellToast.tests.length} tests included
          </p>
          <div className="flex items-center justify-between">
            <div>
              <span className="text-lg font-bold text-gray-900">
                ₹{Math.round(upsellToast.discounted_price).toLocaleString('en-IN')}
              </span>
              <span className="text-xs text-gray-400 line-through ml-2">
                ₹{Math.round(upsellToast.total_price).toLocaleString('en-IN')}
              </span>
              <span className="ml-2 text-xs font-bold px-1.5 py-0.5 rounded-full"
                    style={{ background: 'var(--success-light)', color: 'var(--success)' }}>
                {upsellToast.discount_pct}% off
              </span>
            </div>
            <button onClick={handleAccept}
                    className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold
                               text-white transition-all hover:opacity-90 active:scale-95"
                    style={{ background: 'var(--primary)' }}>
              <ShoppingCart size={12} />
              Add bundle
            </button>
          </div>
        </div>

        {/* Progress bar (auto-dismiss countdown) */}
        <div className="h-0.5 bg-gray-100">
          <div className="h-full"
               style={{
                 background: 'var(--warning)',
                 animation: visible ? 'progressBar 9s linear forwards' : 'none',
                 width: '100%',
               }} />
        </div>
      </div>

      <style>{`
        @keyframes progressBar {
          from { width: 100%; }
          to   { width: 0%; }
        }
      `}</style>
    </div>
  )
}
'use client'
import { X, Trash2, ShoppingCart, ArrowRight, Home, Clock } from 'lucide-react'
import Link from 'next/link'
import { useCartStore } from '@/lib/cart-store'

export function CartSidebar() {
  const { items, isCartOpen, setCartOpen, removeItem, totalPrice } = useCartStore()
  const total = totalPrice()

  if (!isCartOpen) return null

  return (
    <>
      {/* Overlay */}
      <div className="cart-overlay" onClick={() => setCartOpen(false)} />

      {/* Panel */}
      <div className="cart-panel flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <ShoppingCart size={18} className="text-gray-700" />
            <h2 className="font-semibold text-gray-900">
              Your Cart
              {items.length > 0 && (
                <span className="ml-2 text-sm font-normal text-gray-400">
                  ({items.length} item{items.length > 1 ? 's' : ''})
                </span>
              )}
            </h2>
          </div>
          <button onClick={() => setCartOpen(false)}
                  className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
            <X size={18} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full py-16 text-center">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4 text-3xl"
                   style={{ background: 'var(--primary-light)' }}>
                🧪
              </div>
              <p className="font-semibold text-gray-900 mb-1">Your cart is empty</p>
              <p className="text-sm text-gray-400 mb-6">Add tests to get started</p>
              <button onClick={() => setCartOpen(false)}
                      className="px-4 py-2 rounded-xl text-sm font-medium text-white transition-all
                                 hover:opacity-90"
                      style={{ background: 'var(--primary)' }}>
                Browse Tests
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map(({ test }) => (
                <div key={test.id}
                     className="flex items-start gap-3 p-4 rounded-2xl border border-gray-100 bg-gray-50">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0"
                       style={{ background: 'var(--primary-light)' }}>
                    🧪
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900 leading-tight">{test.name}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs text-gray-400 flex items-center gap-1">
                        <Clock size={10} /> {test.tat_hours}h report
                      </span>
                      {test.home_collection && (
                        <span className="text-xs text-gray-400 flex items-center gap-1">
                          <Home size={10} /> Home collection
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <span className="text-sm font-bold text-gray-900">
                      ₹{test.price.toLocaleString('en-IN')}
                    </span>
                    <button onClick={() => removeItem(test.id)}
                            className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400
                                       hover:text-red-500 transition-colors">
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-gray-100 px-6 py-5">
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm text-gray-500">Subtotal</span>
              <span className="text-sm font-semibold text-gray-900">
                ₹{total.toLocaleString('en-IN')}
              </span>
            </div>
            <p className="text-xs text-gray-400 mb-4">
              Free home sample collection included
            </p>
            <Link href="/checkout"
                  onClick={() => setCartOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl
                             text-sm font-semibold text-white transition-all hover:opacity-90 active:scale-95"
                  style={{ background: 'var(--primary)' }}>
              Proceed to Checkout
              <ArrowRight size={15} />
            </Link>
            <button onClick={() => setCartOpen(false)}
                    className="w-full mt-2 py-2.5 text-sm text-gray-500 hover:text-gray-700 transition-colors">
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  )
}
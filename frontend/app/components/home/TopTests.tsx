'use client'
import Link from 'next/link'
import { ShoppingCart, Check, Clock, Home } from 'lucide-react'
import type { Test } from '@/lib/types'
import { useCartStore } from '@/lib/cart-store'
import { getUpsellBundles } from '@/lib/api'

interface Props { tests: Test[] }

function TestMiniCard({ test }: { test: Test }) {
  const { addItem, removeItem, hasItem, setUpsellToast, items } = useCartStore()
  const inCart = hasItem(test.id)

  const handleAdd = async () => {
    addItem(test)
    // Trigger upsell check
    try {
      const allIds = [...items.map((i) => i.test.id), test.id]
      const data = await getUpsellBundles(allIds)
      if (data.bundles?.length) {
        setUpsellToast(data.bundles[0])
      }
    } catch { /* silent */ }
  }

  return (
    <div className="bg-white rounded-2xl p-5 border border-gray-100 hover:border-blue-100
                    hover:shadow-md transition-all group">
      <div className="flex items-start justify-between mb-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
             style={{ background: 'var(--primary-light)' }}>
          🧪
        </div>
        {test.mrp > test.price && (
          <span className="text-xs font-bold px-2 py-0.5 rounded-full"
                style={{ background: 'var(--success-light)', color: 'var(--success)' }}>
            {Math.round((1 - test.price / test.mrp) * 100)}% off
          </span>
        )}
      </div>

      <h3 className="text-sm font-semibold text-gray-900 mb-1 line-clamp-2 group-hover:text-blue-700 transition-colors">
        {test.name}
      </h3>

      <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
        <span className="flex items-center gap-1">
          <Clock size={11} /> {test.tat_hours}h report
        </span>
        {test.home_collection && (
          <span className="flex items-center gap-1">
            <Home size={11} /> Home collection
          </span>
        )}
      </div>

      <div className="flex items-center justify-between">
        <div>
          <span className="text-lg font-bold text-gray-900">
            ₹{test.price.toLocaleString('en-IN')}
          </span>
          {test.mrp > test.price && (
            <span className="text-xs text-gray-400 line-through ml-1.5">
              ₹{test.mrp.toLocaleString('en-IN')}
            </span>
          )}
        </div>

        <button onClick={inCart ? () => removeItem(test.id) : handleAdd}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold
                           transition-all active:scale-95"
                style={inCart
                  ? { background: 'var(--success-light)', color: 'var(--success)' }
                  : { background: 'var(--primary)', color: 'white' }}>
          {inCart ? <><Check size={13} /> Added</> : <><ShoppingCart size={13} /> Add</>}
        </button>
      </div>
    </div>
  )
}

export function TopTests({ tests }: Props) {
  if (!tests?.length) return null

  return (
    <section className="py-14" style={{ background: 'white' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest mb-2"
               style={{ color: 'var(--success)' }}>
              Most booked in your area
            </p>
            <h2 className="text-3xl font-normal" style={{ fontFamily: 'var(--font-serif)' }}>
              Popular lab tests
            </h2>
          </div>
          <Link href="/lab-tests"
                className="hidden sm:flex items-center gap-1.5 text-sm font-medium hover:opacity-70 transition-opacity"
                style={{ color: 'var(--primary)' }}>
            See all 20+ tests →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 stagger">
          {tests.slice(0, 8).map((test) => (
            <div key={test.id} className="animate-fade-up">
              <TestMiniCard test={test} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
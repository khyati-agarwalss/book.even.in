'use client'
import Link from 'next/link'
import { ShoppingCart, Check, Clock, Home, ChevronRight } from 'lucide-react'
import type { Test } from '@/lib/types'
import { useCartStore } from '@/lib/cart-store'
import { getUpsellBundles } from '@/lib/api'

const CONCERN_COLORS: Record<string, { bg: string; text: string }> = {
  thyroid:            { bg: '#EFF6FF', text: '#1D4ED8' },
  diabetes:           { bg: '#FEF9C3', text: '#854D0E' },
  'heart-health':     { bg: '#FFF1F2', text: '#BE123C' },
  'vitamin-deficiency':{ bg: '#F0FDF4', text: '#166534' },
  'fever-infections': { bg: '#FFF7ED', text: '#9A3412' },
  'pcos-hormonal':    { bg: '#FAF5FF', text: '#7E22CE' },
  'liver-function':   { bg: '#FEFCE8', text: '#713F12' },
  'kidney-health':    { bg: '#EFF6FF', text: '#1E40AF' },
  'cancer-screening': { bg: '#FDF4FF', text: '#86198F' },
  'hair-fall':        { bg: '#F0FDF4', text: '#14532D' },
}

interface Props { test: Test }

export function TestCard({ test }: Props) {
  const { addItem, removeItem, hasItem, setUpsellToast, items } = useCartStore()
  const inCart = hasItem(test.id)

  const handleAdd = async () => {
    addItem(test)
    try {
      const allIds = [...items.map((i) => i.test.id), test.id]
      const data = await getUpsellBundles(allIds)
      if (data.bundles?.length) setUpsellToast(data.bundles[0])
    } catch { /* silent */ }
  }

  const discountPct = test.mrp > test.price
    ? Math.round((1 - test.price / test.mrp) * 100)
    : 0

  return (
    <div className="bg-white rounded-2xl border border-gray-100 hover:border-blue-100
                    hover:shadow-lg transition-all duration-200 group overflow-hidden flex flex-col">
      {/* Top accent */}
      <div className="h-1 w-full" style={{ background: 'var(--primary-light)' }} />

      <div className="p-5 flex flex-col flex-1">
        {/* Tags row */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex flex-wrap gap-1.5">
            {test.concern_tags.slice(0, 2).map((tag) => {
              const c = CONCERN_COLORS[tag] ?? { bg: '#F3F4F6', text: '#374151' }
              return (
                <span key={tag}
                      className="text-xs font-semibold px-2 py-0.5 rounded-full"
                      style={{ background: c.bg, color: c.text }}>
                  {tag.replace(/-/g, ' ')}
                </span>
              )
            })}
          </div>
          {discountPct > 0 && (
            <span className="text-xs font-bold px-2 py-0.5 rounded-full shrink-0"
                  style={{ background: 'var(--success-light)', color: 'var(--success)' }}>
              {discountPct}% off
            </span>
          )}
        </div>

        {/* Name */}
        <h3 className="text-sm font-semibold text-gray-900 mb-2 leading-snug
                       group-hover:text-blue-700 transition-colors">
          {test.name}
        </h3>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400 mb-3">
          <span className="flex items-center gap-1">
            <Clock size={11} />
            {test.tat_hours}h report
          </span>
          {test.home_collection && (
            <span className="flex items-center gap-1">
              <Home size={11} />
              Home collection
            </span>
          )}
          <span className="capitalize">{test.sample_type} sample</span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2 mb-4">
          <span className="text-xl font-bold text-gray-900">
            ₹{test.price.toLocaleString('en-IN')}
          </span>
          {test.mrp > test.price && (
            <span className="text-sm text-gray-400 line-through">
              ₹{test.mrp.toLocaleString('en-IN')}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-2 mt-auto">
          <button
            onClick={inCart ? () => removeItem(test.id) : handleAdd}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl
                       text-sm font-semibold transition-all active:scale-95"
            style={inCart
              ? { background: 'var(--success-light)', color: 'var(--success)' }
              : { background: 'var(--primary)', color: 'white' }}>
            {inCart
              ? <><Check size={14} /> Added</>
              : <><ShoppingCart size={14} /> Add to Cart</>}
          </button>
          <Link href={`/lab-tests/${test.slug}`}
                className="flex items-center justify-center px-3 py-2.5 rounded-xl border
                           border-gray-200 text-gray-500 hover:border-gray-400 hover:text-gray-700
                           transition-all">
            <ChevronRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  )
}
'use client'
import Link from 'next/link'
import { ShoppingCart, Check, Clock, Home, Droplets,
         ChevronLeft, AlertCircle, Package, Sparkles } from 'lucide-react'
import type { Test, UpsellBundle } from '@/lib/types'
import { TestCard } from '@/app/components/tests/TestCard'
import { useCartStore } from '@/lib/cart-store'

interface Props {
  test: Test
  related: Test[]
  bundles: UpsellBundle[]
}

export function TestDetailClient({ test, related, bundles }: Props) {
  const { addItem, removeItem, hasItem, setUpsellToast, setCartOpen, items } = useCartStore()
  const inCart = hasItem(test.id)

  const handleAdd = async () => {
    addItem(test)
    if (bundles.length > 0) {
      setUpsellToast(bundles[0])
    }
    setCartOpen(true)
  }

  const discountPct = test.mrp > test.price
    ? Math.round((1 - test.price / test.mrp) * 100) : 0

  return (
    <div className="min-h-screen" style={{ background: 'var(--surface)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-400 mb-8">
          <Link href="/" className="hover:text-gray-700 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/lab-tests" className="hover:text-gray-700 transition-colors">Lab Tests</Link>
          <span>/</span>
          <span className="text-gray-700 font-medium">{test.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">

            {/* Header card */}
            <div className="bg-white rounded-3xl border border-gray-100 p-8">
              <div className="flex flex-wrap gap-2 mb-4">
                {test.concern_tags.map((tag) => (
                  <Link key={tag}
                        href={`/lab-tests?concern=${tag}`}
                        className="text-xs font-semibold px-2.5 py-1 rounded-full
                                   transition-colors hover:opacity-80"
                        style={{ background: 'var(--primary-light)', color: 'var(--primary)' }}>
                    {tag.replace(/-/g, ' ')}
                  </Link>
                ))}
                {test.is_package && (
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1"
                        style={{ background: 'var(--warning-light)', color: '#92400E' }}>
                    <Package size={11} /> Package
                  </span>
                )}
              </div>

              <h1 className="text-2xl font-semibold text-gray-900 mb-2">{test.name}</h1>
              <p className="text-gray-500 text-sm leading-relaxed">{test.description}</p>

              {/* Quick stats */}
              <div className="grid grid-cols-3 gap-4 mt-6 p-4 rounded-2xl"
                   style={{ background: 'var(--surface)' }}>
                <div className="text-center">
                  <Clock size={18} className="mx-auto mb-1 text-gray-400" />
                  <p className="text-sm font-bold text-gray-900">{test.tat_hours}h</p>
                  <p className="text-xs text-gray-400">Report ready</p>
                </div>
                <div className="text-center border-x border-gray-200">
                  <Droplets size={18} className="mx-auto mb-1 text-gray-400" />
                  <p className="text-sm font-bold text-gray-900 capitalize">{test.sample_type}</p>
                  <p className="text-xs text-gray-400">Sample type</p>
                </div>
                <div className="text-center">
                  <Home size={18} className="mx-auto mb-1 text-gray-400" />
                  <p className="text-sm font-bold text-gray-900">
                    {test.home_collection ? 'Free' : 'N/A'}
                  </p>
                  <p className="text-xs text-gray-400">Home visit</p>
                </div>
              </div>
            </div>

            {/* Preparation */}
            {test.preparation && (
              <div className="bg-white rounded-3xl border border-gray-100 p-6">
                <div className="flex items-center gap-2 mb-3">
                  <AlertCircle size={18} style={{ color: 'var(--warning)' }} />
                  <h2 className="font-semibold text-gray-900">How to prepare</h2>
                </div>
                <p className="text-sm text-gray-500 leading-relaxed">{test.preparation}</p>
              </div>
            )}

            {/* Upsell bundles */}
            {bundles.length > 0 && (
              <div className="bg-white rounded-3xl border border-amber-100 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles size={16} style={{ color: 'var(--warning)' }} />
                  <h2 className="font-semibold text-gray-900">Patients also book</h2>
                </div>
                <div className="space-y-3">
                  {bundles.map((bundle) => (
                    <div key={bundle.rule_id}
                         className="flex items-center justify-between p-4 rounded-2xl border border-gray-100">
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{bundle.label}</p>
                        <p className="text-xs text-gray-400 mt-0.5">
                          {bundle.tests.length} tests included
                        </p>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <div className="text-right">
                          <p className="text-sm font-bold text-gray-900">
                            ₹{Math.round(bundle.discounted_price).toLocaleString('en-IN')}
                          </p>
                          <p className="text-xs text-gray-400 line-through">
                            ₹{Math.round(bundle.total_price).toLocaleString('en-IN')}
                          </p>
                        </div>
                        <button
                          onClick={() => {
                            bundle.tests.forEach((t) => {
                              if (!items.some((i) => i.test.id === t.id)) addItem(t)
                            })
                            setCartOpen(true)
                          }}
                          className="px-3 py-2 rounded-xl text-xs font-bold text-white
                                     transition-all hover:opacity-90 active:scale-95"
                          style={{ background: 'var(--primary)' }}>
                          Add bundle
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Booking sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-white rounded-3xl border border-gray-100 p-6 shadow-sm">
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-3xl font-bold text-gray-900">
                  ₹{test.price.toLocaleString('en-IN')}
                </span>
                {test.mrp > test.price && (
                  <span className="text-base text-gray-400 line-through">
                    ₹{test.mrp.toLocaleString('en-IN')}
                  </span>
                )}
              </div>
              {discountPct > 0 && (
                <p className="text-xs font-semibold mb-5"
                   style={{ color: 'var(--success)' }}>
                  You save ₹{(test.mrp - test.price).toLocaleString('en-IN')} ({discountPct}% off)
                </p>
              )}

              <ul className="space-y-2.5 mb-6 text-sm">
                {[
                  { icon: Home,    text: 'Free home sample collection' },
                  { icon: Clock,   text: `Report in ${test.tat_hours} hours` },
                  { icon: Check,   text: 'NABL accredited lab' },
                  { icon: Droplets,text: `${test.sample_type} sample`.replace(/^\w/, (c) => c.toUpperCase()) },
                ].map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-center gap-2.5 text-gray-600">
                    <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                         style={{ background: 'var(--success-light)' }}>
                      <Icon size={11} style={{ color: 'var(--success)' }} />
                    </div>
                    {text}
                  </li>
                ))}
              </ul>

              <button onClick={inCart ? () => { removeItem(test.id); } : handleAdd}
                      className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl
                                 text-sm font-bold transition-all active:scale-95 mb-3"
                      style={inCart
                        ? { background: 'var(--success-light)', color: 'var(--success)' }
                        : { background: 'var(--primary)', color: 'white' }}>
                {inCart
                  ? <><Check size={16} /> Added to Cart — View Cart</>
                  : <><ShoppingCart size={16} /> Add to Cart</>}
              </button>
              <p className="text-xs text-center text-gray-400">
                No payment now. Pay after slot confirmation.
              </p>
            </div>
          </div>
        </div>

        {/* Related tests */}
        {related.length > 0 && (
          <div className="mt-14">
            <h2 className="text-2xl font-normal mb-6" style={{ fontFamily: 'var(--font-serif)' }}>
              Related tests
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {related.map((t) => <TestCard key={t.id} test={t} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
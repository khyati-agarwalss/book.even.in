'use client'
import { useRouter, useSearchParams } from 'next/navigation'
import { Filter } from 'lucide-react'

const CONCERNS = [
  { slug: 'thyroid',            label: 'Thyroid' },
  { slug: 'diabetes',           label: 'Diabetes' },
  { slug: 'heart-health',       label: 'Heart Health' },
  { slug: 'vitamin-deficiency', label: 'Vitamin Deficiency' },
  { slug: 'fever-infections',   label: 'Fever & Infections' },
  { slug: 'pcos-hormonal',      label: 'PCOS & Hormonal' },
  { slug: 'liver-function',     label: 'Liver Function' },
  { slug: 'kidney-health',      label: 'Kidney Health' },
  { slug: 'cancer-screening',   label: 'Cancer Screening' },
  { slug: 'hair-fall',          label: 'Hair Fall' },
]

const SORT_OPTIONS = [
  { value: '',          label: 'Most Popular' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc',label: 'Price: High to Low' },
  { value: 'tat_asc',   label: 'Fastest Report' },
]

export function TestFilters() {
  const router = useRouter()
  const params = useSearchParams()
  const activeConcern = params.get('concern') ?? ''
  const activeSort    = params.get('sort') ?? ''

  const update = (key: string, value: string) => {
    const p = new URLSearchParams(params.toString())
    if (value) p.set(key, value)
    else       p.delete(key)
    router.push(`/lab-tests?${p.toString()}`)
  }

  const clearAll = () => router.push('/lab-tests')

  const hasFilters = activeConcern || activeSort

  return (
    <aside className="w-64 shrink-0">
      <div className="sticky top-24 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Filter size={16} className="text-gray-600" />
            <span className="font-semibold text-gray-900 text-sm">Filters</span>
          </div>
          {hasFilters && (
            <button onClick={clearAll}
                    className="text-xs font-medium hover:opacity-70 transition-opacity"
                    style={{ color: 'var(--primary)' }}>
              Clear all
            </button>
          )}
        </div>

        {/* Sort */}
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Sort by</p>
          <div className="space-y-1">
            {SORT_OPTIONS.map((opt) => (
              <button key={opt.value}
                      onClick={() => update('sort', opt.value)}
                      className="w-full text-left px-3 py-2 rounded-xl text-sm transition-all"
                      style={activeSort === opt.value
                        ? { background: 'var(--primary)', color: 'white', fontWeight: 600 }
                        : { color: 'var(--text-secondary)' }}>
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Health concern */}
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">
            Health Concern
          </p>
          <div className="space-y-1">
            {CONCERNS.map((c) => (
              <button key={c.slug}
                      onClick={() => update('concern', activeConcern === c.slug ? '' : c.slug)}
                      className="w-full text-left px-3 py-2 rounded-xl text-sm transition-all"
                      style={activeConcern === c.slug
                        ? { background: 'var(--primary-light)', color: 'var(--primary)', fontWeight: 600 }
                        : { color: 'var(--text-secondary)' }}>
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Sample type */}
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">
            Sample Type
          </p>
          <div className="flex flex-wrap gap-2">
            {['blood', 'urine', 'stool'].map((type) => (
              <button key={type}
                      className="px-3 py-1.5 rounded-full text-xs font-medium border
                                 border-gray-200 text-gray-600 hover:border-blue-300
                                 hover:text-blue-700 transition-all capitalize">
                {type}
              </button>
            ))}
          </div>
        </div>
      </div>
    </aside>
  )
}
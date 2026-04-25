'use client'
import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { Search, ArrowRight, Loader2 } from 'lucide-react'
import type { Test } from '@/lib/types'
import { getTests } from '@/lib/api'

export function Hero() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Test[]>([])
  const [loading, setLoading] = useState(false)
  const [open, setOpen] = useState(false)
  const [activeTab, setActiveTab] = useState<'tests' | 'video' | 'inperson'>('tests')
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(null)
  const router = useRouter()

  useEffect(() => {
    if (query.length < 2) { setResults([]); setOpen(false); return }
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(async () => {
      setLoading(true)
      try {
        const data = await getTests({ search: query })
        setResults(data.tests?.slice(0, 6) ?? [])
        setOpen(true)
      } catch { setResults([]) }
      finally { setLoading(false) }
    }, 280)
    return () => { if (debounceRef.current) clearTimeout(debounceRef.current) }
  }, [query])

  const tabs = [
    { key: 'tests' as const,    label: 'Lab Tests',      href: '/lab-tests' },
    { key: 'video' as const,    label: 'Video Consult',  href: '/doctors?type=video' },
    { key: 'inperson' as const, label: 'In-Person',      href: '/doctors?type=inperson' },
  ]

  const handleSelect = (test: Test) => {
    setOpen(false)
    setQuery('')
    router.push(`/lab-tests/${test.slug}`)
  }

  const handleSearch = () => {
    if (!query.trim()) return
    if (activeTab === 'tests') router.push(`/lab-tests?search=${encodeURIComponent(query)}`)
    else if (activeTab === 'video') router.push(`/doctors?type=video`)
    else router.push(`/doctors?type=inperson`)
  }

  return (
    <section className="relative overflow-hidden pt-12 pb-16 md:pt-20 md:pb-24"
             style={{ background: 'linear-gradient(135deg, #F0F4FF 0%, #EEF9F4 60%, #FFFBF0 100%)' }}>

      {/* Dot grid background */}
      <div className="absolute inset-0 dot-pattern opacity-40 pointer-events-none" />

      {/* Decorative blob */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-20 pointer-events-none blur-3xl"
           style={{ background: 'var(--primary)' }} />
      <div className="absolute -bottom-16 -left-16 w-72 h-72 rounded-full opacity-15 pointer-events-none blur-3xl"
           style={{ background: 'var(--success)' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">

          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-6 animate-fade-in"
               style={{ background: 'var(--primary-light)', color: 'var(--primary)' }}>
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--success)' }} />
            Free home sample collection · Reports in 12–24 hrs
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-normal leading-tight mb-4 animate-fade-up"
              style={{ fontFamily: 'var(--font-serif)', animationDelay: '0.05s', color: 'var(--text-primary)' }}>
            Healthcare that{' '}
            <em className="not-italic" style={{ color: 'var(--primary)' }}>works</em>
            <br />for you
          </h1>

          <p className="text-lg text-gray-500 mb-8 animate-fade-up max-w-lg mx-auto"
             style={{ animationDelay: '0.1s' }}>
            Book lab tests, consult doctors, get reports — all from home.
            No queues. No hidden charges.
          </p>

          {/* Tabs */}
          <div className="flex justify-center mb-5 animate-fade-up" style={{ animationDelay: '0.15s' }}>
            <div className="inline-flex rounded-xl p-1 gap-1" style={{ background: 'rgba(255,255,255,0.8)' }}>
              {tabs.map((tab) => (
                <button key={tab.key}
                        onClick={() => setActiveTab(tab.key)}
                        className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
                        style={activeTab === tab.key
                          ? { background: 'var(--primary)', color: 'white', boxShadow: '0 2px 8px rgba(21,101,192,0.3)' }
                          : { color: 'var(--text-secondary)' }}>
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Search bar */}
          <div className="relative animate-fade-up" style={{ animationDelay: '0.2s' }}>
            <div className="flex items-center gap-2 p-2 rounded-2xl shadow-xl bg-white border border-gray-100">
              <div className="flex-1 flex items-center gap-3 px-2">
                {loading
                  ? <Loader2 size={20} className="text-gray-400 animate-spin shrink-0" />
                  : <Search size={20} className="text-gray-400 shrink-0" />
                }
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  placeholder={
                    activeTab === 'tests'    ? 'Search tests — TSH, CBC, Vitamin D...' :
                    activeTab === 'video'    ? 'Search speciality — Dermatology, Cardiology...' :
                                               'Search doctors near you...'
                  }
                  className="flex-1 py-3 text-gray-900 placeholder-gray-400 text-base
                             outline-none bg-transparent font-medium"
                />
              </div>
              <button onClick={handleSearch}
                      className="px-5 py-3 rounded-xl text-sm font-semibold text-white
                                 flex items-center gap-2 shrink-0 transition-all
                                 hover:opacity-90 active:scale-95"
                      style={{ background: 'var(--primary)' }}>
                Search
                <ArrowRight size={16} />
              </button>
            </div>

            {/* Autocomplete dropdown */}
            {open && results.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 rounded-2xl bg-white
                              border border-gray-100 shadow-2xl overflow-hidden z-50 animate-fade-in">
                <div className="py-2">
                  <p className="px-4 py-1.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    Tests matching &quot;{query}&quot;
                  </p>
                  {results.map((test) => (
                    <button key={test.id}
                            onClick={() => handleSelect(test)}
                            className="w-full flex items-center justify-between px-4 py-3
                                       hover:bg-gray-50 transition-colors text-left group">
                      <div>
                        <p className="text-sm font-medium text-gray-900 group-hover:text-blue-700 transition-colors">
                          {test.name}
                        </p>
                        <p className="text-xs text-gray-400 mt-0.5 capitalize">
                          {test.sample_type} · {test.tat_hours}h report
                        </p>
                      </div>
                      <span className="text-sm font-semibold text-gray-900 shrink-0 ml-4">
                        ₹{test.price.toLocaleString('en-IN')}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Quick links */}
          <div className="flex flex-wrap justify-center gap-2 mt-4 animate-fade-up"
               style={{ animationDelay: '0.25s' }}>
            {['Thyroid', 'Diabetes', 'Vitamin D', 'CBC', 'Lipid Profile'].map((term) => (
              <button key={term}
                      onClick={() => {
                        setQuery(term)
                        router.push(`/lab-tests?search=${encodeURIComponent(term)}`)
                      }}
                      className="px-3 py-1.5 rounded-full text-xs font-medium transition-all
                                 hover:scale-105 active:scale-95 border border-gray-200 bg-white
                                 text-gray-600 hover:border-blue-300 hover:text-blue-700">
                {term}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
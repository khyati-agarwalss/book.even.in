import { Suspense } from 'react'
import { TestCard }    from '@/app/components/tests/TestCard'
import { TestFilters } from '@/app/components/tests/TestFilters'
import { getTests }    from '@/lib/api'
import type { Test }   from '@/lib/types'
import { Search }      from 'lucide-react'

// Skeleton for loading state
function TestGridSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {Array.from({ length: 9 }).map((_, i) => (
        <div key={i} className="skeleton h-52 rounded-2xl" />
      ))}
    </div>
  )
}

interface PageProps {
  searchParams: Promise<{ concern?: string; search?: string; sort?: string }>
}

async function TestGrid({ searchParams }: PageProps) {
  const params = await searchParams
  const data = await getTests({
    concern: params.concern ?? '',
    search:  params.search  ?? '',
    sort:    params.sort    ?? '',
  })
  const tests: Test[] = data.tests ?? []

  if (tests.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-4"
             style={{ background: 'var(--primary-light)' }}>
          🔍
        </div>
        <p className="font-semibold text-gray-900 mb-1">No tests found</p>
        <p className="text-sm text-gray-400">Try a different search term or filter</p>
      </div>
    )
  }

  return (
    <>
      <p className="text-sm text-gray-400 mb-5">
        {tests.length} test{tests.length !== 1 ? 's' : ''} found
        {params.concern && <> in <strong className="text-gray-700">{params.concern.replace(/-/g, ' ')}</strong></>}
        {params.search  && <> matching <strong className="text-gray-700">&quot;{params.search}&quot;</strong></>}
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {tests.map((test) => (
          <TestCard key={test.id} test={test} />
        ))}
      </div>
    </>
  )
}

export default async function LabTestsPage({ searchParams }: PageProps) {
  const params = await searchParams

  return (
    <div className="min-h-screen" style={{ background: 'var(--surface)' }}>
      {/* Page header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-start justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest mb-2"
                 style={{ color: 'var(--primary)' }}>
                Lab Tests
              </p>
              <h1 className="text-3xl font-normal" style={{ fontFamily: 'var(--font-serif)' }}>
                {params.concern
                  ? params.concern.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
                  : params.search
                  ? `Results for "${params.search}"`
                  : 'All Lab Tests'}
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Free home sample collection · Reports in 12–24 hours · NABL accredited
              </p>
            </div>

            {/* Mobile search */}
            <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200
                            bg-white text-sm text-gray-400 cursor-pointer hover:border-gray-400
                            transition-colors hidden sm:flex">
              <Search size={15} />
              Search tests
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">

          {/* Filters sidebar — desktop only */}
          <div className="hidden lg:block">
            <Suspense fallback={null}>
              <TestFilters />
            </Suspense>
          </div>

          {/* Grid */}
          <div className="flex-1 min-w-0">
            <Suspense fallback={<TestGridSkeleton />}>
              <TestGrid searchParams={searchParams} />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  )
}
import Link from 'next/link'
import type { ConcernTag } from '@/lib/types'

const ICONS: Record<string, string> = {
  'thyroid':           '🦋',
  'diabetes':          '🩸',
  'heart-health':      '❤️',
  'vitamin-deficiency':'☀️',
  'fever-infections':  '🌡️',
  'pcos-hormonal':     '🔬',
  'liver-function':    '🟤',
  'kidney-health':     '💧',
  'cancer-screening':  '🎗️',
  'hair-fall':         '💆',
}

const COLORS: string[] = [
  '#EFF6FF', '#F0FDF4', '#FFFBEB', '#FFF1F2',
  '#F5F3FF', '#ECFDF5', '#FEF9C3', '#F0F9FF',
  '#FDF4FF', '#FAFAF9',
]
const BORDER_COLORS: string[] = [
  '#BFDBFE', '#BBF7D0', '#FDE68A', '#FECDD3',
  '#DDD6FE', '#A7F3D0', '#FDE68A', '#BAE6FD',
  '#F5D0FE', '#E7E5E4',
]

interface Props { concerns: ConcernTag[] }

export function ConcernCards({ concerns }: Props) {
  if (!concerns?.length) return null

  return (
    <section className="py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest mb-2"
               style={{ color: 'var(--primary)' }}>
              Browse by concern
            </p>
            <h2 className="text-3xl font-normal" style={{ fontFamily: 'var(--font-serif)' }}>
              What are you testing for?
            </h2>
          </div>
          <Link href="/lab-tests"
                className="hidden sm:flex items-center gap-1.5 text-sm font-medium transition-colors hover:opacity-70"
                style={{ color: 'var(--primary)' }}>
            View all tests →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 stagger">
          {concerns.slice(0, 12).map((concern, i) => (
            <Link key={concern.slug}
                  href={`/lab-tests?concern=${concern.slug}`}
                  className="group relative rounded-2xl p-4 text-center transition-all duration-200
                             hover:-translate-y-1 hover:shadow-lg animate-fade-up border"
                  style={{
                    background: COLORS[i % COLORS.length],
                    borderColor: BORDER_COLORS[i % BORDER_COLORS.length],
                  }}>
              <div className="text-3xl mb-2">
                {ICONS[concern.slug] ?? '🧪'}
              </div>
              <p className="text-sm font-semibold text-gray-800 leading-tight">
                {concern.label}
              </p>
              <p className="text-xs text-gray-400 mt-1">
                {concern.count} test{concern.count !== 1 ? 's' : ''}
              </p>
            </Link>
          ))}
        </div>

        <div className="sm:hidden text-center mt-6">
          <Link href="/lab-tests"
                className="text-sm font-medium"
                style={{ color: 'var(--primary)' }}>
            View all tests →
          </Link>
        </div>
      </div>
    </section>
  )
}
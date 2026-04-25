import Link from 'next/link'
import { MessageCircle, ArrowRight } from 'lucide-react'

export function StevenCTA() {
  return (
    <section className="py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl p-8 md:p-12"
             style={{ background: 'linear-gradient(135deg, #1565C0 0%, #0D47A1 60%, #1B5E20 100%)' }}>

          {/* Decorative circles */}
          <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full
                          opacity-10 border-2 border-white" />
          <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full
                          opacity-10 border-2 border-white" />

          <div className="relative flex flex-col md:flex-row items-start md:items-center
                          justify-between gap-8">
            <div className="flex items-start gap-5">
              {/* Avatar */}
              <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/20
                              flex items-center justify-center text-3xl shrink-0">
                🤖
              </div>
              <div>
                <p className="text-white/70 text-sm font-medium mb-1 uppercase tracking-wider">
                  Meet Even Steven
                </p>
                <h2 className="text-2xl md:text-3xl font-normal text-white mb-2"
                    style={{ fontFamily: 'var(--font-serif)' }}>
                  Your AI Health Report Analyst
                </h2>
                <p className="text-white/70 text-sm md:text-base max-w-md">
                  Upload your reports, describe symptoms, ask anything.
                  Even Steven explains your results in plain language — free, always.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link href="/steven"
                    className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold
                               text-sm bg-white transition-all hover:scale-105 active:scale-95"
                    style={{ color: 'var(--primary)' }}>
                <MessageCircle size={16} />
                Talk to Even Steven
              </Link>
              <Link href="/lab-tests"
                    className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold
                               text-sm border border-white/30 text-white
                               hover:bg-white/10 transition-all">
                Book a test
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
import { Star, FlaskConical, Clock, Shield } from 'lucide-react'

const stats = [
  { icon: Star,         value: '4.7 / 5',   label: 'Patient Rating',          color: '#F59E0B' },
  { icon: FlaskConical, value: '67,708+',   label: 'Tests Completed',          color: '#1565C0' },
  { icon: Clock,        value: '12–24 hrs', label: 'Report Turnaround',        color: '#0F9D58' },
  { icon: Shield,       value: '100%',      label: 'Doctor-Reviewed Reports',  color: '#7C3AED' },
]

export function SocialProof() {
  return (
    <section className="bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-gray-100 rounded-2xl overflow-hidden">
          {stats.map(({ icon: Icon, value, label, color }) => (
            <div key={label} className="bg-white flex items-center gap-4 px-6 py-5">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                   style={{ background: color + '18' }}>
                <Icon size={20} style={{ color }} />
              </div>
              <div>
                <p className="text-xl font-bold text-gray-900 leading-none">{value}</p>
                <p className="text-xs text-gray-500 mt-1 leading-tight">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
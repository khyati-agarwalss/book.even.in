export function TrustBar() {
  const certs = [
    { label: 'ISO 27001:2022', sub: 'Certified' },
    { label: 'NABL',           sub: 'Accredited' },
    { label: 'HIPAA',          sub: 'Compliant' },
    { label: 'SOC 2 Type II',  sub: 'Audited' },
  ]

  return (
    <section className="py-10 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-gray-400 mb-6">
          Your data and health are protected
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          {certs.map(({ label, sub }) => (
            <div key={label}
                 className="flex items-center gap-3 px-5 py-3 rounded-xl border border-gray-200 bg-white">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-base"
                   style={{ background: 'var(--primary-light)' }}>
                🛡️
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900 leading-none">{label}</p>
                <p className="text-xs text-gray-400 mt-0.5">{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
import Link from 'next/link'
import { FaInstagram, FaLinkedin, FaTwitter, FaFacebook } from 'react-icons/fa'

export function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                   style={{ background: 'var(--primary)' }}>
                <span className="text-white font-bold text-sm"
                      style={{ fontFamily: 'var(--font-serif)' }}>E</span>
              </div>
              <span className="font-semibold text-gray-900">Even Healthcare</span>
            </div>
            <p className="text-sm text-gray-500 mb-4 leading-relaxed">
              Bengaluru&apos;s most trusted healthcare booking platform.
              Lab tests, specialist doctors, and AI health insights.
            </p>
            <div className="flex gap-3">
              {[FaInstagram, FaLinkedin, FaTwitter, FaFacebook].map((Icon, i) => (
                <a key={i} href="#"
                   className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center
                              text-gray-400 hover:text-gray-900 hover:border-gray-400 transition-all">
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-gray-900 mb-4">Services</p>
            {['Lab Tests', 'Video Consult', 'In-Person Visit', 'Health Packages', 'Corporate Plans'].map((l) => (
              <Link key={l} href="/lab-tests"
                    className="block text-sm text-gray-500 hover:text-gray-900 mb-2.5 transition-colors">
                {l}
              </Link>
            ))}
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-gray-900 mb-4">Company</p>
            {['About Even', 'Careers', 'Blog', 'Press', 'Investors'].map((l) => (
              <a key={l} href="#"
                 className="block text-sm text-gray-500 hover:text-gray-900 mb-2.5 transition-colors">
                {l}
              </a>
            ))}
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-gray-900 mb-4">Legal</p>
            {['Terms of Use', 'Privacy Policy', 'Membership Terms', 'Cancellation Policy'].map((l) => (
              <a key={l} href="#"
                 className="block text-sm text-gray-500 hover:text-gray-900 mb-2.5 transition-colors">
                {l}
              </a>
            ))}
          </div>
        </div>

        <div className="border-t border-gray-100 pt-6 flex flex-col sm:flex-row
                        items-center justify-between gap-4 text-xs text-gray-400">
          <p>© 2026 Even Healthcare Private Limited. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="tel:08047495555" className="hover:text-gray-700 transition-colors">
              080 4749 5555
            </a>
            <a href="mailto:hello@even.in" className="hover:text-gray-700 transition-colors">
              hello@even.in
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
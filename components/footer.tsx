import Link from "next/link"
import { Mail, Phone, MapPin, Linkedin, Twitter, Github } from "lucide-react"

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-slate-900 text-white mt-12 sm:mt-20">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 py-8 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-8 sm:mb-12 animate-fade-in-up">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
              <div className="w-8 sm:w-10 h-8 sm:h-10 bg-sky-500 rounded-lg flex items-center justify-center text-white font-bold text-xs sm:text-base">
                AG
              </div>
              <h3 className="text-lg sm:text-xl font-bold">Acme Global</h3>
            </div>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4">
              Leading provider of enterprise solutions and digital transformation services globally.
            </p>
            <div className="flex gap-3 sm:gap-4">
              <a href="#" className="text-gray-400 hover:text-sky-400 transition">
                <Linkedin size={16} className="sm:w-5 sm:h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-sky-400 transition">
                <Twitter size={16} className="sm:w-5 sm:h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-sky-400 transition">
                <Github size={16} className="sm:w-5 sm:h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-base sm:text-lg mb-3 sm:mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-sky-400 transition text-xs sm:text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-sky-400 transition text-xs sm:text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-gray-400 hover:text-sky-400 transition text-xs sm:text-sm">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-sky-400 transition text-xs sm:text-sm">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-semibold text-base sm:text-lg mb-3 sm:mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/privacy" className="text-gray-400 hover:text-sky-400 transition text-xs sm:text-sm">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-gray-400 hover:text-sky-400 transition text-xs sm:text-sm">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/refund" className="text-gray-400 hover:text-sky-400 transition text-xs sm:text-sm">
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/sitemap" className="text-gray-400 hover:text-sky-400 transition text-xs sm:text-sm">
                  Sitemap
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-base sm:text-lg mb-3 sm:mb-4">Contact</h4>
            <div className="space-y-2 sm:space-y-3">
              <a
                href="mailto:support@acmeglobal.com"
                className="flex items-center gap-2 text-gray-400 hover:text-sky-400 transition text-xs sm:text-sm"
              >
                <Mail size={16} className="sm:w-4.5 sm:h-4.5 flex-shrink-0" />
                <span className="truncate">support@acmeglobal.com</span>
              </a>
              <a
                href="tel:+12025550123"
                className="flex items-center gap-2 text-gray-400 hover:text-sky-400 transition text-xs sm:text-sm"
              >
                <Phone size={16} className="sm:w-4.5 sm:h-4.5 flex-shrink-0" />
                <span className="truncate">+1 (202) 555-0123</span>
              </a>
              <div className="flex items-center gap-2 text-gray-400 text-xs sm:text-sm">
                <MapPin size={16} className="sm:w-4.5 sm:h-4.5 flex-shrink-0" />
                <span className="truncate">San Francisco, CA</span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 pt-6 sm:pt-8"></div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4 text-gray-400 text-xs sm:text-sm text-center sm:text-left">
          <p>&copy; {currentYear} Acme Global. All rights reserved.</p>
          <p className="hidden sm:block">Designed with care for the future of enterprise.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

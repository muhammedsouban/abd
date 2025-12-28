"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { BookingModal } from "@/components/booking-modal"

const Header = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isBookingOpen, setIsBookingOpen] = useState(false)

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Blog", href: "/blog" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ]

  return (
    <>
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />

      <div className="hidden sm:block bg-slate-900 text-white text-xs sm:text-sm py-2 sm:py-3 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-8">
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-8 w-full sm:w-auto">
            <div className="flex items-center gap-1 sm:gap-2">
              <span className="font-semibold">USA:</span>
              <a href="tel:+12025550123" className="hover:text-sky-400 transition truncate">
                +1 (202) 555-0123
              </a>
            </div>
            <div className="flex items-center gap-1 sm:gap-2">
              <span className="font-semibold">UK:</span>
              <a href="tel:+442071838750" className="hover:text-sky-400 transition truncate">
                +44 (20) 7183 8750
              </a>
            </div>
            <div className="flex items-center gap-1 sm:gap-2">
              <span className="font-semibold">EU:</span>
              <a href="tel:+33142682222" className="hover:text-sky-400 transition truncate">
                +33 (1) 42 68 2222
              </a>
            </div>
          </div>
          <div className="text-sky-400 text-xs sm:text-sm">Available 24/7</div>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 py-2 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 sm:gap-3 group shrink-0">
            <div className="w-8 h-8 bg-navy rounded-full flex items-center justify-center  text-white font-bold text-sm">
              AG
            </div>
            <div className="hidden sm:block">
              <div className="font-bold text-sm sm:text-lg text-slate-900">Acme Global</div>
              {/* <div className="text-xs text-sky-600 font-semibold hidden sm:block">Enterprise Solutions</div> */}
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-3 xl:px-4 py-2 text-sm xl:text-base text-slate-700 font-medium hover:text-sky-600 transition-colors duration-200 relative group"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-sky-600 group-hover:w-full transition-all duration-300"></span>
              </Link>
            ))}
          </nav>

          {/* CTA Button & Mobile Menu */}
          <div className="flex items-center gap-2 sm:gap-4">
            <button
              onClick={() => setIsBookingOpen(true)}
              className="hidden lg:block px-4  py-2 bg-navy text-white font-semibold text-sm xl:text-base rounded hover:shadow-lg hover:shadow-navy/30 transition-all duration-300 transform hover:scale-105"
            >
              Get In Touch
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden bg-white border-t border-gray-200 animate-slide-in-left max-h-96 overflow-y-auto">
            <div className="px-3 sm:px-4 py-3 sm:py-4 space-y-1 sm:space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block px-3 sm:px-4 py-2 text-sm sm:text-base text-slate-700 hover:bg-gray-100 rounded-lg transition"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <button
                onClick={() => {
                  setIsBookingOpen(true)
                  setIsOpen(false)
                }}
                className="w-full px-3 sm:px-4 py-2 bg-navy text-white font-semibold text-sm sm:text-base rounded-lg hover:shadow-lg transition-all duration-300 mt-2 sm:mt-4"
              >
                Book Now
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  )
}

export default Header

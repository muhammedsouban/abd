"use client"

import { useState } from "react"
import { ArrowRight, Star } from "lucide-react"
import { BookingModal } from "@/components/booking-modal"
import { services, testimonials } from "@/lib/mock-data"

export default function ServicesPage() {
  const [isBookingOpen, setIsBookingOpen] = useState(false)

  return (
    <main className="overflow-hidden">
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />

      {/* Services Hero */}
      <section className="relative min-h-screen flex items-center bg-white pt-20">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-10 w-72 h-72 bg-sky-400/10 rounded-full blur-3xl animate-pulse"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-6 w-full relative z-10">
          <div className="text-center space-y-8 animate-fade-in-up">
            <span className="text-sky-600 font-semibold text-sm bg-sky-50 px-4 py-2 rounded-full border border-sky-200 inline-block">
              Professional Services
            </span>

            <h1 className="text-5xl md:text-6xl font-bold text-balance leading-tight text-navy">
              Solutions Tailored to Your <span className="text-sky-600">Business Needs</span>
            </h1>

            <p className="text-xl text-steel leading-relaxed text-balance max-w-2xl mx-auto">
              Comprehensive service offerings designed to deliver measurable results and accelerate your business growth
            </p>

            <button
              onClick={() => setIsBookingOpen(true)}
              className="px-8 py-4 bg-navy text-white font-bold rounded-lg hover:shadow-2xl hover:shadow-navy/30 transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center gap-2"
            >
              Book a Consultation
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 md:py-32 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-navy mb-6">Our Service Offerings</h2>
            <p className="text-xl text-steel max-w-2xl mx-auto">
              Each service is backed by our expertise and commitment to your success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <div
                key={service.id}
                className="group p-8 bg-white border border-gray-200 rounded-xl hover:shadow-2xl hover:border-sky-300 transition-all duration-300 transform hover:-translate-y-2 scroll-fade-in"
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold text-navy mb-3">{service.name}</h3>
                <p className="text-steel leading-relaxed mb-6">{service.description}</p>

                <div className="bg-sky-50 p-4 rounded-lg mb-6 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-steel font-semibold">Duration:</span>
                    <span className="text-navy font-bold">{service.duration}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-steel font-semibold">Price:</span>
                    <span className="text-3xl font-bold text-sky-600">${service.price}</span>
                  </div>
                </div>

                <button
                  onClick={() => setIsBookingOpen(true)}
                  className="w-full px-6 py-3 bg-gradient-to-r from-sky-500 to-sky-600 text-white font-bold rounded-lg hover:shadow-lg transition-all duration-300 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-2"
                >
                  Book Now
                  <ArrowRight size={18} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 md:py-32 px-4 md:px-6 bg-navy text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">What Our Clients Say</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Real results from real clients who trust Acme Global for their business transformation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div
                key={testimonial.id}
                className="p-8 bg-white/10 rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300 scroll-fade-in"
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={20} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                <p className="text-lg leading-relaxed mb-6 text-gray-100">"{testimonial.content}"</p>

                <div className="border-t border-white/20 pt-4">
                  <p className="font-bold text-white">{testimonial.name}</p>
                  <p className="text-sm text-gray-300">{testimonial.role}</p>
                  <p className="text-sm text-gray-400">{testimonial.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 px-4 md:px-6 bg-navy">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Let's discuss which services are right for your organization
          </p>
          <button
            onClick={() => setIsBookingOpen(true)}
            className="px-10 py-4 bg-sky-500 hover:bg-sky-600 text-white font-bold rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-sky-500/50"
          >
            Schedule Your Consultation Today
          </button>
        </div>
      </section>
    </main>
  )
}

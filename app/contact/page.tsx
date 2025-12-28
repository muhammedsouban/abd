"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { Mail, Phone, MapPin, Send, MessageCircle } from "lucide-react"

export default function ContactPage() {
  const observerRef = useRef<IntersectionObserver | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    subject: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible")
          }
        })
      },
      { threshold: 0.1 },
    )

    document.querySelectorAll(".scroll-fade-in").forEach((el) => {
      observerRef.current?.observe(el)
    })

    return () => observerRef.current?.disconnect()
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Contact form submitted:", formData)

    // Store in localStorage for mock data
    const contacts = JSON.parse(localStorage.getItem("contacts") || "[]")
    contacts.push({
      ...formData,
      id: Date.now(),
      createdAt: new Date().toISOString(),
    })
    localStorage.setItem("contacts", JSON.stringify(contacts))

    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        name: "",
        email: "",
        company: "",
        subject: "",
        message: "",
      })
    }, 3000)
  }

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="py-20 md:py-32 px-4 md:px-6 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-navy mb-6 text-balance animate-fade-in-up">
            Get In Touch With Us
          </h1>
          <p className="text-xl text-steel max-w-2xl mx-auto text-balance">
            Have questions? Our team is here to help. Reach out to us using any of the methods below.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 md:py-32 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div className="space-y-12 scroll-fade-in">
              <div>
                <h2 className="text-4xl font-bold text-navy mb-8">Contact Information</h2>
                <p className="text-lg text-steel mb-8">
                  Reach out to us through any of the channels below. We typically respond within 24 hours.
                </p>
              </div>

              <div className="space-y-6">
                {[
                  {
                    icon: <MessageCircle size={32} />,
                    title: "WhatsApp",
                    content: "+1 (202) 555-0123",
                    subtext: "Quick responses",
                    link: "https://wa.me/12025550123?text=Hi%21%20I%27m%20interested%20in%20learning%20more%20about%20Acme%20Global.",
                    isExternal: true,
                  },
                  {
                    icon: <Phone size={32} />,
                    title: "Phone",
                    content: "+1 (202) 555-0123",
                    subtext: "Available 24/7",
                    link: "tel:+12025550123",
                  },
                  {
                    icon: <Mail size={32} />,
                    title: "Email",
                    content: "support@acmeglobal.com",
                    subtext: "Response within 24 hours",
                    link: "mailto:support@acmeglobal.com",
                  },
                  {
                    icon: <MapPin size={32} />,
                    title: "Office",
                    content: "San Francisco, CA",
                    subtext: "Headquarters",
                  },
                ].map((item, idx) => (
                  <a
                    key={idx}
                    href={item.link}
                    target={item.isExternal ? "_blank" : undefined}
                    rel={item.isExternal ? "noopener noreferrer" : undefined}
                    className="flex gap-4 group cursor-pointer hover:transform hover:translate-x-2 transition-all duration-300"
                  >
                    <div className="w-12 h-12 rounded-lg bg-sky-100 text-sky-600 flex items-center justify-center flex-shrink-0 group-hover:bg-sky-600 group-hover:text-white transition-all duration-300">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-navy text-lg group-hover:text-sky-600 transition">{item.title}</h3>
                      <p className="text-steel font-semibold">{item.content}</p>
                      <p className="text-steel text-sm">{item.subtext}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <div className="scroll-fade-in">
              <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-lg">
                {submitted ? (
                  <div className="text-center py-12">
                    <div className="inline-block mb-4 p-3 bg-green-100 rounded-full">
                      <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold text-navy mb-2">Message Sent!</h3>
                    <p className="text-steel">Thank you for reaching out. We'll get back to you shortly.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-sm font-semibold text-navy mb-2">Name</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your name"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 transition"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-navy mb-2">Email</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="your@email.com"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 transition"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-navy mb-2">Company</label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Your company"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 transition"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-navy mb-2">Subject</label>
                      <input
                        type="text"
                        required
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        placeholder="How can we help?"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 transition"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-navy mb-2">Message</label>
                      <textarea
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell us more..."
                        rows={5}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 transition resize-none"
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="w-full px-6 py-3 bg-gradient-to-r from-navy to-navy-light text-white font-bold rounded-lg hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group"
                    >
                      Send Message
                      <Send size={20} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Offices */}
      <section className="py-20 md:py-32 px-4 md:px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-navy mb-16 text-center scroll-fade-in">Global Offices</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { city: "San Francisco", country: "USA", phone: "+1 (202) 555-0123" },
              { city: "London", country: "United Kingdom", phone: "+44 (20) 7183 8750" },
              { city: "Berlin", country: "Germany", phone: "+49 (30) 123 4567" },
            ].map((office, idx) => (
              <div
                key={idx}
                className="scroll-fade-in text-center p-8 bg-white rounded-xl border border-gray-200 hover:shadow-lg hover:border-sky-300 transition-all duration-300 transform hover:-translate-y-2"
              >
                <h3 className="text-2xl font-bold text-navy mb-2">{office.city}</h3>
                <p className="text-steel mb-4">{office.country}</p>
                <a href={`tel:${office.phone}`} className="text-sky-600 font-semibold hover:text-sky-700 transition">
                  {office.phone}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WhatsApp CTA Section */}
      <section className="py-20 md:py-32 px-4 md:px-6 bg-green-50 border-t-4 border-green-500">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block mb-4 p-3 bg-green-100 rounded-full">
            <MessageCircle size={32} className="text-green-600" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-navy mb-6">Chat with us on WhatsApp</h2>
          <p className="text-xl text-steel mb-8 max-w-2xl mx-auto">
            Get instant support and quick responses. Available 24/7 for your convenience.
          </p>
          <a
            href="https://wa.me/12025550123?text=Hi%21%20I%27m%20interested%20in%20learning%20more%20about%20Acme%20Global."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-green-500 hover:bg-green-600 text-white font-bold rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-green-500/50"
          >
            <MessageCircle size={24} />
            Start Conversation
          </a>
        </div>
      </section>
    </main>
  )
}

"use client"

import { useEffect, useRef } from "react"
import { Award, Users, Zap } from "lucide-react"

export default function AboutPage() {
  const observerRef = useRef<IntersectionObserver | null>(null)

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

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center bg-white pt-20">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-10 w-72 h-72 bg-sky-400/10 rounded-full blur-3xl animate-pulse"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-6 w-full relative z-10">
          <div className="space-y-8 max-w-3xl animate-fade-in-up">
            <h1 className="text-5xl md:text-6xl font-bold text-navy text-balance">
              Pioneering Digital Innovation Since 2010
            </h1>
            <p className="text-2xl text-steel leading-relaxed text-balance">
              Acme Global has been at the forefront of digital transformation, helping enterprises worldwide embrace
              innovation and drive sustainable growth.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 md:py-32 px-4 md:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="scroll-fade-in space-y-6">
              <h2 className="text-4xl font-bold text-navy">Our Mission</h2>
              <p className="text-lg text-steel leading-relaxed">
                To empower organizations globally with innovative, scalable, and secure enterprise solutions that drive
                digital transformation and create lasting business value.
              </p>
              <p className="text-lg text-steel leading-relaxed">
                We believe in simplifying complexity, enabling our clients to focus on what matters most while we handle
                the infrastructure and technical excellence.
              </p>
            </div>

            <div className="scroll-fade-in space-y-6">
              <h2 className="text-4xl font-bold text-navy">Our Vision</h2>
              <p className="text-lg text-steel leading-relaxed">
                To be the most trusted partner in enterprise digital transformation, recognized for our commitment to
                excellence, innovation, and customer success.
              </p>
              <p className="text-lg text-steel leading-relaxed">
                We envision a future where organizations of all sizes can leverage world-class technology and expertise
                to unlock their full potential.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-32 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-navy mb-16 text-center scroll-fade-in">Our Core Values</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Award size={40} />,
                title: "Excellence",
                desc: "Unwavering commitment to quality in everything we do, from product development to customer service.",
              },
              {
                icon: <Users size={40} />,
                title: "Customer-First",
                desc: "Your success is our success. We prioritize understanding and exceeding your unique business needs.",
              },
              {
                icon: <Zap size={40} />,
                title: "Innovation",
                desc: "Continuous exploration of emerging technologies and methodologies to deliver cutting-edge solutions.",
              },
            ].map((value, idx) => (
              <div
                key={idx}
                className="scroll-fade-in p-8 border border-gray-200 rounded-xl text-center hover:shadow-xl transition-all duration-300"
              >
                <div className="flex justify-center mb-4 text-sky-600">{value.icon}</div>
                <h3 className="text-2xl font-bold text-navy mb-4">{value.title}</h3>
                <p className="text-steel leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Stats */}
      <section className="py-20 md:py-32 px-4 md:px-6 bg-navy text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "14+", label: "Years of Excellence" },
              { number: "500+", label: "Team Members" },
              { number: "10K+", label: "Happy Clients" },
              { number: "50+", label: "Industry Awards" },
            ].map((stat, idx) => (
              <div key={idx} className="scroll-fade-in">
                <div className="text-4xl md:text-5xl font-bold text-sky-300 mb-2">{stat.number}</div>
                <div className="text-gray-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 md:py-32 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-navy mb-16 text-center scroll-fade-in">Leadership Team</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Mitchell",
                role: "Chief Executive Officer",
                bio: "20+ years in enterprise software with a vision to democratize digital transformation.",
              },
              {
                name: "James Chen",
                role: "Chief Technology Officer",
                bio: "Former Google engineer, passionate about building scalable and secure cloud infrastructure.",
              },
              {
                name: "Olivia Rodriguez",
                role: "Chief Operating Officer",
                bio: "Operations excellence expert with background in scaling startups to enterprises.",
              },
            ].map((member, idx) => (
              <div
                key={idx}
                className="scroll-fade-in text-center p-8 bg-white border border-gray-200 rounded-xl hover:shadow-xl transition-all duration-300"
              >
                <div className="w-24 h-24 bg-sky-500 rounded-full mx-auto mb-4"></div>
                <h3 className="text-xl font-bold text-navy mb-2">{member.name}</h3>
                <p className="text-sky-600 font-semibold mb-3">{member.role}</p>
                <p className="text-steel">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

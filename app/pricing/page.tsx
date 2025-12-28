"use client"

import { useEffect, useRef } from "react"
import { Check } from "lucide-react"

export default function PricingPage() {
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
      {/* Hero */}
      <section className="py-20 md:py-32 px-4 md:px-6 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-navy mb-6 text-balance animate-fade-in-up">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-steel max-w-2xl mx-auto text-balance">
            Choose the perfect plan for your organization. All plans include our commitment to excellence and support.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 md:py-32 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-6">
            {[
              {
                name: "Starter",
                price: "$299",
                period: "per month",
                description: "Perfect for growing businesses",
                features: [
                  "Up to 100 users",
                  "5 GB storage",
                  "Basic analytics",
                  "Email support",
                  "Core integrations",
                  "99.9% uptime SLA",
                ],
                cta: "Start Free Trial",
                highlight: false,
              },
              {
                name: "Professional",
                price: "$999",
                period: "per month",
                description: "For scaling enterprises",
                features: [
                  "Up to 1000 users",
                  "500 GB storage",
                  "Advanced analytics",
                  "Priority support",
                  "100+ integrations",
                  "99.99% uptime SLA",
                  "Custom workflows",
                  "Role-based access control",
                ],
                cta: "Start Free Trial",
                highlight: true,
              },
              {
                name: "Enterprise",
                price: "Custom",
                period: "contact sales",
                description: "For large organizations",
                features: [
                  "Unlimited users",
                  "Unlimited storage",
                  "Custom analytics",
                  "24/7 dedicated support",
                  "Custom integrations",
                  "99.999% uptime SLA",
                  "Advanced security",
                  "Compliance frameworks",
                ],
                cta: "Schedule Demo",
                highlight: false,
              },
            ].map((plan, idx) => (
              <div
                key={idx}
                className={`scroll-fade-in rounded-xl transition-all duration-300 ${
                  plan.highlight
                    ? "md:scale-105 border-2 border-sky-500 bg-white shadow-2xl"
                    : "border border-gray-200 bg-white hover:shadow-xl"
                }`}
              >
                {plan.highlight && (
                  <div className="bg-sky-500 text-white py-2 px-4 text-center font-bold text-sm">Most Popular</div>
                )}

                <div className="p-8">
                  <h3 className="text-2xl font-bold text-navy mb-2">{plan.name}</h3>
                  <p className="text-steel text-sm mb-6">{plan.description}</p>

                  <div className="mb-6">
                    <span className="text-4xl font-bold text-navy">{plan.price}</span>
                    <span className="text-steel ml-2 text-sm">{plan.period}</span>
                  </div>

                  <button
                    className={`w-full py-3 px-4 rounded-lg font-bold transition-all duration-300 mb-8 ${
                      plan.highlight
                        ? "bg-sky-500 text-white hover:shadow-lg hover:scale-105"
                        : "border-2 border-navy text-navy hover:bg-navy/5"
                    }`}
                  >
                    {plan.cta}
                  </button>

                  <div className="space-y-4">
                    {plan.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-3">
                        <Check size={20} className="text-sky-500 flex-shrink-0 mt-0.5" />
                        <span className="text-steel">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-32 px-4 md:px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-navy mb-16 text-center scroll-fade-in">Frequently Asked Questions</h2>

          <div className="space-y-4">
            {[
              {
                q: "Can I change plans anytime?",
                a: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect at your next billing cycle.",
              },
              {
                q: "Is there a free trial?",
                a: "All plans come with a 14-day free trial. No credit card required to get started.",
              },
              {
                q: "What payment methods do you accept?",
                a: "We accept all major credit cards, wire transfers, and ACH payments. Enterprise customers can arrange custom payment terms.",
              },
              {
                q: "Do you offer discounts for annual billing?",
                a: "Yes! Annual billing plans receive a 20% discount compared to monthly billing.",
              },
            ].map((item, idx) => (
              <div key={idx} className="scroll-fade-in bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-bold text-navy mb-2">{item.q}</h3>
                <p className="text-steel">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

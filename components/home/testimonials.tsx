"use client"

import Image from "next/image"

const testimonials = [
    {
        name: "Sophia R.",
        role: "Spain",
        text:
            "Obtaining permanent residency seemed like a complicated task. VisaFast Consulting guided me seamlessly through the process.",
    },
    {
        name: "David W.",
        role: "Australia",
        text:
            "As a business owner, I needed to expand overseas. VisaFast Consulting made it super easy and transparent.",
    },
    {
        name: "Daniel K.",
        role: "Australia",
        text:
            "From my first call to final visa approval, the experience was flawless and stress-free.",
    },
]

// duplicate items for seamless loop
const loopItems = [...testimonials, ...testimonials]

export function Testimonials() {
    return (
        <section className="relative py-20 bg-gradient-to-b from-gray-50 to-gray-100 overflow-hidden">
            <div className="absolute inset-0 opacity-10 bg-[url('/patterns/bg-lines.svg')] bg-cover" />

            <div className="relative max-w-7xl mx-auto px-4">
                <h2 className="text-center text-2xl md:text-3xl font-semibold mb-14">
                    What Our Clients About Visafast?
                </h2>

                {/* MARQUEE */}
                <div className="overflow-hidden">
                    <div className="flex w-max animate-testimonial-marquee">
                        {loopItems.map((item, i) => (
                            <div
                                key={i}
                                className="w-[90vw] sm:w-[420px] md:w-[380px] px-4 shrink-0"
                            >
                                <div className="bg-white rounded-xl p-6 shadow-md h-full">
                                    <p className="text-sm text-gray-600 leading-relaxed mb-6">
                                        “{item.text}”
                                    </p>

                                    <div className="flex items-center gap-3">
                                        <div className="relative w-10 h-10 rounded-full overflow-hidden bg-gray-200">
                                            <Image
                                                src="/avatar-placeholder.png"
                                                alt="client"
                                                fill
                                                className="object-cover"
                                            />
                                        </div>

                                        <div>
                                            <p className="text-sm font-semibold">{item.name}</p>
                                            <p className="text-xs text-gray-500">{item.role}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

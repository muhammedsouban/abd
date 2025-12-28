"use client"
import { motion } from "framer-motion"

export default function Hero() {
    return (
        <section className="relative bg-[#f7f7fb] overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10">

                <motion.div
                    initial={{ x: -50, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.6 }}
                >
                    <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                        Unlock Global Opportunities with
                        <span className="text-[#6f72a8]"> Expert Visa</span>
                    </h1>
                    <p className="mt-4 text-gray-600">
                        Navigating visa complexities made seamless.
                    </p>
                    <button className="mt-6 px-6 py-3 bg-[#1c1f4a] text-white rounded-lg">
                        Schedule A Consultation
                    </button>
                </motion.div>

                <motion.img
                    src="/hero-image.png"
                    alt=""
                    initial={{ scale: 0.9, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    className="rounded-xl shadow-lg"
                />
            </div>
        </section>
    )
}

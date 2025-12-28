"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import Image from "next/image"

export function Hero() {
    return (
        <section className="relative flex items-center bg-white pt-12 md:pt-20 px-3 sm:px-4 md:px-6 overflow-hidden">
            {/* Background blobs */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute right-5 sm:top-20 sm:right-10 w-40 sm:w-72 h-40 sm:h-72 bg-sky-400/10 rounded-full blur-3xl animate-pulse" />
                <div
                    className="absolute -bottom-10 -left-5 sm:bottom-20 sm:left-10 w-48 sm:w-96 h-48 sm:h-96 bg-navy/5 rounded-full blur-3xl animate-pulse"
                    style={{ animationDelay: "1s" }}
                />
            </div>

            <div className="max-w-7xl mx-auto w-full relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-center">
                    {/* LEFT CONTENT */}
                    <motion.div
                        initial={{ x: -40, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                            Unlock Global Opportunities with
                            <span className="text-[#6f72a8]">
                                {" "}
                                Expert Visa Consulting Services
                            </span>
                        </h1>

                        <p className="mt-4 text-muted-foreground max-w-xl">
                            Navigating Visa Complexities for a Seamless Journey Abroad.
                            Visa Consulting website is crucial to engage visitors and
                            convey the value your services offer.
                        </p>

                        <Button className="mt-6 bg-[#1c1f4a]">
                            Schedule A Consultation
                        </Button>
                    </motion.div>

                    {/* RIGHT IMAGE (DESKTOP ONLY) */}
                    <motion.div
                        initial={{ x: 40, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="relative hidden lg:block h-105"
                    >
                        <div className="absolute inset-0 rounded-2xl bg-white shadow-xl border border-sky-200/50 overflow-hidden">
                            <Image
                                src="/banner.jpg"
                                alt="Visa Consulting"
                                fill
                                priority
                                className="object-cover"
                            />
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

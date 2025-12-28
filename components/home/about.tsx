"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

export function About() {
    return (
        <section className="relative flex items-center bg-white  px-3 sm:px-4 md:px-6">

            {/* Decorative dots */}
            <img
                src="/vectors/dots.svg"
                className="absolute left-10 top-10 w-20 opacity-60 pointer-events-none"
                alt=""
            />

            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center relative z-10">

                {/* LEFT IMAGE */}
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="relative"
                >
                    <div className="rounded-xl overflow-hidden shadow-lg">
                        <Image
                            src="/about.jpg"
                            alt="Visa consulting"
                            width={600}
                            height={600}
                            className="object-cover "
                        />
                    </div>
                </motion.div>

                {/* RIGHT CONTENT */}
                <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <p className="text-sm text-muted-foreground mb-2">
                        About VisaFast
                    </p>

                    <h2 className="text-3xl md:text-4xl font-bold leading-tight">
                        Welcome to Visa Consulting, Where Your Global Journey Begins
                        <span className="text-[#6f72a8]"> VisaFast</span>
                    </h2>

                    <p className="mt-4 text-muted-foreground leading-relaxed">
                        At Visa Consulting, we understand that embarking on a journey to a
                        new country is a significant step. Our mission is to be your trusted
                        partner, guiding you through the complex world of visa applications
                        and immigration processes with expertise, transparency, and
                        unwavering support.
                    </p>

                    {/* CTA + Rating */}
                    <div className="mt-6 flex flex-wrap items-center gap-6">
                        <Button className="bg-[#1c1f4a]">
                            Learn More
                        </Button>

                        <div className="flex items-center gap-2 text-sm">
                            <Image src="/google.png" alt="Google" width={18} height={18} />
                            <div>
                                <div>
                                    <span className="font-medium">5.0</span>
                                    <span className="text-yellow-500">★★★★★</span>
                                </div>
                                <span className="text-muted-foreground">
                                    Rated 5.0 from 1,500 reviews
                                </span>
                            </div>
                        </div>
                    </div>
                </motion.div>

            </div>
        </section>
    )
}

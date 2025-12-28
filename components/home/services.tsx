import Image from "next/image"
import { ArrowRight } from "lucide-react"

const services = [
    {
        title: "Student Visa",
        description:
            "Guidance for students planning to study abroad with complete visa assistance.",
        image: "/student-visa.jpg",
        highlight: false,

    },
    {
        title: "Work Visa",
        description:
            "Tailored support for professionals seeking overseas job opportunities.",
        image: "/visa-1.jpg",
        highlight: true,
    },
    {
        title: "Business Visa",
        description:
            "Smooth visa processing for entrepreneurs expanding internationally.",
        image: "/visa-2.jpg",
        highlight: false,
    },
]

export function Services() {
    return (
        <section className="py-16 bg-gray-100">
            <div className="max-w-7xl mx-auto px-4">
                {/* Heading */}
                <p className="text-sm text-center text-muted-foreground mb-2">
                    About VisaFast
                </p>
                <h2 className="text-center text-2xl md:text-3xl font-semibold mb-12">
                    Provide Short Descriptions for Each Service, Outlining
                    <br />
                    the Benefits and Who They’re Suitable for.
                </h2>

                {/* Cards */}
                <div className="grid gap-8 md:grid-cols-3">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className={`rounded-2xl overflow-hidden shadow-md transition hover:shadow-xl ${service.highlight
                                ? "bg-navy text-white scale-105"
                                : "bg-white"
                                }`}
                        >
                            <div className="relative h-48">
                                <Image
                                    src={service.image}
                                    alt={service.title}
                                    fill
                                    className="object-cover"
                                />
                            </div>

                            <div className="p-6">
                                <h3 className="text-xl font-semibold mb-3">
                                    {service.title}
                                </h3>

                                <p
                                    className={`text-sm mb-6 ${service.highlight ? "text-indigo-100" : "text-gray-600"
                                        }`}
                                >
                                    {service.description}
                                </p>

                                <button
                                    className={`inline-flex items-center gap-2 text-sm font-medium ${service.highlight
                                        ? "text-white"
                                        : "text-navy"
                                        }`}
                                >
                                    Read More
                                    <ArrowRight size={16} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom Button */}
                <div className="flex justify-center mt-12">
                    <button className="px-6 py-3 rounded-full bg-navy text-white font-medium hover:bg-indigo-700 transition">
                        View All Services
                    </button>
                </div>
            </div>
        </section>
    )
}


import Home from "@/components/home"

const HomePage = () => {
  return (
    // <main className="overflow-hidden">

    //   <div className="w-full mx-auto grid grid-cols-1 md:grid-cols-5 mt-5 overflow-hidden shadow-lg">
    //     <div className="md:col-span-3 bg-[#6f72a8] text-white grid grid-cols-1 sm:grid-cols-3 text-center py-8">

    //       <div className="flex flex-col gap-1">
    //         <h2 className="text-3xl font-bold">650+</h2>
    //         <p className="text-sm opacity-90">We Have Worked<br />With Clients</p>
    //       </div>

    //       <div className="flex flex-col gap-1">
    //         <h2 className="text-3xl font-bold">99%</h2>
    //         <p className="text-sm opacity-90">Successful Visa<br />Process Rate</p>
    //       </div>

    //       <div className="flex flex-col gap-1">
    //         <h2 className="text-3xl font-bold">48hrs</h2>
    //         <p className="text-sm opacity-90">Application<br />Approval Time</p>
    //       </div>

    //     </div>

    //     <div className="md:col-span-2 bg-[#1c1f4a] text-white p-6 flex flex-col justify-center">
    //       <h3 className="text-lg font-semibold mb-2">
    //         Visa & Immigration Services
    //       </h3>
    //       <p className="text-sm opacity-80 leading-relaxed">
    //         Visa requirements can vary widely based on the country
    //         you’re applying to, so always consult official government
    //         sources.
    //       </p>
    //     </div>
    //   </div>

    //   <section id="services" className="py-12 sm:py-16 md:py-20 lg:py-32 px-3 sm:px-4 md:px-6">
    //     <div className="max-w-7xl mx-auto">
    //       <div className="text-center mb-8 sm:mb-12 md:mb-16 scroll-fade-in">
    //         <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-navy mb-3 sm:mb-4 md:mb-6 text-balance">
    //           Our Core Services
    //         </h2>
    //         <p className="text-base sm:text-lg md:text-xl text-steel max-w-2xl mx-auto text-balance">
    //           Comprehensive solutions tailored to meet your unique business challenges and opportunities
    //         </p>
    //       </div>

    //       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
    //         {[
    //           {
    //             icon: <Globe size={28} className="sm:w-8 sm:h-8" />,
    //             title: "Global Infrastructure",
    //             desc: "Distributed cloud infrastructure with presence in 150+ countries ensuring optimal performance worldwide.",
    //           },
    //           {
    //             icon: <Zap size={28} className="sm:w-8 sm:h-8" />,
    //             title: "Lightning Fast Performance",
    //             desc: "Industry-leading response times with advanced caching and optimization strategies for maximum speed.",
    //           },
    //           {
    //             icon: <Shield size={28} className="sm:w-8 sm:h-8" />,
    //             title: "Enterprise Security",
    //             desc: "Multi-layer security architecture with encryption, compliance frameworks, and 24/7 monitoring.",
    //           },
    //           {
    //             icon: <Trending size={28} className="sm:w-8 sm:h-8" />,
    //             title: "Analytics & Insights",
    //             desc: "Real-time analytics dashboard providing actionable insights to drive data-informed decisions.",
    //           },
    //           {
    //             icon: <CheckCircle size={28} className="sm:w-8 sm:h-8" />,
    //             title: "Seamless Integration",
    //             desc: "Easy integration with existing systems through robust APIs and comprehensive documentation.",
    //           },
    //           {
    //             icon: <ArrowRight size={28} className="sm:w-8 sm:h-8" />,
    //             title: "24/7 Support",
    //             desc: "Dedicated support team available round-the-clock to assist with any challenges or questions.",
    //           },
    //         ].map((service, idx) => (
    //           <div
    //             key={idx}
    //             className="scroll-fade-in group p-6 sm:p-8 bg-white border border-gray-200 rounded-xl hover:shadow-2xl hover:border-sky-300 transition-all duration-300 transform hover:-translate-y-2"
    //             style={{ transitionDelay: `${idx * 100}ms` }}
    //           >
    //             <div className="w-12 sm:w-14 h-12 sm:h-14 bg-sky-100 rounded-lg flex items-center justify-center text-sky-600 mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
    //               {service.icon}
    //             </div>
    //             <h3 className="text-lg sm:text-xl font-bold text-navy mb-2 sm:mb-3">{service.title}</h3>
    //             <p className="text-sm sm:text-base text-steel leading-relaxed">{service.desc}</p>
    //             <div className="mt-3 sm:mt-4 flex items-center text-sky-600 font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
    //               Learn more <ArrowRight size={14} className="sm:w-4 sm:h-4 ml-2" />
    //             </div>
    //           </div>
    //         ))}
    //       </div>
    //     </div>
    //   </section>

    //   {/* Stats Section */}
    //   <section className="py-12 sm:py-16 md:py-20 lg:py-32 px-3 sm:px-4 md:px-6 bg-navy text-white">
    //     <div className="max-w-7xl mx-auto">
    //       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-center">
    //         {[
    //           { number: "10K+", label: "Enterprise Clients" },
    //           { number: "150+", label: "Countries Served" },
    //           { number: "99.9%", label: "Uptime Guarantee" },
    //           { number: "24/7", label: "Customer Support" },
    //         ].map((stat, idx) => (
    //           <div key={idx} className="scroll-fade-in space-y-1 sm:space-y-2">
    //             <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-sky-300">{stat.number}</div>
    //             <div className="text-xs sm:text-sm md:text-base text-gray-300">{stat.label}</div>
    //           </div>
    //         ))}
    //       </div>
    //     </div>
    //   </section>

    //   {/* Features Section */}
    //   <section className="py-12 sm:py-16 md:py-20 lg:py-32 px-3 sm:px-4 md:px-6">
    //     <div className="max-w-7xl mx-auto">
    //       <div className="text-center mb-8 sm:mb-12 md:mb-16 scroll-fade-in">
    //         <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-navy mb-4 sm:mb-6 text-balance">
    //           Why Choose Acme Global?
    //         </h2>
    //       </div>

    //       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center">
    //         <div className="space-y-4 sm:space-y-6 scroll-fade-in">
    //           {[
    //             "Advanced AI-powered analytics for predictive insights",
    //             "Automated workflows to reduce operational overhead",
    //             "Seamless multi-vendor integration capabilities",
    //             "Custom compliance and regulatory frameworks",
    //             "Real-time collaboration tools for distributed teams",
    //             "Continuous security updates and threat monitoring",
    //           ].map((feature, idx) => (
    //             <div key={idx} className="flex items-start gap-3 sm:gap-4">
    //               <div className="w-6 sm:w-8 h-6 sm:h-8 rounded-full bg-sky-600 flex items-center justify-center text-white flex-shrink-0 mt-0.5 sm:mt-1 text-sm">
    //                 ✓
    //               </div>
    //               <p className="text-sm sm:text-base md:text-lg text-steel leading-relaxed">{feature}</p>
    //             </div>
    //           ))}
    //         </div>

    //         <div className="scroll-fade-in relative h-64 sm:h-80 md:h-96 lg:h-[500px]">
    //           <div className="absolute inset-0 bg-sky-100 rounded-2xl border border-sky-200"></div>
    //           <div className="absolute inset-4 bg-white rounded-xl shadow-xl p-4 sm:p-6 flex flex-col gap-3 sm:gap-4">
    //             <div className="flex gap-2">
    //               <div className="w-2 sm:w-3 h-2 sm:h-3 rounded-full bg-red-400"></div>
    //               <div className="w-2 sm:w-3 h-2 sm:h-3 rounded-full bg-yellow-400"></div>
    //               <div className="w-2 sm:w-3 h-2 sm:h-3 rounded-full bg-green-400"></div>
    //             </div>
    //             <div className="flex-1 space-y-2 sm:space-y-3">
    //               <div className="h-3 sm:h-4 w-3/4 bg-navy rounded"></div>
    //               <div className="h-2 sm:h-3 w-full bg-gray-200 rounded"></div>
    //               <div className="h-2 sm:h-3 w-5/6 bg-gray-200 rounded"></div>
    //             </div>
    //           </div>
    //         </div>
    //       </div>
    //     </div>
    //   </section>

    //   {/* CTA Section */}
    //   <section className="py-12 sm:py-16 md:py-20 lg:py-32 px-3 sm:px-4 md:px-6 bg-navy">
    //     <div className="max-w-4xl mx-auto text-center scroll-fade-in">
    //       <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6 text-balance">
    //         Ready to Transform Your Business?
    //       </h2>
    //       <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-6 sm:mb-8 text-balance">
    //         Join thousands of enterprises worldwide that trust Acme Global for their digital transformation journey.
    //       </p>
    //       <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
    //         <button className="px-8 sm:px-10 py-3 sm:py-4 bg-sky-500 hover:bg-sky-600 text-white font-bold text-sm sm:text-base rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-sky-500/50">
    //           Start Free Trial
    //         </button>
    //         <button className="px-8 sm:px-10 py-3 sm:py-4 border-2 border-white text-white font-bold text-sm sm:text-base rounded-lg hover:bg-white/10 transition-all duration-300">
    //           Schedule Demo
    //         </button>
    //       </div>
    //     </div>
    //   </section>
    // </main>
    <Home />
  )
}

export default HomePage

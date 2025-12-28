import { Hero } from "@/components/home/hero"
import { StatsBar } from "@/components/home/stats-bar"
import { Services } from "@/components/home/services"
import { Countries } from "@/components/home/countries"
import { Team } from "@/components/home/team"
import { Testimonials } from "@/components/home/testimonials"
import { About } from "./about"

export default function Home() {
    return (
        <main className="flex flex-col gap-20 md:gap-32 pb-16 md:pb-24">
            <Hero />
            <StatsBar />
            <About />
            <Services />
            <Countries />
            <Testimonials />
        </main>
    )
}

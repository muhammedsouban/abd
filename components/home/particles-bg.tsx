"use client"
import Particles from "react-tsparticles"
import { loadSlim } from "tsparticles-slim"

export function ParticlesBg() {
    const init = async (engine: any) => {
        await loadSlim(engine)
    }

    return (
        <Particles
            init={init}
            className="absolute inset-0 -z-10"
            options={{
                background: { color: "transparent" },
                particles: {
                    number: { value: 30 },
                    color: { value: "#6f72a8" },
                    opacity: { value: 0.3 },
                    size: { value: 2 },
                    move: { enable: true, speed: 0.5 },
                },
            }}
        />
    )
}

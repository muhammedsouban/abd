import { Card } from "@/components/ui/card"
import Image from "next/image"

export function Countries() {
    const countries = ["USA", "Canada", "UK", "Australia", "Germany", "India"]

    return (
        <div className="max-w-7xl mx-auto px-6">
            <p className="text-sm text-center text-muted-foreground mb-2">
                Countries We Offer
            </p>
            {/* 
            <h2 className="text-3xl md:text-4xl font-bold leading-tight">
                Visa Consulting Offers a Range of Services and Expertise to help Business.
            </h2> */}

            <h2 className="text-center text-2xl md:text-3xl font-semibold mb-12">
                Visa Consulting Offers a Range of Services and
                <br />
                Expertise to help Business.
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                {countries.map((c) => (
                    <Card key={c} className="p-4">
                        <div className="flex items-center gap-2">

                            <Image src={`/flags/${c}.png`} alt={c} height={30}
                                width={30} />
                            <p className=" text-sm font-semibold">{c}</p>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    )
}

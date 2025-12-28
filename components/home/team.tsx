import { Avatar, AvatarImage } from "@/components/ui/avatar"

export function Team() {
    return (
        <div className="max-w-7xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold mb-10">
                Your Trusted Partners
            </h2>

            <div className="grid md:grid-cols-4 gap-8">
                {[1, 2, 3, 4].map((i) => (
                    <div key={i}>
                        <Avatar className="mx-auto h-20 w-20">
                            <AvatarImage src={`/team/${i}.jpg`} />
                        </Avatar>
                        <h4 className="mt-4 font-semibold">Expert Consultant</h4>
                        <p className="text-sm text-muted-foreground">Visa Specialist</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

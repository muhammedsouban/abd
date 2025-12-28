export function StatsBar() {
    return (
        <div className="grid md:grid-cols-5 overflow-hidden shadow-lg">

            <div className="md:col-span-3 bg-[#6f72a8] text-white grid sm:grid-cols-3 text-center py-8">
                {[
                    ["650+", "We Have Worked With Clients"],
                    ["99%", "Successful Visa Process Rate"],
                    ["48hrs", "Application Approval Time"],
                ].map(([v, t]) => (
                    <div key={v}>
                        <h3 className="text-3xl font-bold">{v}</h3>
                        <p className="text-sm opacity-80">{t}</p>
                    </div>
                ))}
            </div>

            <div className="md:col-span-2 bg-[#1c1f4a] text-white p-6 flex flex-col justify-center">
                <h4 className="font-semibold text-lg">Visa & Immigration Services</h4>
                <p className="text-sm opacity-80 mt-2">
                    Always consult official government sources.
                </p>
            </div>

        </div>
    )
}

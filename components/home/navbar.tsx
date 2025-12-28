import { Button } from "@/components/ui/button"

export function Navbar() {
    return (
        <header className="sticky top-0 z-50 bg-white border-b">
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                <h1 className="font-bold text-xl">VisaFast</h1>

                <nav className="hidden md:flex gap-6 text-sm">
                    <a href="#">Home</a>
                    <a href="#">Pages</a>
                    <a href="#">Coaching</a>
                    <a href="#">Visa</a>
                    <a href="#">Contact</a>
                </nav>

                <Button className="bg-[#1c1f4a]">Get In Touch</Button>
            </div>
        </header>
    )
}

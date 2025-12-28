import Link from "next/link"
import { ArrowRight } from "lucide-react"

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4 md:px-6 bg-white">
      <div className="text-center max-w-2xl animate-fade-in-up">
        <div className="mb-8">
          <h1 className="text-8xl md:text-9xl font-bold text-navy">404</h1>
        </div>

        <h2 className="text-4xl md:text-5xl font-bold text-navy mb-4">Page Not Found</h2>
        <p className="text-xl text-steel mb-8">
          The page you're looking for doesn't exist. Let's get you back on track.
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-2 px-8 py-4 bg-navy text-white font-bold rounded-lg hover:shadow-2xl hover:shadow-navy/30 transition-all duration-300 transform hover:scale-105"
        >
          Back to Home
          <ArrowRight size={20} />
        </Link>
      </div>
    </main>
  )
}

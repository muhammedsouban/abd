"use client"

import { useState } from "react"
import Link from "next/link"
import { Calendar, User, ArrowRight } from "lucide-react"
import { blogPosts } from "@/lib/mock-data"

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("all")

  const categories = ["all", "Cloud", "Strategy", "Security"]
  const filteredPosts =
    selectedCategory === "all" ? blogPosts : blogPosts.filter((post) => post.category === selectedCategory)
  const featuredPosts = blogPosts.filter((post) => post.featured)

  return (
    <main className="overflow-hidden">
      {/* Blog Hero */}
      <section className="relative min-h-[500px] flex items-center bg-white pt-20">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-10 w-72 h-72 bg-sky-400/10 rounded-full blur-3xl animate-pulse"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-6 w-full relative z-10">
          <div className="text-center space-y-8 animate-fade-in-up">
            <span className="text-sky-600 font-semibold text-sm bg-sky-50 px-4 py-2 rounded-full border border-sky-200 inline-block">
              Insights & Industry News
            </span>

            <h1 className="text-5xl md:text-6xl font-bold text-balance leading-tight text-navy">
              Stay Updated with Industry <span className="text-sky-600">Trends & Insights</span>
            </h1>

            <p className="text-xl text-steel leading-relaxed text-balance max-w-2xl mx-auto">
              Expert articles and thought leadership on digital transformation, cloud strategies, and enterprise
              solutions
            </p>
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      {featuredPosts.length > 0 && (
        <section className="py-20 md:py-32 px-4 md:px-6 bg-navy text-white">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-12">Featured Articles</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {featuredPosts.map((post, idx) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group p-8 bg-white/10 rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300 scroll-fade-in"
                  style={{ transitionDelay: `${idx * 100}ms` }}
                >
                  <div className="mb-4 inline-block px-3 py-1 bg-sky-500/30 rounded-full border border-sky-400/50">
                    <span className="text-sm font-semibold text-sky-300">{post.category}</span>
                  </div>

                  <h3 className="text-2xl font-bold mb-3 group-hover:text-sky-300 transition">{post.title}</h3>
                  <p className="text-gray-300 mb-6">{post.excerpt}</p>

                  <div className="flex items-center justify-between pt-6 border-t border-white/20">
                    <div className="flex items-center gap-4 text-sm text-gray-400">
                      <span className="flex items-center gap-1">
                        <User size={16} />
                        {post.author}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar size={16} />
                        {new Date(post.date).toLocaleDateString()}
                      </span>
                    </div>
                    <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Blog Posts with Categories */}
      <section className="py-20 md:py-32 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-3 mb-12 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-semibold transition-all ${
                  selectedCategory === category
                    ? "bg-navy text-white shadow-lg"
                    : "bg-gray-100 text-navy hover:bg-gray-200"
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>

          {/* Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, idx) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-2xl hover:border-sky-300 transition-all duration-300 transform hover:-translate-y-2 scroll-fade-in"
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <div className="h-48 bg-gray-100 flex items-center justify-center">
                  <div className="text-6xl">📰</div>
                </div>

                <div className="p-6">
                  <div className="inline-block px-3 py-1 bg-sky-100 text-sky-700 rounded-full text-xs font-semibold mb-3">
                    {post.category}
                  </div>

                  <h3 className="text-xl font-bold text-navy mb-2 group-hover:text-sky-600 transition">{post.title}</h3>
                  <p className="text-steel text-sm mb-4 line-clamp-2">{post.excerpt}</p>

                  <div className="flex items-center justify-between text-sm text-steel border-t border-gray-200 pt-4">
                    <span>{post.author}</span>
                    <span>{new Date(post.date).toLocaleDateString()}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 md:py-32 px-4 md:px-6 bg-sky-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-navy mb-6">Subscribe to Our Newsletter</h2>
          <p className="text-xl text-steel mb-8 max-w-2xl mx-auto">
            Get the latest insights, trends, and updates delivered to your inbox every week
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              alert("Thank you for subscribing!")
            }}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              placeholder="your@email.com"
              required
              className="flex-1 px-6 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            <button
              type="submit"
              className="px-8 py-3 bg-navy text-white font-bold rounded-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </main>
  )
}

"use client"

import { useParams } from "next/navigation"
import Link from "next/link"
import { Calendar, User, ArrowLeft } from "lucide-react"
import { blogPosts } from "@/lib/mock-data"

export default function BlogPostPage() {
  const params = useParams()
  const post = blogPosts.find((p) => p.slug === params.slug)

  if (!post) {
    return (
      <main className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-navy mb-4">Article Not Found</h1>
          <Link href="/blog" className="text-sky-600 hover:text-sky-700 font-semibold">
            Back to Blog
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="overflow-hidden">
      {/* Article Header */}
      <section className="relative py-20 px-4 md:px-6 bg-navy text-white">
        <div className="max-w-4xl mx-auto">
          <Link href="/blog" className="flex items-center gap-2 text-gray-300 hover:text-white mb-8 transition">
            <ArrowLeft size={20} />
            Back to Blog
          </Link>

          <div className="mb-4 inline-block px-3 py-1 bg-sky-500/30 rounded-full border border-sky-400/50">
            <span className="text-sm font-semibold text-sky-300">{post.category}</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance leading-tight">{post.title}</h1>

          <div className="flex flex-wrap items-center gap-6 text-gray-300">
            <span className="flex items-center gap-2">
              <User size={18} />
              {post.author}
            </span>
            <span className="flex items-center gap-2">
              <Calendar size={18} />
              {new Date(post.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-20 px-4 md:px-6">
        <article className="max-w-4xl mx-auto">
          {/* Featured Image */}
          <div className="mb-12 rounded-xl overflow-hidden bg-gray-100 h-96 flex items-center justify-center">
            <div className="text-6xl">📰</div>
          </div>

          {/* Article Body */}
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-steel leading-relaxed mb-8">{post.excerpt}</p>

            <div className="bg-sky-50 border-l-4 border-sky-600 p-6 rounded-lg my-8">
              <p className="text-navy font-semibold">Overview</p>
              <p className="text-steel mt-2">{post.content}</p>
            </div>

            <h2 className="text-3xl font-bold text-navy mt-12 mb-6">Key Takeaways</h2>
            <ul className="space-y-3 mb-8">
              {[
                "Modern enterprises are adopting cloud-first strategies for scalability",
                "Security and compliance remain critical considerations",
                "Automation increases efficiency and reduces operational costs",
                "Continuous monitoring and optimization ensure peak performance",
              ].map((takeaway, idx) => (
                <li key={idx} className="flex gap-3 text-steel leading-relaxed">
                  <span className="text-sky-600 font-bold mt-1">•</span>
                  {takeaway}
                </li>
              ))}
            </ul>

            <h2 className="text-3xl font-bold text-navy mt-12 mb-6">Conclusion</h2>
            <p className="text-steel leading-relaxed mb-8">
              The digital landscape continues to evolve rapidly. Organizations that stay informed and adapt their
              strategies accordingly will be better positioned for long-term success. For more insights and expert
              guidance, explore our services or contact our team.
            </p>
          </div>

          {/* Related Articles */}
          <div className="mt-16 pt-12 border-t border-gray-200">
            <h3 className="text-2xl font-bold text-navy mb-6">Related Articles</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {blogPosts
                .filter((p) => p.id !== post.id && p.category === post.category)
                .slice(0, 2)
                .map((relatedPost) => (
                  <Link
                    key={relatedPost.id}
                    href={`/blog/${relatedPost.slug}`}
                    className="p-6 bg-gray-50 rounded-lg hover:shadow-lg transition group"
                  >
                    <h4 className="font-bold text-navy group-hover:text-sky-600 transition mb-2">
                      {relatedPost.title}
                    </h4>
                    <p className="text-sm text-steel">{relatedPost.excerpt}</p>
                  </Link>
                ))}
            </div>
          </div>
        </article>
      </section>
    </main>
  )
}

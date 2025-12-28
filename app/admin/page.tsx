"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { LogOut, Menu, X, BarChart3, Users, FileText, Inbox, Settings } from "lucide-react"
import type { Booking, BlogPost } from "@/lib/mock-data"
import { blogPosts } from "@/lib/mock-data"

const DashboardTab = ({ bookings }: { bookings: Booking[] }) => {
  const stats = [
    {
      label: "Total Leads",
      value: bookings.length,
      icon: Inbox,
      color: "bg-blue-50 text-sky-600",
    },
    {
      label: "Confirmed",
      value: bookings.filter((b) => b.status === "confirmed").length,
      icon: Users,
      color: "bg-green-50 text-green-600",
    },
    {
      label: "Pending",
      value: bookings.filter((b) => b.status === "pending").length,
      icon: BarChart3,
      color: "bg-yellow-50 text-yellow-600",
    },
    {
      label: "Blog Posts",
      value: blogPosts.length,
      icon: FileText,
      color: "bg-purple-50 text-purple-600",
    },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-navy mb-6">Dashboard Overview</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, idx) => {
            const Icon = stat.icon
            return (
              <div
                key={idx}
                className={`${stat.color} rounded-lg p-4 md:p-6 border border-gray-200 hover:shadow-lg transition`}
              >
                <div className="flex items-start justify-between mb-3">
                  <Icon size={24} />
                </div>
                <p className="text-sm font-medium text-gray-600 mb-1">{stat.label}</p>
                <p className="text-2xl md:text-3xl font-bold">{stat.value}</p>
              </div>
            )
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 md:p-6">
        <h3 className="text-xl font-bold text-navy mb-4">Recent Leads</h3>
        <div className="space-y-3">
          {bookings.slice(0, 5).length > 0 ? (
            bookings.slice(0, 5).map((booking) => (
              <div
                key={booking.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
              >
                <div className="min-w-0">
                  <p className="font-semibold text-navy truncate">{booking.name}</p>
                  <p className="text-sm text-steel">{booking.email}</p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${
                    booking.status === "confirmed"
                      ? "bg-green-100 text-green-700"
                      : booking.status === "pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                  }`}
                >
                  {booking.status}
                </span>
              </div>
            ))
          ) : (
            <p className="text-center text-steel py-6">No leads yet</p>
          )}
        </div>
      </div>
    </div>
  )
}

const LeadsTab = ({
  bookings,
  onStatusChange,
}: { bookings: Booking[]; onStatusChange: (id: number, status: Booking["status"]) => void }) => {
  const [expandedId, setExpandedId] = useState<number | null>(null)

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-navy mb-6">Manage Leads</h2>
        <div className="space-y-3">
          {bookings.length === 0 ? (
            <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
              <Inbox size={48} className="mx-auto text-gray-300 mb-3" />
              <p className="text-steel">No leads yet</p>
            </div>
          ) : (
            bookings.map((booking) => (
              <div
                key={booking.id}
                className="bg-white rounded-lg border border-gray-200 p-4 md:p-6 hover:shadow-lg transition"
              >
                <button
                  onClick={() => setExpandedId(expandedId === booking.id ? null : booking.id)}
                  className="w-full text-left flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <h3 className="font-bold text-navy truncate">{booking.name}</h3>
                    <p className="text-sm text-steel truncate">{booking.email}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${
                        booking.status === "confirmed"
                          ? "bg-green-100 text-green-700"
                          : booking.status === "pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                      }`}
                    >
                      {booking.status}
                    </span>
                  </div>
                </button>

                {expandedId === booking.id && (
                  <div className="mt-4 pt-4 border-t border-gray-200 space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs font-semibold text-steel uppercase">Phone</p>
                        <p className="text-navy font-medium">{booking.phone}</p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-steel uppercase">Service</p>
                        <p className="text-navy font-medium capitalize">{booking.service}</p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-steel uppercase">Date & Time</p>
                        <p className="text-navy font-medium">
                          {booking.date} at {booking.time}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-steel uppercase">Submitted</p>
                        <p className="text-navy font-medium">{new Date(booking.createdAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                    {booking.message && (
                      <div>
                        <p className="text-xs font-semibold text-steel uppercase mb-2">Message</p>
                        <p className="text-navy bg-gray-50 p-3 rounded text-sm">{booking.message}</p>
                      </div>
                    )}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {booking.status === "pending" && (
                        <button
                          onClick={() => onStatusChange(booking.id, "confirmed")}
                          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-sm font-medium"
                        >
                          Confirm
                        </button>
                      )}
                      {booking.status !== "cancelled" && (
                        <button
                          onClick={() => onStatusChange(booking.id, "cancelled")}
                          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition text-sm font-medium"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

const CMSTab = ({ posts }: { posts: BlogPost[] }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all")

  const categories = ["all", ...new Set(posts.map((p) => p.category))]
  const filteredPosts = selectedCategory === "all" ? posts : posts.filter((p) => p.category === selectedCategory)

  return (
    <div className="space-y-6">
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <h2 className="text-3xl font-bold text-navy">Content Management</h2>
          <button className="px-4 py-2 bg-sky-600 text-white rounded-lg hover:bg-sky-700 transition font-medium whitespace-nowrap">
            + New Post
          </button>
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg font-medium transition capitalize ${
                selectedCategory === cat
                  ? "bg-sky-600 text-white"
                  : "bg-white border border-gray-200 text-navy hover:border-sky-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {filteredPosts.length === 0 ? (
            <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
              <FileText size={48} className="mx-auto text-gray-300 mb-3" />
              <p className="text-steel">No posts in this category</p>
            </div>
          ) : (
            filteredPosts.map((post) => (
              <div
                key={post.id}
                className="bg-white rounded-lg border border-gray-200 p-4 md:p-6 hover:shadow-lg transition"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg font-bold text-navy break-words">{post.title}</h3>
                    <p className="text-sm text-steel mt-1 line-clamp-2">{post.excerpt}</p>
                  </div>
                  <span className="px-3 py-1 bg-sky-100 text-sky-700 rounded-full text-xs font-semibold whitespace-nowrap">
                    {post.category}
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-gray-200">
                  <div className="text-sm text-steel">
                    <p>
                      By <span className="font-medium">{post.author}</span>
                    </p>
                    <p>{new Date(post.date).toLocaleDateString()}</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 text-sky-600 hover:bg-sky-50 rounded-lg transition font-medium text-sm">
                      Edit
                    </button>
                    <button className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition font-medium text-sm">
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

const CMATab = () => {
  const [customers] = useState([
    {
      id: 1,
      name: "Sarah Johnson",
      email: "sarah@techventure.com",
      phone: "+1-555-0001",
      company: "TechVenture Inc",
      joinDate: "2024-01-10",
      status: "active",
      totalSpent: "$15,000",
    },
    {
      id: 2,
      name: "Michael Chen",
      email: "michael@logistics.com",
      phone: "+1-555-0002",
      company: "Global Logistics Corp",
      joinDate: "2024-01-05",
      status: "active",
      totalSpent: "$28,500",
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      email: "emily@startupx.com",
      phone: "+1-555-0003",
      company: "StartupX Labs",
      joinDate: "2023-12-15",
      status: "active",
      totalSpent: "$9,200",
    },
  ])

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-navy mb-6">Customer Management</h2>
        <div className="space-y-3">
          {customers.map((customer) => (
            <div
              key={customer.id}
              className="bg-white rounded-lg border border-gray-200 p-4 md:p-6 hover:shadow-lg transition"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                <div>
                  <p className="text-xs font-semibold text-steel uppercase mb-1">Name</p>
                  <p className="font-bold text-navy">{customer.name}</p>
                  <p className="text-sm text-steel">{customer.company}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-steel uppercase mb-1">Contact</p>
                  <p className="text-navy break-all">{customer.email}</p>
                  <p className="text-sm text-steel">{customer.phone}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-steel uppercase mb-1">Status</p>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    <span className="font-medium text-navy capitalize">{customer.status}</span>
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold text-steel uppercase mb-1">Join Date</p>
                  <p className="text-navy font-medium">{new Date(customer.joinDate).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-steel uppercase mb-1">Total Spent</p>
                  <p className="text-lg font-bold text-sky-600">{customer.totalSpent}</p>
                </div>
              </div>
              <div className="flex gap-2 pt-3 border-t border-gray-200">
                <button className="px-4 py-2 text-sky-600 hover:bg-sky-50 rounded-lg transition font-medium text-sm">
                  View Details
                </button>
                <button className="px-4 py-2 text-steel hover:bg-gray-100 rounded-lg transition font-medium text-sm">
                  Message
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState("")
  const [activeTab, setActiveTab] = useState("dashboard")
  const [bookings, setBookings] = useState<Booking[]>([])
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    if (typeof window !== "undefined") {
      const auth = localStorage.getItem("admin_auth")
      if (auth === "true") {
        setIsAuthenticated(true)
      }
      const savedBookings = JSON.parse(localStorage.getItem("bookings") || "[]")
      setBookings(savedBookings)
    }
  }, [])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === "admin123") {
      setIsAuthenticated(true)
      localStorage.setItem("admin_auth", "true")
      setPassword("")
    } else {
      alert("Invalid password")
    }
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    localStorage.removeItem("admin_auth")
    setPassword("")
  }

  const handleStatusChange = (id: number, status: Booking["status"]) => {
    const updated = bookings.map((b) => (b.id === id ? { ...b, status } : b))
    setBookings(updated)
    localStorage.setItem("bookings", JSON.stringify(updated))
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-navy to-blue-900 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 md:p-8">
          <h1 className="text-3xl md:text-4xl font-bold text-navy mb-2 text-center">Admin Panel</h1>
          <p className="text-steel text-center mb-8">Manage your business operations</p>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-navy mb-2">Email</label>
              <input
                type="email"
                defaultValue="admin@acmeglobal.com"
                disabled
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-navy mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
              <p className="text-xs text-steel mt-2">Demo password: admin123</p>
            </div>
            <button
              type="submit"
              className="w-full px-6 py-3 bg-navy text-white font-semibold rounded-lg hover:bg-blue-900 transition-all"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col lg:flex-row">
      <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm lg:hidden">
        <div className="px-4 md:px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl md:text-2xl font-bold text-navy">Admin Panel</h1>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 hover:bg-gray-100 rounded-lg">
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <nav className="border-t border-gray-200 bg-white px-4 py-2 space-y-1">
            {[
              { id: "dashboard", label: "Dashboard", icon: BarChart3 },
              { id: "leads", label: "Manage Leads", icon: Inbox },
              { id: "cms", label: "Content (CMS)", icon: FileText },
              { id: "cma", label: "Customers (CMA)", icon: Users },
              { id: "settings", label: "Settings", icon: Settings },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => {
                  setActiveTab(id)
                  setIsMobileMenuOpen(false)
                }}
                className={`w-full text-left px-4 py-3 rounded-lg font-medium transition flex items-center gap-3 ${
                  activeTab === id ? "bg-sky-100 text-sky-700" : "text-navy hover:bg-gray-100"
                }`}
              >
                <Icon size={20} />
                {label}
              </button>
            ))}
          </nav>
        )}
      </header>

      <aside className="hidden lg:block w-64 bg-white border-r border-gray-200 p-6 min-h-screen sticky top-0">
        <h2 className="text-2xl font-bold text-navy mb-8">Acme Admin</h2>
        <nav className="space-y-2">
          {[
            { id: "dashboard", label: "Dashboard", icon: BarChart3 },
            { id: "leads", label: "Manage Leads", icon: Inbox },
            { id: "cms", label: "Content (CMS)", icon: FileText },
            { id: "cma", label: "Customers (CMA)", icon: Users },
            { id: "settings", label: "Settings", icon: Settings },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`w-full text-left px-4 py-3 rounded-lg font-medium transition flex items-center gap-3 ${
                activeTab === id ? "bg-sky-100 text-sky-700" : "text-navy hover:bg-gray-100"
              }`}
            >
              <Icon size={20} />
              {label}
            </button>
          ))}
        </nav>

        <button
          onClick={handleLogout}
          className="w-full mt-8 flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition font-medium"
        >
          <LogOut size={20} />
          Logout
        </button>
      </aside>

      <main className="flex-1 p-4 md:p-6 lg:p-8">
        {activeTab === "dashboard" && <DashboardTab bookings={bookings} />}
        {activeTab === "leads" && <LeadsTab bookings={bookings} onStatusChange={handleStatusChange} />}
        {activeTab === "cms" && <CMSTab posts={blogPosts} />}
        {activeTab === "cma" && <CMATab />}
        {activeTab === "settings" && (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-navy">Settings</h2>
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <p className="text-steel">Settings coming soon...</p>
            </div>
          </div>
        )}

        <div className="hidden lg:flex justify-end mt-8">
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition font-medium"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </main>
    </div>
  )
}

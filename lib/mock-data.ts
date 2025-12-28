export interface Service {
  id: string
  name: string
  description: string
  price: number
  duration: string
  icon: string
}

export interface Testimonial {
  id: string
  name: string
  role: string
  company: string
  content: string
  rating: number
  avatar?: string
}

export interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  author: string
  date: string
  category: string
  image?: string
  featured: boolean
}

export interface Booking {
  id: number
  name: string
  email: string
  phone: string
  service: string
  date: string
  time: string
  message: string
  status: "pending" | "confirmed" | "cancelled"
  createdAt: string
}

export const services: Service[] = [
  {
    id: "1",
    name: "Strategic Consulting",
    description: "Expert guidance for digital transformation and business strategy optimization.",
    price: 299,
    duration: "1 hour",
    icon: "💼",
  },
  {
    id: "2",
    name: "Cloud Migration",
    description: "Seamless migration of your infrastructure to modern cloud platforms.",
    price: 5999,
    duration: "Project-based",
    icon: "☁️",
  },
  {
    id: "3",
    name: "Security Audit",
    description: "Comprehensive security assessment and compliance verification.",
    price: 1999,
    duration: "2-3 days",
    icon: "🔒",
  },
  {
    id: "4",
    name: "Training Program",
    description: "Customized training for your team on latest technologies and best practices.",
    price: 3999,
    duration: "5 days",
    icon: "📚",
  },
  {
    id: "5",
    name: "Performance Optimization",
    description: "Analyze and optimize your systems for maximum efficiency.",
    price: 2499,
    duration: "1 week",
    icon: "⚡",
  },
  {
    id: "6",
    name: "24/7 Premium Support",
    description: "Round-the-clock support with dedicated account managers.",
    price: 9999,
    duration: "Monthly",
    icon: "🎯",
  },
]

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    role: "CTO",
    company: "TechVenture Inc",
    content:
      "Acme Global transformed our entire infrastructure. Their team is professional, responsive, and truly understands enterprise needs. Highly recommended!",
    rating: 5,
  },
  {
    id: "2",
    name: "Michael Chen",
    role: "Operations Director",
    company: "Global Logistics Corp",
    content:
      "The consulting services provided invaluable insights that improved our operational efficiency by 40%. Exceptional value for investment.",
    rating: 5,
  },
  {
    id: "3",
    name: "Emily Rodriguez",
    role: "Founder",
    company: "StartupX Labs",
    content:
      "From day one, Acme Global understood our vision and delivered solutions that scale. Their support team is always available when we need them.",
    rating: 5,
  },
]

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "The Future of Enterprise Cloud Architecture",
    slug: "future-enterprise-cloud",
    excerpt: "Exploring the latest trends in cloud infrastructure and how they impact business growth.",
    content: `Cloud architecture is rapidly evolving. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Modern enterprises are adopting multi-cloud strategies to maximize flexibility and reduce vendor lock-in. This comprehensive guide explores the best practices and considerations for implementing enterprise-grade cloud solutions.`,
    author: "James Wilson",
    date: "2024-01-15",
    category: "Cloud",
    featured: true,
  },
  {
    id: "2",
    title: "Digital Transformation: A Step-by-Step Guide",
    slug: "digital-transformation-guide",
    excerpt: "Learn how to successfully implement digital transformation in your organization.",
    content: `Digital transformation is no longer optional. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Organizations that embrace digital change early gain competitive advantages. This guide covers the essential steps and best practices for successful transformation.`,
    author: "Lisa Anderson",
    date: "2024-01-10",
    category: "Strategy",
    featured: true,
  },
  {
    id: "3",
    title: "Security Best Practices for 2024",
    slug: "security-best-practices-2024",
    excerpt: "Essential security measures every organization should implement this year.",
    content: `Cybersecurity threats are evolving constantly. Lorem ipsum dolor sit amet, consectetur adipiscing elit. This article outlines the most important security practices for protecting your organization's assets and customer data.`,
    author: "Robert Taylor",
    date: "2024-01-05",
    category: "Security",
    featured: false,
  },
]

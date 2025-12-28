"use client"

import { MessageCircle } from "lucide-react"

export const WhatsAppButton = () => {
  const phoneNumber = "12025550123"
  const message = "Hi! I'm interested in learning more about Acme Global's services."
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 transform hover:scale-110 animate-pulse-glow"
      title="Chat with us on WhatsApp"
    >
      <MessageCircle size={28} className="text-white" />
    </a>
  )
}

"use client"

import type React from "react"

import { useState } from "react"
import { BookingModal } from "@/components/booking-modal"

export const HeaderWithBooking = ({ children }: { children: React.ReactNode }) => {
  const [isBookingOpen, setIsBookingOpen] = useState(false)

  return (
    <>
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
      {children}
    </>
  )
}

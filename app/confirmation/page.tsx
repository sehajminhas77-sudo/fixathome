"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { CheckCircle, Wrench, MapPin, Calendar, Phone, Mail, ArrowRight } from "lucide-react"
import type { BookingData } from "@/app/book/page"

function generateRef() {
  return "FH-" + Math.random().toString(36).slice(2, 8).toUpperCase()
}

export default function ConfirmationPage() {
  const [booking, setBooking] = useState<BookingData | null>(null)
  const [ref] = useState(generateRef)

  useEffect(() => {
    const raw = localStorage.getItem("fixathome_booking")
    if (raw) {
      try { setBooking(JSON.parse(raw)) } catch {}
    }
  }, [])

  return (
    <div className="min-h-screen bg-background font-sans">
      {/* Header */}
      <header className="bg-background border-b border-border">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-primary flex items-center justify-center">
              <Wrench className="w-3.5 h-3.5 text-primary-foreground" />
            </div>
            <span className="font-bold text-foreground">FixAtHome</span>
          </Link>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-6 py-12">
        {/* Success Banner */}
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2 text-balance">Booking Confirmed!</h1>
          <p className="text-muted-foreground leading-relaxed max-w-md mx-auto text-pretty">
            Your repair has been booked. We've sent a confirmation to your email. Our technician will arrive at your address within the selected time window.
          </p>
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary font-bold text-sm px-4 py-2 rounded-full mt-4">
            Booking Reference: {ref}
          </div>
        </div>

        {booking ? (
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            {/* Repair Details */}
            <div className="bg-card border border-border rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-4">
                <Wrench className="w-4 h-4 text-primary" />
                <p className="font-bold text-sm text-foreground uppercase tracking-wide">Repair Details</p>
              </div>
              <div className="space-y-2">
                <Row label="Device" value={`${booking.brand} ${booking.model}`} />
                <Row label="Repair" value={booking.repairType} />
                <Row label="Est. Price" value={booking.repairPrice} highlight />
                <Row label="Date" value={booking.date ? new Date(booking.date).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" }) : ""} />
                <Row label="Time" value={booking.timeSlot} />
              </div>
            </div>

            {/* Your Details */}
            <div className="bg-card border border-border rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="w-4 h-4 text-primary" />
                <p className="font-bold text-sm text-foreground uppercase tracking-wide">Visit Address</p>
              </div>
              <div className="space-y-2 mb-4">
                <p className="font-semibold text-foreground text-sm">{booking.firstName} {booking.lastName}</p>
                <p className="text-sm text-muted-foreground">{booking.addressLine1}</p>
                {booking.addressLine2 && <p className="text-sm text-muted-foreground">{booking.addressLine2}</p>}
                <p className="text-sm text-muted-foreground">{booking.city}</p>
                <p className="text-sm font-semibold text-foreground">{booking.postcode}</p>
              </div>
              <div className="border-t border-border pt-3 space-y-1.5">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Mail className="w-3.5 h-3.5" />
                  {booking.email}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="w-3.5 h-3.5" />
                  {booking.phone}
                </div>
              </div>
            </div>

            {/* What to expect */}
            <div className="sm:col-span-2 bg-primary/5 border border-primary/20 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-4">
                <Calendar className="w-4 h-4 text-primary" />
                <p className="font-bold text-sm text-foreground uppercase tracking-wide">What happens next</p>
              </div>
              <div className="grid sm:grid-cols-3 gap-4">
                {[
                  { step: "1", title: "Confirmation Email", desc: "Check your inbox — we've sent all the booking details." },
                  { step: "2", title: "Technician Assigned", desc: "We'll assign the nearest available technician and notify you." },
                  { step: "3", title: "On-Site Repair", desc: "Your technician arrives and fixes your phone — usually in under an hour." },
                ].map(({ step, title, desc }) => (
                  <div key={step} className="flex gap-3">
                    <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                      {step}
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-foreground">{title}</p>
                      <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {booking.notes && (
              <div className="sm:col-span-2 bg-card border border-border rounded-2xl p-5">
                <p className="font-bold text-sm text-foreground mb-2">Your Notes</p>
                <p className="text-sm text-muted-foreground italic">"{booking.notes}"</p>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center text-muted-foreground py-10">
            <p>No booking details found. Please go back and complete the booking form.</p>
          </div>
        )}

        <div className="text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-semibold px-8 py-3.5 rounded-lg hover:opacity-90 transition-opacity"
          >
            Back to Home
            <ArrowRight className="w-4 h-4" />
          </Link>
          <p className="text-xs text-muted-foreground mt-4">Need to change your booking? Call us or reply to your confirmation email.</p>
        </div>
      </div>
    </div>
  )
}

function Row({ label, value, highlight = false }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex justify-between items-baseline gap-2">
      <span className="text-xs text-muted-foreground flex-shrink-0">{label}</span>
      <span className={`text-sm font-semibold text-right ${highlight ? "text-primary" : "text-foreground"}`}>{value}</span>
    </div>
  )
}

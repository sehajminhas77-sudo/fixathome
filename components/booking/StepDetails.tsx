"use client"

import type { BookingData } from "@/app/book/page"
import { MapPin, User, Phone, Mail, FileText, CheckCircle } from "lucide-react"

type Props = {
  booking: BookingData
  update: (fields: Partial<BookingData>) => void
}

function Field({
  label, id, value, onChange, type = "text", placeholder, required = false, half = false
}: {
  label: string
  id: keyof BookingData
  value: string
  onChange: (val: string) => void
  type?: string
  placeholder?: string
  required?: boolean
  half?: boolean
}) {
  return (
    <div className={half ? "col-span-1" : "col-span-2"}>
      <label htmlFor={id} className="block text-sm font-semibold text-foreground mb-1.5">
        {label} {required && <span className="text-destructive">*</span>}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-2.5 bg-background border border-input rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-shadow"
      />
    </div>
  )
}

export default function StepDetails({ booking, update }: Props) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-foreground mb-1">Your details</h2>
      <p className="text-muted-foreground text-sm mb-6">We'll use this to confirm your booking and for our technician to find you.</p>

      {/* Summary card */}
      <div className="bg-secondary/60 rounded-xl px-4 py-3 mb-6 flex flex-wrap gap-x-6 gap-y-1 text-xs">
        <span className="font-semibold text-foreground">{booking.brand} {booking.model}</span>
        <span className="text-muted-foreground">|</span>
        <span className="text-foreground">{booking.repairType}</span>
        <span className="text-muted-foreground">|</span>
        <span className="font-semibold text-primary">{booking.repairPrice}</span>
        <span className="text-muted-foreground">|</span>
        <span className="text-foreground">
          {booking.date ? new Date(booking.date).toLocaleDateString("en-GB", { day: "numeric", month: "short" }) : ""}
          {booking.timeSlot ? ` · ${booking.timeSlot}` : ""}
        </span>
      </div>

      {/* Personal Info */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-4">
          <User className="w-4 h-4 text-primary" />
          <p className="text-sm font-bold text-foreground uppercase tracking-wide">Personal Information</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Field label="First Name" id="firstName" value={booking.firstName} onChange={v => update({ firstName: v })} placeholder="John" required half />
          <Field label="Last Name" id="lastName" value={booking.lastName} onChange={v => update({ lastName: v })} placeholder="Smith" required half />
          <Field label="Email Address" id="email" value={booking.email} onChange={v => update({ email: v })} type="email" placeholder="john@example.com" required />
          <Field label="Phone Number" id="phone" value={booking.phone} onChange={v => update({ phone: v })} type="tel" placeholder="+44 7700 000000" required />
        </div>
      </div>

      {/* Address */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-4">
          <MapPin className="w-4 h-4 text-primary" />
          <p className="text-sm font-bold text-foreground uppercase tracking-wide">Home / Visit Address</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Address Line 1" id="addressLine1" value={booking.addressLine1} onChange={v => update({ addressLine1: v })} placeholder="123 High Street" required />
          <Field label="Address Line 2" id="addressLine2" value={booking.addressLine2} onChange={v => update({ addressLine2: v })} placeholder="Flat 4B (optional)" />
          <Field label="City / Town" id="city" value={booking.city} onChange={v => update({ city: v })} placeholder="London" required half />
          <Field label="Postcode" id="postcode" value={booking.postcode} onChange={v => update({ postcode: v })} placeholder="SW1A 1AA" required half />
        </div>
      </div>

      {/* Notes */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-4">
          <FileText className="w-4 h-4 text-primary" />
          <p className="text-sm font-bold text-foreground uppercase tracking-wide">Additional Notes</p>
        </div>
        <div>
          <label htmlFor="notes" className="block text-sm font-semibold text-foreground mb-1.5">
            Notes for the technician <span className="text-muted-foreground font-normal">(optional)</span>
          </label>
          <textarea
            id="notes"
            value={booking.notes}
            onChange={e => update({ notes: e.target.value })}
            placeholder="e.g. access code for building, specific issue description, parking info..."
            rows={3}
            className="w-full px-4 py-2.5 bg-background border border-input rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-shadow resize-none"
          />
        </div>
      </div>

      {/* Trust note */}
      <div className="flex items-start gap-3 bg-green-50 border border-green-200 rounded-xl px-4 py-3">
        <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
        <p className="text-xs text-green-800 leading-relaxed">
          Your details are used only to fulfil your booking. We'll send a confirmation to your email with technician details and an arrival window.
        </p>
      </div>
    </div>
  )
}

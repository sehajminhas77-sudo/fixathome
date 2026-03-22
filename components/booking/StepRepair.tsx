"use client"

import type { BookingData } from "@/app/book/page"

const REPAIRS = [
  { type: "Screen Replacement", price: "From £49", desc: "Cracked, shattered, or unresponsive display", icon: "📱" },
  { type: "Battery Replacement", price: "From £29", desc: "Fast drain, not charging, or swollen battery", icon: "🔋" },
  { type: "Charging Port Repair", price: "From £35", desc: "Phone not charging or loose connection", icon: "⚡" },
  { type: "Camera Repair", price: "From £39", desc: "Blurry photos, cracked lens, or camera not working", icon: "📷" },
  { type: "Water Damage", price: "From £55", desc: "Device got wet — diagnostics and component repair", icon: "💧" },
  { type: "Back Glass Replacement", price: "From £45", desc: "Cracked or shattered back panel", icon: "🔲" },
  { type: "Speaker / Microphone", price: "From £35", desc: "No sound, muffled audio, or mic not working", icon: "🔊" },
  { type: "Software / System Issue", price: "From £25", desc: "Boot loop, frozen screen, or software crash", icon: "🛠️" },
  { type: "Other Issue", price: "Price on inspection", desc: "Something else — describe in the notes section", icon: "❓" },
]

type Props = {
  booking: BookingData
  update: (fields: Partial<BookingData>) => void
}

export default function StepRepair({ booking, update }: Props) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-foreground mb-1">What needs fixing?</h2>
      <p className="text-muted-foreground text-sm mb-6">
        Select the repair for your <span className="font-semibold text-foreground">{booking.model}</span>.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {REPAIRS.map(({ type, price, desc, icon }) => (
          <button
            key={type}
            onClick={() => update({ repairType: type, repairPrice: price })}
            className={`flex items-start gap-4 p-4 rounded-xl border-2 text-left transition-all hover:border-primary/50 hover:shadow-sm
              ${booking.repairType === type
                ? "border-primary bg-primary/5 shadow-sm"
                : "border-border bg-card"
              }`}
          >
            <span className="text-2xl flex-shrink-0 mt-0.5">{icon}</span>
            <div className="flex-1 min-w-0">
              <p className={`font-semibold text-sm ${booking.repairType === type ? "text-primary" : "text-foreground"}`}>
                {type}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{desc}</p>
              <p className={`text-xs font-bold mt-1.5 ${booking.repairType === type ? "text-primary" : "text-primary/70"}`}>
                {price}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

"use client"

import type { BookingData } from "@/app/book/page"

const BRANDS = [
  { name: "Apple iPhone", logo: "🍎" },
  { name: "Samsung", logo: "📱" },
  { name: "Google Pixel", logo: "🔵" },
  { name: "OnePlus", logo: "🔴" },
  { name: "Huawei", logo: "📶" },
  { name: "Xiaomi", logo: "⚡" },
  { name: "Sony Xperia", logo: "🎵" },
  { name: "Motorola", logo: "〽️" },
  { name: "Other", logo: "📲" },
]

type Props = {
  booking: BookingData
  update: (fields: Partial<BookingData>) => void
}

export default function StepBrand({ booking, update }: Props) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-foreground mb-1">Select your phone brand</h2>
      <p className="text-muted-foreground text-sm mb-6">Choose the manufacturer of your device.</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {BRANDS.map(({ name, logo }) => (
          <button
            key={name}
            onClick={() => update({ brand: name, model: "", repairType: "", repairPrice: "" })}
            className={`flex flex-col items-center gap-3 p-5 rounded-xl border-2 transition-all hover:border-primary/50 hover:shadow-sm
              ${booking.brand === name
                ? "border-primary bg-primary/5 shadow-sm"
                : "border-border bg-card"
              }`}
          >
            <span className="text-3xl">{logo}</span>
            <span className={`text-sm font-semibold ${booking.brand === name ? "text-primary" : "text-foreground"}`}>
              {name}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}

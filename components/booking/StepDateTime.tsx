"use client"

import { useMemo } from "react"
import type { BookingData } from "@/app/book/page"
import { Clock } from "lucide-react"

const TIME_SLOTS = [
  "08:00 – 09:00", "09:00 – 10:00", "10:00 – 11:00", "11:00 – 12:00",
  "12:00 – 13:00", "13:00 – 14:00", "14:00 – 15:00", "15:00 – 16:00",
  "16:00 – 17:00", "17:00 – 18:00",
]

function getAvailableDates() {
  const dates: { label: string; value: string; day: string }[] = []
  const today = new Date()
  for (let i = 0; i < 14; i++) {
    const d = new Date(today)
    d.setDate(today.getDate() + i)
    const value = d.toISOString().split("T")[0]
    const day = d.toLocaleDateString("en-GB", { weekday: "short" })
    const label = d.toLocaleDateString("en-GB", { day: "numeric", month: "short" })
    dates.push({ label, value, day })
  }
  return dates
}

type Props = {
  booking: BookingData
  update: (fields: Partial<BookingData>) => void
}

export default function StepDateTime({ booking, update }: Props) {
  const dates = useMemo(() => getAvailableDates(), [])

  return (
    <div>
      <h2 className="text-2xl font-bold text-foreground mb-1">Choose a date & time</h2>
      <p className="text-muted-foreground text-sm mb-6">Pick when you'd like the technician to visit.</p>

      {/* Date Picker */}
      <div className="mb-6">
        <p className="text-sm font-semibold text-foreground mb-3">Available dates</p>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {dates.map(({ label, value, day }) => (
            <button
              key={value}
              onClick={() => update({ date: value, timeSlot: "" })}
              className={`flex-shrink-0 flex flex-col items-center gap-1 px-3 py-2.5 rounded-xl border-2 min-w-[64px] transition-all
                ${booking.date === value
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-foreground hover:border-primary/40"
                }`}
            >
              <span className={`text-xs font-medium ${booking.date === value ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                {day}
              </span>
              <span className="text-sm font-bold">{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Time Slot Picker */}
      {booking.date && (
        <div>
          <p className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
            <Clock className="w-4 h-4 text-primary" />
            Available time slots
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
            {TIME_SLOTS.map(slot => (
              <button
                key={slot}
                onClick={() => update({ timeSlot: slot })}
                className={`px-3 py-2.5 rounded-xl border-2 text-xs font-semibold transition-all
                  ${booking.timeSlot === slot
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-foreground hover:border-primary/40"
                  }`}
              >
                {slot}
              </button>
            ))}
          </div>
        </div>
      )}

      {booking.date && booking.timeSlot && (
        <div className="mt-6 bg-primary/5 border border-primary/20 rounded-xl px-4 py-3">
          <p className="text-sm font-semibold text-foreground">
            Appointment confirmed for:{" "}
            <span className="text-primary">
              {new Date(booking.date).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
            </span>
            {" "}at{" "}
            <span className="text-primary">{booking.timeSlot}</span>
          </p>
        </div>
      )}
    </div>
  )
}

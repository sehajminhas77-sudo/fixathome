"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Wrench, ChevronLeft, ChevronRight, Check } from "lucide-react"
import StepBrand from "@/components/booking/StepBrand"
import StepModel from "@/components/booking/StepModel"
import StepRepair from "@/components/booking/StepRepair"
import StepDateTime from "@/components/booking/StepDateTime"
import StepDetails from "@/components/booking/StepDetails"

export type BookingData = {
  brand: string
  model: string
  repairType: string
  repairPrice: string
  date: string
  timeSlot: string
  firstName: string
  lastName: string
  email: string
  phone: string
  addressLine1: string
  addressLine2: string
  city: string
  postcode: string
  notes: string
}

const STEPS = [
  { id: 1, label: "Brand" },
  { id: 2, label: "Model" },
  { id: 3, label: "Repair" },
  { id: 4, label: "Date & Time" },
  { id: 5, label: "Your Details" },
]

const emptyBooking: BookingData = {
  brand: "", model: "", repairType: "", repairPrice: "",
  date: "", timeSlot: "",
  firstName: "", lastName: "", email: "", phone: "",
  addressLine1: "", addressLine2: "", city: "", postcode: "", notes: "",
}

export default function BookPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [booking, setBooking] = useState<BookingData>(emptyBooking)

  const update = (fields: Partial<BookingData>) =>
    setBooking(prev => ({ ...prev, ...fields }))

  const canAdvance = () => {
    if (step === 1) return !!booking.brand
    if (step === 2) return !!booking.model
    if (step === 3) return !!booking.repairType
    if (step === 4) return !!booking.date && !!booking.timeSlot
    if (step === 5) return !!(booking.firstName && booking.lastName && booking.email && booking.phone && booking.addressLine1 && booking.city && booking.postcode)
    return false
  }

  const handleNext = () => {
    if (step < 5) setStep(s => s + 1)
    else {
      localStorage.setItem("fixathome_booking", JSON.stringify(booking))
      router.push("/confirmation")
    }
  }

  return (
    <div className="min-h-screen bg-background font-sans flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-primary flex items-center justify-center">
              <Wrench className="w-3.5 h-3.5 text-primary-foreground" />
            </div>
            <span className="font-bold text-foreground">FixAtHome</span>
          </Link>
          <span className="text-sm text-muted-foreground">Step {step} of 5</span>
        </div>
      </header>

      <div className="flex-1 max-w-3xl mx-auto w-full px-6 py-10">
        {/* Progress Steps */}
        <div className="flex items-center gap-0 mb-10">
          {STEPS.map((s, i) => (
            <div key={s.id} className="flex items-center flex-1 last:flex-none">
              <div className="flex flex-col items-center gap-1.5">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all
                    ${step > s.id ? "bg-primary text-primary-foreground" : step === s.id ? "bg-primary text-primary-foreground ring-4 ring-primary/20" : "bg-muted text-muted-foreground"}`}
                >
                  {step > s.id ? <Check className="w-4 h-4" /> : s.id}
                </div>
                <span className={`text-xs font-medium hidden sm:block ${step === s.id ? "text-primary" : "text-muted-foreground"}`}>
                  {s.label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div className={`flex-1 h-0.5 mx-2 mb-4 transition-all ${step > s.id ? "bg-primary" : "bg-border"}`} />
              )}
            </div>
          ))}
        </div>

        {/* Step Content */}
        <div className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-sm">
          {step === 1 && <StepBrand booking={booking} update={update} />}
          {step === 2 && <StepModel booking={booking} update={update} />}
          {step === 3 && <StepRepair booking={booking} update={update} />}
          {step === 4 && <StepDateTime booking={booking} update={update} />}
          {step === 5 && <StepDetails booking={booking} update={update} />}
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between mt-6">
          {step > 1 ? (
            <button
              onClick={() => setStep(s => s - 1)}
              className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              <ChevronLeft className="w-4 h-4" /> Back
            </button>
          ) : (
            <Link href="/" className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              <ChevronLeft className="w-4 h-4" /> Home
            </Link>
          )}
          <button
            onClick={handleNext}
            disabled={!canAdvance()}
            className="flex items-center gap-2 bg-primary text-primary-foreground font-semibold px-7 py-3 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {step === 5 ? "Confirm Booking" : "Continue"}
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

"use client"

import type { BookingData } from "@/app/book/page"

const MODELS: Record<string, string[]> = {
  "Apple iPhone": [
    "iPhone 16 Pro Max", "iPhone 16 Pro", "iPhone 16 Plus", "iPhone 16",
    "iPhone 15 Pro Max", "iPhone 15 Pro", "iPhone 15 Plus", "iPhone 15",
    "iPhone 14 Pro Max", "iPhone 14 Pro", "iPhone 14 Plus", "iPhone 14",
    "iPhone 13 Pro Max", "iPhone 13 Pro", "iPhone 13 Mini", "iPhone 13",
    "iPhone 12 Pro Max", "iPhone 12 Pro", "iPhone 12 Mini", "iPhone 12",
    "iPhone 11 Pro Max", "iPhone 11 Pro", "iPhone 11",
    "iPhone XS Max", "iPhone XS", "iPhone XR", "iPhone X",
    "iPhone SE (3rd gen)", "iPhone SE (2nd gen)",
    "Older model",
  ],
  "Samsung": [
    "Galaxy S25 Ultra", "Galaxy S25+", "Galaxy S25",
    "Galaxy S24 Ultra", "Galaxy S24+", "Galaxy S24",
    "Galaxy S23 Ultra", "Galaxy S23+", "Galaxy S23",
    "Galaxy S22 Ultra", "Galaxy S22+", "Galaxy S22",
    "Galaxy A55", "Galaxy A54", "Galaxy A53", "Galaxy A34", "Galaxy A33",
    "Galaxy Z Fold 6", "Galaxy Z Flip 6",
    "Galaxy Z Fold 5", "Galaxy Z Flip 5",
    "Other Samsung model",
  ],
  "Google Pixel": [
    "Pixel 9 Pro XL", "Pixel 9 Pro", "Pixel 9",
    "Pixel 8 Pro", "Pixel 8",
    "Pixel 7 Pro", "Pixel 7",
    "Pixel 6 Pro", "Pixel 6",
    "Pixel 5", "Pixel 4a", "Pixel 4",
    "Other Pixel model",
  ],
  "OnePlus": [
    "OnePlus 13", "OnePlus 12", "OnePlus 11", "OnePlus 10 Pro",
    "OnePlus 9 Pro", "OnePlus 9", "OnePlus 8T", "OnePlus Nord 3",
    "Other OnePlus model",
  ],
  "Huawei": [
    "P60 Pro", "P50 Pro", "P40 Pro", "P30 Pro",
    "Mate 60 Pro", "Mate 50 Pro", "Mate 40 Pro",
    "Nova 12", "Nova 11",
    "Other Huawei model",
  ],
  "Xiaomi": [
    "Xiaomi 14 Ultra", "Xiaomi 14 Pro", "Xiaomi 14",
    "Xiaomi 13 Ultra", "Xiaomi 13 Pro", "Xiaomi 13",
    "Redmi Note 13 Pro+", "Redmi Note 13 Pro", "Redmi Note 13",
    "POCO X6 Pro", "POCO F6 Pro",
    "Other Xiaomi model",
  ],
  "Sony Xperia": [
    "Xperia 1 VI", "Xperia 5 VI", "Xperia 10 VI",
    "Xperia 1 V", "Xperia 5 V", "Xperia 10 V",
    "Other Sony model",
  ],
  "Motorola": [
    "Edge 50 Ultra", "Edge 50 Pro", "Edge 50",
    "Moto G84", "Moto G54", "Moto G34",
    "Razr 50 Ultra", "Razr 50",
    "Other Motorola model",
  ],
  "Other": ["My model isn't listed — please contact me"],
}

type Props = {
  booking: BookingData
  update: (fields: Partial<BookingData>) => void
}

export default function StepModel({ booking, update }: Props) {
  const models = MODELS[booking.brand] || []

  return (
    <div>
      <h2 className="text-2xl font-bold text-foreground mb-1">Select your model</h2>
      <p className="text-muted-foreground text-sm mb-2">
        Showing models for <span className="font-semibold text-foreground">{booking.brand}</span>.
      </p>
      <p className="text-xs text-muted-foreground mb-6">Don't see yours? Pick "Other" or the closest match.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-96 overflow-y-auto pr-1">
        {models.map(model => (
          <button
            key={model}
            onClick={() => update({ model, repairType: "", repairPrice: "" })}
            className={`text-left px-4 py-3 rounded-xl border-2 transition-all hover:border-primary/50 text-sm font-medium
              ${booking.model === model
                ? "border-primary bg-primary/5 text-primary"
                : "border-border bg-card text-foreground hover:bg-secondary/30"
              }`}
          >
            {model}
          </button>
        ))}
      </div>
    </div>
  )
}

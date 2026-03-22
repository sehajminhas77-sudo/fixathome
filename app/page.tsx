"use client"

import Link from "next/link"
import { Wrench, Shield, Clock, Star, ArrowRight, CheckCircle, Phone, Zap, MapPin } from "lucide-react"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background font-sans">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Wrench className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg text-foreground tracking-tight">FixAtHome</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#services" className="hover:text-foreground transition-colors">Services</a>
            <a href="#how-it-works" className="hover:text-foreground transition-colors">How It Works</a>
            <a href="#reviews" className="hover:text-foreground transition-colors">Reviews</a>
          </nav>
          <Link
            href="/book"
            className="bg-primary text-primary-foreground text-sm font-semibold px-5 py-2.5 rounded-lg hover:opacity-90 transition-opacity"
          >
            Book a Repair
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-brand-light text-primary text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
                <MapPin className="w-3 h-3" />
                We come to you — anywhere in the city
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight text-balance mb-6">
                Phone repair,<br />
                <span className="text-primary">at your door.</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8 text-pretty">
                No store visits. No waiting. A certified technician arrives at your home, workplace, or anywhere you choose — and fixes your phone on the spot.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/book"
                  className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground font-semibold px-7 py-3.5 rounded-lg hover:opacity-90 transition-opacity text-base"
                >
                  Book a Repair
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center justify-center gap-2 bg-secondary text-secondary-foreground font-semibold px-7 py-3.5 rounded-lg hover:bg-border transition-colors text-base"
                >
                  How it works
                </a>
              </div>
              <div className="flex items-center gap-6 mt-8">
                <div className="flex -space-x-2">
                  {["bg-blue-400", "bg-teal-400", "bg-indigo-400", "bg-sky-400"].map((color, i) => (
                    <div key={i} className={`w-8 h-8 rounded-full ${color} border-2 border-background`} />
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    {[1,2,3,4,5].map(i => <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />)}
                    <span className="text-sm font-semibold text-foreground ml-1">4.9</span>
                  </div>
                  <p className="text-xs text-muted-foreground">from 2,400+ happy customers</p>
                </div>
              </div>
            </div>
            <div className="relative flex justify-center">
              <div className="relative w-full max-w-sm">
                <div className="absolute inset-0 bg-primary/10 rounded-3xl rotate-3 scale-105" />
                <img
                  src="https://placehold.co/480x520?text=Technician+repairing+smartphone+at+customer+home+with+professional+tools+on+table"
                  alt="Technician repairing a smartphone at a customer's home with professional tools"
                  className="relative rounded-3xl w-full object-cover shadow-2xl"
                />
                <div className="absolute -bottom-4 -left-4 bg-card border border-border rounded-2xl shadow-lg px-4 py-3 flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-foreground">Repair Complete</p>
                    <p className="text-xs text-muted-foreground">Screen replaced in 45 min</p>
                  </div>
                </div>
                <div className="absolute -top-4 -right-4 bg-card border border-border rounded-2xl shadow-lg px-4 py-3">
                  <p className="text-xs font-semibold text-foreground">Same-Day Service</p>
                  <p className="text-xs text-primary font-bold">Available Now</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-primary/5 border-y border-border py-6">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { icon: Shield, label: "90-Day Warranty", sub: "On all repairs" },
              { icon: Clock, label: "Same-Day Visits", sub: "Book before 2pm" },
              { icon: Zap, label: "30–60 Min Fix", sub: "Fast & efficient" },
              { icon: Phone, label: "All Major Brands", sub: "iPhone, Samsung & more" },
            ].map(({ icon: Icon, label, sub }) => (
              <div key={label} className="flex flex-col items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <p className="font-semibold text-sm text-foreground">{label}</p>
                <p className="text-xs text-muted-foreground">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">What we fix</h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-pretty">From cracked screens to dead batteries — we handle all common phone repairs right at your home.</p>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {[
              { title: "Screen Replacement", desc: "Cracked or shattered display? We carry OEM-grade screens for all major models.", price: "From £49", icon: "📱" },
              { title: "Battery Replacement", desc: "Draining fast or not charging? Get a genuine battery swap in under 30 minutes.", price: "From £29", icon: "🔋" },
              { title: "Charging Port Fix", desc: "Phone not charging properly? We'll inspect and replace the port on the spot.", price: "From £35", icon: "⚡" },
              { title: "Camera Repair", desc: "Blurry photos or cracked lens cover — front and rear cameras repaired.", price: "From £39", icon: "📷" },
              { title: "Water Damage", desc: "Got it wet? Quick diagnosis and component-level drying & repair.", price: "From £55", icon: "💧" },
              { title: "Software Issues", desc: "Stuck in a boot loop or frozen screen? Software restoration handled.", price: "From £25", icon: "🛠️" },
            ].map(({ title, desc, price, icon }) => (
              <div key={title} className="bg-card border border-border rounded-2xl p-6 hover:shadow-md hover:border-primary/30 transition-all group">
                <div className="text-3xl mb-4">{icon}</div>
                <h3 className="font-bold text-foreground mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{desc}</p>
                <p className="text-sm font-bold text-primary">{price}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/book"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-semibold px-8 py-3.5 rounded-lg hover:opacity-90 transition-opacity"
            >
              Book Your Repair Now
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-secondary/50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">How it works</h2>
            <p className="text-muted-foreground text-pretty">Three simple steps and your phone is as good as new.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "1", title: "Choose Your Repair", desc: "Select your phone brand, model, and the type of repair you need." },
              { step: "2", title: "Pick a Time Slot", desc: "Choose a date and time that suits you — we offer same-day visits." },
              { step: "3", title: "We Come to You", desc: "Our technician arrives at your address and fixes your phone on-site." },
            ].map(({ step, title, desc }) => (
              <div key={step} className="flex flex-col items-center text-center gap-4">
                <div className="w-14 h-14 rounded-full bg-primary text-primary-foreground text-xl font-bold flex items-center justify-center shadow-lg">
                  {step}
                </div>
                <h3 className="font-bold text-lg text-foreground">{title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">What customers say</h2>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {[
              { name: "Sarah M.", location: "London", rating: 5, text: "Absolutely brilliant service. The technician arrived within 2 hours and fixed my iPhone screen perfectly. Didn't even need to leave my sofa!" },
              { name: "James T.", location: "Manchester", rating: 5, text: "Battery was replaced in 25 minutes flat. Very professional, great value. I'll definitely use FixAtHome again." },
              { name: "Priya K.", location: "Birmingham", rating: 5, text: "Was sceptical at first but honestly blown away. Technician was friendly and the repair was spotless. Highly recommend." },
            ].map(({ name, location, rating, text }) => (
              <div key={name} className="bg-card border border-border rounded-2xl p-6">
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-foreground leading-relaxed mb-4 italic">"{text}"</p>
                <div>
                  <p className="font-semibold text-sm text-foreground">{name}</p>
                  <p className="text-xs text-muted-foreground">{location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-primary">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4 text-balance">Ready to get your phone fixed?</h2>
          <p className="text-primary-foreground/80 mb-8 leading-relaxed">Book in under 2 minutes. A certified technician will come straight to you.</p>
          <Link
            href="/book"
            className="inline-flex items-center gap-2 bg-white text-primary font-bold px-8 py-4 rounded-lg hover:bg-primary-foreground/90 transition-colors text-base"
          >
            Book a Repair Now
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-primary-foreground py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-md bg-white/20 flex items-center justify-center">
                <Wrench className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="font-bold text-white">FixAtHome</span>
            </div>
            <p className="text-sm text-white/50 text-center">
              &copy; {new Date().getFullYear()} FixAtHome. All repairs come with a 90-day warranty.
            </p>
            <div className="flex gap-6 text-sm text-white/60">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}

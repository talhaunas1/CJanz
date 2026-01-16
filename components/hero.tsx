import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <Image src="/hero-interior.webp" alt="C-Janz Barbers Interior" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="playfair text-7xl md:text-8xl font-bold mb-6 text-foreground">Precision & Style</div>
        <p className="text-xl md:text-2xl text-muted-foreground mb-8">
          Experience premium barbering crafted with perfection. Your look, our passion.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link href="#booking">
            <Button className="px-8 py-6 text-lg bg-primary text-primary-foreground hover:bg-primary/90">
              Book Appointment
            </Button>
          </Link>
          <Link href="#contact">
            <Button
              variant="outline"
              className="px-8 py-6 text-lg border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
            >
              Get in Touch
            </Button>
          </Link>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="flex flex-col items-center gap-2 animate-bounce">
          <span className="text-sm text-muted-foreground">Scroll to explore</span>
          <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  )
}

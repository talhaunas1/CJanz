"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Image src="/logo.webp" alt="C-Janz Barbers Logo" width={50} height={50} className="w-auto h-12" />
            <span className="hidden sm:inline text-lg font-bold text-foreground">C-Janz Barbers</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#services" className="text-sm text-muted-foreground hover:text-foreground transition">
              Services
            </Link>
            <Link href="#gallery" className="text-sm text-muted-foreground hover:text-foreground transition">
              Gallery
            </Link>
            <Link href="#about" className="text-sm text-muted-foreground hover:text-foreground transition">
              About
            </Link>
            <Link href="#contact" className="text-sm text-muted-foreground hover:text-foreground transition">
              Contact
            </Link>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Button
              variant="outline"
              size="sm"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
            >
              Book Now
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-muted-foreground hover:text-foreground transition"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden py-4 border-t border-border space-y-3">
            <Link
              href="#services"
              className="block text-sm text-muted-foreground hover:text-foreground transition py-2"
            >
              Services
            </Link>
            <Link href="#gallery" className="block text-sm text-muted-foreground hover:text-foreground transition py-2">
              Gallery
            </Link>
            <Link href="#about" className="block text-sm text-muted-foreground hover:text-foreground transition py-2">
              About
            </Link>
            <Link href="#contact" className="block text-sm text-muted-foreground hover:text-foreground transition py-2">
              Contact
            </Link>
            <Button className="w-full mt-2 bg-primary text-primary-foreground hover:bg-primary/90">Book Now</Button>
          </nav>
        )}
      </div>
    </header>
  )
}

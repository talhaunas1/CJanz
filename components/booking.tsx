"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useState } from "react"

export default function Booking() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    service: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle booking submission
    console.log("Booking submitted:", formData)
  }

  return (
    <section id="booking" className="py-20 bg-background">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="playfair text-5xl md:text-6xl font-bold mb-4 text-foreground">Book Your Appointment</h2>
          <p className="text-xl text-muted-foreground">Secure your spot with our expert barbers</p>
        </div>

        <Card className="p-8 md:p-12 bg-card border-border">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Full Name</label>
                <Input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="bg-background border-border text-foreground"
                  placeholder="John Doe"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                <Input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="bg-background border-border text-foreground"
                  placeholder="john@example.com"
                  required
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Phone Number</label>
                <Input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="bg-background border-border text-foreground"
                  placeholder="+44 123 4567 890"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Preferred Date</label>
                <Input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="bg-background border-border text-foreground"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Service</label>
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-background border border-border rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                required
              >
                <option value="">Select a service</option>
                <option value="haircut">Haircut - £15</option>
                <option value="fade">Skin Fade - £16</option>
                <option value="beard">Beard Trim - £25</option>
                <option value="student">Student Haircut - £12</option>
                <option value="shave">Wet Shave - £12</option>
                <option value="combo">Haircut + Beard - £20</option>
              </select>
            </div>

            <Button
              type="submit"
              className="w-full py-6 text-lg bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Confirm Booking
            </Button>
          </form>
        </Card>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">Or call us directly:</p>
          <a href="tel:+44123456789" className="text-2xl font-bold text-primary hover:text-primary/90">
            +44 123 456 789
          </a>
        </div>
      </div>
    </section>
  )
}

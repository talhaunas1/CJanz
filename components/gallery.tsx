"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"

const galleryImages = [
  {
    id: 1,
    title: "Professional Service",
    description: "Expert barber at work",
    image: "/gallery-1.webp",
  },
  {
    id: 2,
    title: "Our Services Menu",
    description: "Complete list of premium services",
    image: "/gallery-2.webp",
  },
  {
    id: 3,
    title: "Welcoming Atmosphere",
    description: "Modern interior with green velvet seating",
    image: "/gallery-3.webp",
  },
  {
    id: 4,
    title: "Storefront",
    description: "Iconic C-Janz Barbers exterior",
    image: "/gallery-4.webp",
  },
  {
    id: 5,
    title: "Premium Equipment",
    description: "Professional barber chairs and tools",
    image: "/gallery-5.webp",
  },
  {
    id: 6,
    title: "Modern Design",
    description: "Sleek black and gold aesthetic",
    image: "/gallery-6.webp",
  },
  {
    id: 7,
    title: "Service Menu",
    description: "Detailed pricing and offerings",
    image: "/gallery-7.webp",
  },
  {
    id: 8,
    title: "Interior Excellence",
    description: "Professional grooming station",
    image: "/gallery-8.webp",
  },
]

export default function Gallery() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % galleryImages.length)
  }

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)
  }

  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="playfair text-5xl md:text-6xl font-bold mb-4 text-foreground">Our Work</h2>
          <p className="text-xl text-muted-foreground">Showcasing our finest craftsmanship</p>
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {galleryImages.map((image, index) => (
            <Card
              key={image.id}
              className={`overflow-hidden cursor-pointer transition transform ${
                index === currentIndex ? "ring-2 ring-primary" : ""
              }`}
              onClick={() => setCurrentIndex(index)}
            >
              <div className="relative w-full h-48">
                <Image
                  src={image.image || "/placeholder.svg"}
                  alt={image.title}
                  fill
                  className="object-cover hover:scale-110 transition duration-300"
                />
              </div>
              <div className="p-4 bg-card">
                <h3 className="font-semibold text-foreground">{image.title}</h3>
                <p className="text-sm text-muted-foreground">{image.description}</p>
              </div>
            </Card>
          ))}
        </div>

        {/* Featured Image */}
        <Card className="overflow-hidden mb-8">
          <div className="relative w-full h-96">
            <Image
              src={galleryImages[currentIndex].image || "/placeholder.svg"}
              alt={galleryImages[currentIndex].title}
              fill
              className="object-cover"
            />
          </div>
        </Card>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <button
            onClick={prev}
            className="p-3 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition"
            aria-label="Previous image"
          >
            <ChevronLeft size={24} />
          </button>
          <div className="text-center">
            <p className="text-foreground font-semibold">{galleryImages[currentIndex].title}</p>
            <p className="text-muted-foreground text-sm">
              {currentIndex + 1} / {galleryImages.length}
            </p>
          </div>
          <button
            onClick={next}
            className="p-3 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition"
            aria-label="Next image"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </section>
  )
}

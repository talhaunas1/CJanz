import { Card } from "@/components/ui/card"
import { Scissors, Droplets, Wind } from "lucide-react"

const services = [
  {
    icon: Scissors,
    name: "Haircut",
    price: "£15",
    description: "Classic and modern haircuts tailored to your style",
  },
  {
    icon: Wind,
    name: "Skin Fade",
    price: "£16",
    description: "Precision fade with clean lines and sharp edges",
  },
  {
    icon: Droplets,
    name: "Beard Trim",
    price: "£25",
    description: "Expert beard grooming and shaping services",
  },
  {
    icon: Scissors,
    name: "Student Haircut",
    price: "£12",
    description: "Affordable haircuts for students with valid ID",
  },
  {
    icon: Wind,
    name: "Wet Shave",
    price: "£12",
    description: "Traditional wet shave with premium products",
  },
  {
    icon: Scissors,
    name: "Haircut + Beard",
    price: "£20",
    description: "Complete grooming package for the modern man",
  },
]

export default function Services() {
  return (
    <section id="services" className="py-20 bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="playfair text-5xl md:text-6xl font-bold mb-4 text-foreground">Our Services</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Professionally crafted services designed for the discerning gentleman
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card key={index} className="p-6 bg-background border-border hover:border-primary transition group">
                <Icon className="w-12 h-12 text-primary mb-4 group-hover:scale-110 transition" />
                <h3 className="text-xl font-semibold mb-2 text-foreground">{service.name}</h3>
                <p className="text-muted-foreground mb-4">{service.description}</p>
                <p className="text-primary font-bold text-lg">{service.price}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}

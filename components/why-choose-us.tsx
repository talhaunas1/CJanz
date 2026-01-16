import { Card } from "@/components/ui/card"
import { Award, Users, Clock, Sparkles } from "lucide-react"

const reasons = [
  {
    icon: Award,
    title: "Expert Craftsmen",
    description: "Professional barbers with years of experience delivering exceptional results",
  },
  {
    icon: Users,
    title: "Personal Touch",
    description: "Every cut is tailored to your unique style and preferences",
  },
  {
    icon: Clock,
    title: "Established Since 2019",
    description: "Trusted by the Nottingham community for quality and reliability",
  },
  {
    icon: Sparkles,
    title: "Premium Experience",
    description: "Luxurious environment designed for your comfort and satisfaction",
  },
]

export default function WhyChooseUs() {
  return (
    <section id="about" className="py-20 bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="playfair text-5xl md:text-6xl font-bold mb-4 text-foreground">Why Choose C-Janz</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We're dedicated to delivering premium barbering experiences
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon
            return (
              <Card key={index} className="p-8 bg-background border-border hover:border-primary transition group">
                <Icon className="w-14 h-14 text-primary mb-6 group-hover:scale-110 transition" />
                <h3 className="text-2xl font-semibold mb-3 text-foreground">{reason.title}</h3>
                <p className="text-muted-foreground text-lg">{reason.description}</p>
              </Card>
            )
          })}
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid md:grid-cols-3 gap-8 pt-16 border-t border-border">
          <div className="text-center">
            <div className="playfair text-5xl font-bold text-primary mb-2">500+</div>
            <p className="text-muted-foreground">Happy Customers</p>
          </div>
          <div className="text-center">
            <div className="playfair text-5xl font-bold text-primary mb-2">5+</div>
            <p className="text-muted-foreground">Years of Excellence</p>
          </div>
          <div className="text-center">
            <div className="playfair text-5xl font-bold text-primary mb-2">100%</div>
            <p className="text-muted-foreground">Client Satisfaction</p>
          </div>
        </div>
      </div>
    </section>
  )
}

import { Card } from "@/components/ui/card"
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from "lucide-react"

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="playfair text-5xl md:text-6xl font-bold mb-4 text-foreground">Get in Touch</h2>
          <p className="text-xl text-muted-foreground">Visit us or reach out with any questions</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div className="space-y-6">
            <Card className="p-6 bg-background border-border hover:border-primary transition group">
              <div className="flex gap-4">
                <MapPin className="w-8 h-8 text-primary flex-shrink-0 group-hover:scale-110 transition" />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Location</h3>
                  <p className="text-muted-foreground">
                    7-9 Ilkeston Road
                    <br />
                    Nottingham, NG7 3GD
                    <br />
                    England
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-background border-border hover:border-primary transition group">
              <div className="flex gap-4">
                <Phone className="w-8 h-8 text-primary flex-shrink-0 group-hover:scale-110 transition" />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Phone</h3>
                  <a href="tel:+44123456789" className="text-primary hover:text-primary/90">
                    +44 123 456 789
                  </a>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-background border-border hover:border-primary transition group">
              <div className="flex gap-4">
                <Mail className="w-8 h-8 text-primary flex-shrink-0 group-hover:scale-110 transition" />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Email</h3>
                  <a href="mailto:info@cjanzbarbers.com" className="text-primary hover:text-primary/90">
                    info@cjanzbarbers.com
                  </a>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-background border-border hover:border-primary transition group">
              <div className="flex gap-4">
                <Clock className="w-8 h-8 text-primary flex-shrink-0 group-hover:scale-110 transition" />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Hours</h3>
                  <p className="text-muted-foreground text-sm">
                    Mon-Fri: 10am - 8pm
                    <br />
                    Sat: 9am - 7pm
                    <br />
                    Sun: Closed
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Map/Visual */}
          <div className="bg-background rounded-lg overflow-hidden border border-border h-96">
            <img
              src="/nottingham-map-location.jpg"
              alt="C-Janz Barbers Location"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Social Links */}
        <div className="mt-12 text-center border-t border-border pt-8">
          <p className="text-muted-foreground mb-6">Follow us on social media</p>
          <div className="flex gap-6 justify-center">
            <a
              href="https://www.instagram.com/cjanz_barbers/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-primary/90 transition hover:scale-110"
              aria-label="Instagram"
            >
              <Instagram size={32} />
            </a>
            <a
              href="https://facebook.com/cjanzbarbers"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-primary/90 transition hover:scale-110"
              aria-label="Facebook"
            >
              <Facebook size={32} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

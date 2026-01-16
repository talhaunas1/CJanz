import Image from "next/image"

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Image src="/logo.webp" alt="C-Janz Barbers Logo" width={40} height={40} className="w-auto h-10" />
              <span className="text-lg font-bold text-foreground">C-Janz</span>
            </div>
            <p className="text-sm text-muted-foreground">Premium barbering experience in Nottingham since 2019.</p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#services" className="hover:text-primary transition">
                  Haircuts
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-primary transition">
                  Beard Trim
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-primary transition">
                  Fades
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-primary transition">
                  Wet Shave
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#gallery" className="hover:text-primary transition">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-primary transition">
                  About
                </a>
              </li>
              <li>
                <a href="#booking" className="hover:text-primary transition">
                  Book
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-primary transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Location</h4>
            <p className="text-sm text-muted-foreground">
              7-9 Ilkeston Road
              <br />
              Nottingham, NG7 3GD
              <br />
              <a href="tel:+44123456789" className="text-primary hover:text-primary/90">
                +44 123 456 789
              </a>
            </p>
          </div>
        </div>

        <div className="border-t border-border pt-8">
          <p className="text-center text-sm text-muted-foreground">© 2025 C-Janz Barbers. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

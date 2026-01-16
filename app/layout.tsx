import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const playfair = Playfair_Display({ subsets: ["latin"], weight: ["400", "700"] })
const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "C-Janz Barbers | Premium Barbershop in Nottingham",
  description:
    "Experience luxury barbering at C-Janz Barbers in Nottingham. Professional haircuts, fades, beard trims and more. Est. 2019.",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/logo.webp",
        type: "image/svg+xml",
      },
    ],
    apple: "/logo.webp",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.className} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}

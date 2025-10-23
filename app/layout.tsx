import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { MaintenanceCheck } from "@/components/maintenance-check"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "FoundationRP - Deutsches Garry's Mod Roleplay",
  description:
    "Das beste deutsche Garry's Mod Roleplay Erlebnis mit einzigartigen Features und einer aktiven Community.",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="de">
      <body className={inter.className}>
        <MaintenanceCheck>
          <Navigation />
          <main className="min-h-screen pt-16">{children}</main>
          <Footer />
        </MaintenanceCheck>
      </body>
    </html>
  )
}

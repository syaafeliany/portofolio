import React from "react"
import { Lexend, Source_Sans_3, Dancing_Script, Plus_Jakarta_Sans } from "next/font/google"
import { Suspense } from "react"
import "./globals.css"

const lexend = Lexend({
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-lexend",
})

const sourceSansPro = Source_Sans_3({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  variable: "--font-source-sans-pro",
})

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  display: "swap",
  weight: ["600", "700"],
  variable: "--font-dancing-script",
})

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  weight: ["600", "700", "800"],
  variable: "--font-plus-jakarta",
})

export const metadata = {
  title: "Portofolio - Resya Anugerah Feliany",
  description:
    "Resya Anugerah Feliany — Informatics undergraduate (AI concentration) building fullstack web apps with React, Next.js, and FastAPI.",
  icons: {
    icon: [{ url: "/me.jpg", type: "image/jpeg" }],
    apple: [{ url: "/me.jpg" }],
  },
}

export const viewport = {
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${lexend.variable} ${sourceSansPro.variable} ${dancingScript.variable} ${plusJakarta.variable} antialiased bg-[#17202e] text-white`}
        style={{ fontFamily: "var(--font-lexend)" }}
      >
        <Suspense fallback={null}>{children}</Suspense>
      </body>
    </html>
  )
}

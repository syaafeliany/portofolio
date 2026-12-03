import React, { Suspense } from "react"
import "./globals.css"

export const metadata = {
  title: "Resya Anugerah Feliany — Web Developer",
  description:
    "Portfolio of Resya Anugerah Feliany, a Web Developer building functional, user-centered, and scalable digital experiences.",
  icons: {
    icon: [{ url: "/me.jpeg", type: "image/jpeg" }],
  },
}

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#47073C",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Alex+Brush&family=Outfit:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Suspense fallback={null}>{children}</Suspense>
      </body>
    </html>
  )
}

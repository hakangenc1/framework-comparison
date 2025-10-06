import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { ReactScan } from "../components/react-scan"
import { WebVitals } from "../components/web-vitals-panel"
import "./globals.css"


export const metadata: Metadata = {
  title: "Next.js Shop",
  description: "E-commerce demo for framework comparison",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <ReactScan />
      <body className="font-sans antialiased">
        {children}
        <WebVitals />
      </body>
    </html>
  )
}

import type React from "react"
import { useEffect } from "react"
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router"
import { WebVitals } from "./components/web-vitals"
import { scan } from "react-scan";
import stylesheet from "./globals.css?url"

export function links() {
  return [{ rel: "stylesheet", href: stylesheet }]
}

export function Layout({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Make sure to run React Scan after hydration
    scan({
      enabled: true,
    });
  }, []);
  return (
    <html lang="en">
      <head>
        <title>React Router v7 Shop</title>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body className="font-sans antialiased">
        {children}
        <WebVitals />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export default function App() {
  return <Outlet />
}

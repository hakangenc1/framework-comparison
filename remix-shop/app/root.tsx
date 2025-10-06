import { scan } from "react-scan"; // Must be imported before Remiximport type React from "react"
import { useEffect } from "react";
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "@remix-run/react"
import type { LinksFunction } from "@remix-run/node"
import { WebVitals } from "./components/web-vitals-panel";
import stylesheet from "./globals.css?url"

export const links: LinksFunction = () => [{ rel: "stylesheet", href: stylesheet }]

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
        <title>Remix Shop</title>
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

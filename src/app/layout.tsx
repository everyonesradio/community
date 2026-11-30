// ** React Imports
import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";

// ** Third-Party Imports
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

// ** APIs, Custom Components, Hooks, Utils, etc.
import { Shell } from "@/components/shell";
import { Providers } from "@/components/theme-provider";
import { site } from "@/config/site";

// ** Styles
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-inter" });
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  openGraph: {
    title: site.name,
    description: site.description,
    siteName: site.name,
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f3ef" },
    { media: "(prefers-color-scheme: dark)", color: "#08090e" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en' suppressHydrationWarning>
      {/* Extensions like Grammarly add attributes to <body> before hydration */}
      <body
        className={`${sans.variable} ${mono.variable} font-sans`}
        suppressHydrationWarning
      >
        <Providers>
          <Shell>{children}</Shell>
        </Providers>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#020617" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "ChronoNews | Global Journalism, Redefined",
    template: "%s | ChronoNews",
  },
  description: "Experience world-class journalism with ChronoNews. Deep-dive reporting on global politics, tech innovation, and culture.",
  metadataBase: new URL("https://chrononews.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://chrononews.com",
    siteName: "ChronoNews",
    title: "ChronoNews | Global Journalism, Redefined",
    description: "Deep-dive reporting on the stories that shape our world.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "ChronoNews",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ChronoNews | Global Journalism, Redefined",
    description: "Deep-dive reporting on the stories that shape our world.",
    creator: "@chrononews",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} scroll-smooth`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}

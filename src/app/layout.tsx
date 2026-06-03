import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { baseUrl, brand, businessDescription } from "@/lib/site-data";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  applicationName: brand.name,
  title: {
    default: "Studio Bartex | Zakázková výroba kuchyní, nábytku a exteriérů",
    template: "%s | Studio Bartex",
  },
  description: businessDescription,
  openGraph: {
    title: "Studio Bartex",
    description: businessDescription,
    url: baseUrl,
    siteName: "Studio Bartex",
    images: [
      {
        url: "/images/projects/kitchen-modern-01.webp",
        width: 1920,
        height: 1440,
        alt: "Moderní kuchyně na míru od Studio Bartex",
      },
    ],
    locale: "cs_CZ",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Studio Bartex",
    description: businessDescription,
    images: ["/images/projects/kitchen-modern-01.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/brand-mark.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="cs"
      className={`${inter.variable} ${lora.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

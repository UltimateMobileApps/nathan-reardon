import "./globals.css";
import "./performance.css";
import type { Metadata } from "next";
import { Inter, Orbitron } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { personSchema, organizationSchema } from "@/app/structured-data";
import Script from "next/script";

const inter = Inter({ subsets: ["latin"], variable: "--font-body" });
const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "700", "800"],
});

export const metadata: Metadata = {
  title: "Nathan Reardon | Inventor, Entrepreneur & Innovator | 300+ Patents",
  description: "Discover Nathan Reardon's portfolio of more than 300 patents spanning over 35 industries and 50 market segments across technology, healthcare, automotive, energy, security, real estate, and more.",
  keywords: "Nathan Reardon, inventor, innovator, patents, entrepreneur, technology, healthcare, automotive, energy, aerospace, defense, consumer products",
  authors: [{ name: "Nathan Reardon" }],
  creator: "Nathan Reardon",
  publisher: "Nathan Reardon",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://nathanreardon.com'),
  alternates: {
    canonical: 'https://nathanreardon.com',
  },
  openGraph: {
    title: "Nathan Reardon | Inventor, Entrepreneur & Innovator | 300+ Patents",
    description: "Explore Nathan Reardon's portfolio of more than 300 patents spanning over 35 industries and 50 market segments.",
    url: "https://nathanreardon.com",
    siteName: "Nathan Reardon - Patent Portfolio & Innovations",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Nathan Reardon - Inventor & Innovator",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nathan Reardon | Inventor & Innovator | 300+ Patents",
    description: "Explore breakthrough patents across technology, healthcare, energy, security, and public safety by inventor Nathan Reardon.",
    images: ["/og-image.png"],
    creator: "@nathanreardon",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-site-verification-code', // Replace with actual verification code
    other: {
      'msvalidate.01': 'your-bing-verification-code', // Replace with actual verification code
    },
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* JSON-LD Structured Data */}
        <Script
          id="person-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <Script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        {/* Google Analytics (Optional - add your GA4 ID) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
          strategy="afterInteractive"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'GA_MEASUREMENT_ID');
            `,
          }}
        />
      </head>
      <body
        className={`${inter.variable} ${orbitron.variable} bg-[var(--color-bg)] text-[var(--color-text)] overflow-x-hidden`}
      >
        <div className="flex min-h-screen flex-col w-full max-w-[100vw]">
          <Header />
          <main className="flex-1 w-full overflow-x-hidden">{children}</main>
          <Footer />
        </div>
        <Script
          src="https://hiring.se7eninc.com/widget.js"
          data-icon="Lightbulb"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}

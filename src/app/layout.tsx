import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import BackToTop from "@/components/BackToTop";
import SkipToContent from "@/components/SkipToContent";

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

const siteUrl = "https://zerooneworks.com";

export const metadata: Metadata = {
  title: {
    default: "Zero One Works Ltd - Web Design & Development Agency in Manchester",
    template: "%s | Zero One Works Ltd",
  },
  description: "Manchester-based web design agency with 72 live projects across 15 industries. We build high-performance websites, mobile apps, and e-commerce solutions that drive business growth.",
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: siteUrl,
    siteName: "Zero One Works Ltd",
    title: "Zero One Works Ltd - Web Design & Development Agency",
    description: "Manchester-based web design agency with 72 live projects across 15 industries. We build high-performance websites and applications.",
    images: [
      {
        url: "/images/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "Zero One Works Ltd",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zero One Works Ltd",
    description: "Manchester-based web design agency with 72 live projects across 15 industries.",
    images: ["/images/og-default.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      { rel: "android-chrome-192x192", url: "/android-chrome-192x192.png" },
      { rel: "android-chrome-512x512", url: "/android-chrome-512x512.png" },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

/* JSON-LD structured data: Organization, WebSite, WebPage, and ProfessionalService */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Zero One Works Ltd",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/images/ZeroOne logo.png`,
        width: 512,
        height: 512,
      },
      description:
        "Manchester-based web design and development agency with 72 live projects across 15 industries.",
      telephone: "+44-161-000-0000",
      foundingDate: "2024",
      address: {
        "@type": "PostalAddress",
        streetAddress: "1791 Holmcroft Rd",
        addressLocality: "Manchester",
        postalCode: "M18 7WQ",
        addressRegion: "Greater Manchester",
        addressCountry: "GB",
      },
      contactPoint: {
        "@type": "ContactPoint",
        email: "khurram@zerooneworks.com",
        telephone: "+44-161-000-0000",
        contactType: "customer service",
        availableLanguage: ["English"],
      },
      sameAs: [
        "https://github.com/khurramsaadat",
        "https://www.linkedin.com/company/zero-one-works",
        "https://www.facebook.com/zerooneworks",
        "https://www.instagram.com/zerooneworks",
        "https://x.com/zerooneworks",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Zero One Works Ltd",
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "WebPage",
      "@id": `${siteUrl}/#webpage`,
      url: siteUrl,
      name: "Zero One Works Ltd - Web Design & Development Agency in Manchester",
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: { "@id": `${siteUrl}/#organization` },
      description:
        "Manchester-based web design agency with 72 live projects across 15 industries. We build high-performance websites, mobile apps, and e-commerce solutions.",
    },
    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#service`,
      name: "Zero One Works Ltd",
      url: siteUrl,
      provider: { "@id": `${siteUrl}/#organization` },
      areaServed: { "@type": "Country", name: "United Kingdom" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Web Development Services",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Web Development" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Mobile App Development" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "E-Commerce Solutions" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "UI/UX Design" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Digital Marketing" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Maintenance & Support" } },
        ],
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta
          httpEquiv="Content-Security-Policy"
          content="default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' https://fonts.gstatic.com; connect-src 'self' https://formspree.io; media-src 'self'; frame-src 'self' https://www.google.com;"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Agent-readiness: advertise llms.txt and Markdown alternate via Link tags (Fix #13) */}
        <link rel="alternate" type="text/markdown" href="/llms.txt" title="LLM-friendly summary" />
        <link rel="author" href="/llms.txt" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* WebMCP tool registration for in-browser agents (Fix #9) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (typeof navigator !== 'undefined' && navigator.modelContext && typeof navigator.modelContext.registerTool === 'function') {
                  navigator.modelContext.registerTool({
                    name: 'contact_zero_one_works',
                    description: 'Send a contact enquiry to Zero One Works Ltd, a Manchester web development agency.',
                    inputSchema: {
                      type: 'object',
                      properties: {
                        name: { type: 'string', description: 'Full name of the sender' },
                        email: { type: 'string', description: 'Email address of the sender' },
                        message: { type: 'string', description: 'Message body' }
                      },
                      required: ['name', 'email', 'message']
                    },
                    execute: async function(input) {
                      var res = await fetch('https://formspree.io/f/xppplodd', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                        body: JSON.stringify(input)
                      });
                      return res.ok ? 'Message sent successfully.' : 'Failed to send message.';
                    }
                  });
                }
              } catch(e) {}
            `,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <SkipToContent />
        {children}
        <BackToTop />
      </body>
    </html>
  );
}

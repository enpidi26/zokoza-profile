import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://zokoza.com"),
  title: "Zokoza — software studio for web, apps, and AI",
  description:
    "We build web apps, AI agents, and RAG systems from first sketch to production. Clear scope, honest numbers, no surprises.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Zokoza — software studio for web, apps, and AI",
    description: "Web apps, AI agents, and RAG systems for teams who want to ship.",
    type: "website",
    siteName: "Zokoza",
    url: "/",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Zokoza" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zokoza — software studio for web, apps, and AI",
    description: "Web apps, AI agents, and RAG systems for teams who want to ship.",
    images: ["/og.png"],
  },
  icons: {
    icon: "/zokoza-mark.png",
    apple: "/zokoza-mark.png",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Zokoza",
  url: "https://zokoza.com",
  logo: "https://zokoza.com/zokoza-mark.png",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="js-reveal">
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:shadow-md"
        >
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { site } from "@/config/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: `${site.name} | ${site.subtitle}`,
  description: site.description,
  icons: { icon: "/brand.svg" },
  openGraph: { title: `${site.name} | ${site.subtitle}`, description: site.description, type: "website", locale: "es_MX", images: [{ url: "/social.jpg", width: 1200, height: 630, alt: site.hero[0].alt }] }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const colors = site.colors;
  return <html lang="es-MX"><head>
    <link rel="preload" href="/fonts/playfair-400.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/>
    <link rel="preload" href="/fonts/playfair-italic.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/>
    <link rel="preload" href="/fonts/inter-400.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/>
  </head><body style={{ "--charcoal": colors.charcoal, "--gold": colors.champagne, "--cream": colors.cream, "--stone": colors.stone } as React.CSSProperties}>{children}</body></html>;
}

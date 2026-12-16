import type { Metadata, Viewport } from "next";
import { Golos_Text, Shantell_Sans } from "next/font/google";
import { kindergarten as k } from "@/config/kindergarten";
import { SITE_URL } from "@/lib/media";
import { bootScript } from "@/lib/prefs";
import "./globals.css";

// cyrillic-ext содержит казахские Ә Ғ Қ Ң Ө Ұ Ү Һ
const shantell = Shantell_Sans({
  subsets: ["cyrillic", "cyrillic-ext", "latin"],
  weight: ["600", "800"],
  variable: "--font-shantell",
  display: "swap",
});
const golos = Golos_Text({
  subsets: ["cyrillic", "cyrillic-ext", "latin"],
  variable: "--font-golos",
  display: "swap",
});

const title = `${k.fullName.kk} — Қарасу ауылы`;
const description =
  "Қарасу ауылындағы қазақ тілді балабақша: 3–5 жас, үш топ, бес мезгіл тамақтану, логопед және хореография. Детский сад в селе Карасу, Илийский район.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    locale: "kk_KZ",
    alternateLocale: "ru_RU",
    siteName: k.fullName.kk,
    title,
    description,
    url: `${SITE_URL}/`,
    images: [{ url: `${SITE_URL}/og.jpg`, width: 1200, height: 630, alt: k.fullName.kk }],
  },
  twitter: { card: "summary_large_image", title, description, images: [`${SITE_URL}/og.jpg`] },
  formatDetection: { telephone: false },
  // Автоперевод браузера не должен сам менять язык страницы
  other: { google: "notranslate" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "only light",
  themeColor: "#FFF5E6",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Preschool",
  name: k.fullName.kk,
  alternateName: k.fullName.ru,
  legalName: k.legalName.kk,
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/og.jpg`,
  telephone: k.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Рысқұлов көшесі, 23",
    addressLocality: "Қарасу ауылы, Іле ауданы",
    addressRegion: "Алматы облысы",
    addressCountry: "KZ",
  },
  geo: { "@type": "GeoCoordinates", latitude: k.map.lat, longitude: k.map.lon },
  hasMap: k.map.url,
  sameAs: [k.instagram],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="kk" translate="no" className={`${shantell.variable} ${golos.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <noscript>
          <style>{`[style*="opacity"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}

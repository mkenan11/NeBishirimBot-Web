import type { Metadata, Viewport } from "next";
import { Fraunces, Onest } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

// Başlıqlar yalnız 600 çəkidə işlənir: statik 600 faylı dəyişkən fontdan (SOFT/opsz oxları ilə) ~3 dəfə kiçikdir.
// latin-ext Azərbaycan hərfləri üçün mütləqdir (ə, ş, ğ, ç, ö, ü, ı, İ).
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin", "latin-ext"],
  weight: "600",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  // Google Search Console mülkiyyət təsdiqi (gizli deyil, səhifədə açıq görünür).
  verification: { google: "k4XNj3eZ3Ahxml6ubHBToV_XwgOYLWbp3sFIm2_3cuQ" },
  authors: [{ name: site.creator, url: site.links.linkedin }],
  creator: site.creator,
  keywords: [
    "NeBishirimBot",
    "nə bişirim",
    "resept",
    "yemək reseptləri",
    "Telegram bot",
    "Azərbaycan dilində",
    "ərzaq",
    "AI",
  ],
  // canonical və og:url hər səhifənin özündədir: kökdə olsa, 404 və /app ana səhifəni canonical göstərir.
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.name,
    title: site.title,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#1d412e",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="az" className={`${onest.variable} ${fraunces.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-50 rounded-full bg-forest-800 px-5 py-3 font-semibold text-cream shadow-card focus:not-sr-only focus:fixed focus:top-2 focus:left-4 focus:inline-flex focus:min-h-11 focus:items-center"
        >
          Əsas məzmuna keç
        </a>
        {children}
      </body>
    </html>
  );
}

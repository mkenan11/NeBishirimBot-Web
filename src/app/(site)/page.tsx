import { About } from "@/components/sections/About";
import { FinalCta } from "@/components/sections/FinalCta";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { ProductTour } from "@/components/sections/ProductTour";
import type { Metadata } from "next";
import { site } from "@/content/site";

// openGraph obyekt kimi tam əvəz olunur, ona görə əsas sahələr burada da verilir.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: site.name,
  description: site.description,
  applicationCategory: "LifestyleApplication",
  operatingSystem: "Web, Telegram",
  inLanguage: "az",
  url: site.url,
  sameAs: [site.links.telegram, site.links.github],
  author: { "@type": "Person", name: site.creator, url: site.links.linkedin },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <HowItWorks />
      <ProductTour />
      <About />
      <FinalCta />
    </>
  );
}

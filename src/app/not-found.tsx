import type { Metadata } from "next";
import { ArrowRight, Home } from "lucide-react";
import { arrowClass, ButtonLink } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LeafShape } from "@/components/icons";

export const metadata: Metadata = {
  title: "Səhifə tapılmadı",
  description: "Axtardığın səhifə mövcud deyil. Ana səhifəyə qayıt və ya ərzaqlarınla resept tap.",
};

/** Mövcud olmayan bütün ünvanlar üçün: saytın öz header və footer-i ilə, Azərbaycan dilində. */
export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="relative outline-none flex flex-1 items-center overflow-hidden">
        <LeafShape aria-hidden className="absolute top-16 -left-16 size-40 -scale-x-100 text-sage" />
        <LeafShape aria-hidden className="absolute -right-10 bottom-10 hidden size-28 text-orange-500 sm:block" />
        <div className="relative mx-auto w-full max-w-2xl px-4 py-24 text-center sm:px-6 md:py-32">
          <p className="font-display text-7xl font-semibold text-orange-ink sm:text-8xl">404</p>
          <h1 className="mt-4 text-4xl leading-tight font-semibold text-forest-900 sm:text-5xl">Bu səhifə tapılmadı</h1>
          <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed text-muted">
            Bu ünvanda heç nə bişmir. Ana səhifəyə qayıt və ya evdəki ərzaqlarınla resept tap.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/app">
              İndi sına
              <ArrowRight className={`size-[18px] ${arrowClass}`} aria-hidden />
            </ButtonLink>
            <ButtonLink href="/" variant="secondary">
              <Home className="size-[18px]" aria-hidden />
              Ana səhifə
            </ButtonLink>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

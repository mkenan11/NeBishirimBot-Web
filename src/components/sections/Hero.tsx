import { ArrowRight } from "lucide-react";
import { site } from "@/content/site";
import { arrowClass, ButtonLink } from "../Button";
import { TelegramIcon } from "../icons";
import { HeroDemo } from "./HeroDemo";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-10 pb-16 sm:px-6 md:pt-14 lg:grid-cols-[1fr_1.02fr] lg:gap-14 lg:pb-24">
        <div className="relative">
          <h1
            id="hero-title"
            className="text-[2.6rem] leading-[1.04] font-semibold text-forest-900 [text-wrap:wrap] sm:text-6xl lg:text-[4.1rem]"
          >
            Evdə bunlar var,
            <br />
            <span className="relative whitespace-nowrap">
              nə bişirim?
              <svg
                aria-hidden="true"
                viewBox="0 0 300 16"
                preserveAspectRatio="none"
                className="absolute -bottom-2 left-0 h-3 w-full text-orange-500"
              >
                <path
                  d="M3 11c60-7 140-10 294-4"
                  pathLength={1}
                  strokeDasharray="1"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  className="animate-draw motion-reduce:animate-none"
                />
              </svg>
            </span>
          </h1>

          <p className="mt-7 max-w-lg text-lg leading-relaxed text-muted sm:text-xl">
            Ərzaqlarını yaz və ya şəklini çək. {site.name} onlarla hazırlaya biləcəyin reseptləri, çatışmayanları və
            addımları Azərbaycan dilində göstərir. Qeydiyyat lazım deyil.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/app">
              İndi sına
              <ArrowRight className={`size-[18px] ${arrowClass}`} aria-hidden />
            </ButtonLink>
            <ButtonLink href={site.links.telegram} variant="secondary">
              <TelegramIcon className="size-[18px]" />
              Telegram-da aç
            </ButtonLink>
          </div>

        </div>

        <div className="relative mx-auto mt-6 w-full max-w-[480px] lg:mt-0">
          <HeroDemo />
        </div>
      </div>
    </section>
  );
}

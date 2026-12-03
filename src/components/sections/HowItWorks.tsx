import { ArrowDown, ArrowRight, Check, Clock, Plus, Soup, Users } from "lucide-react";
import type { ReactNode } from "react";
import { Section, SectionHeading } from "../Section";

/** Hero-dakı demo kartının dili (çiplər, «Hamısı evdə» nişanı) addımlarda da davam edir. */
const chip = "inline-flex min-h-8 items-center gap-1 rounded-full px-3 text-[13px] font-medium";

const steps: { title: string; text: string; visual: ReactNode }[] = [
  {
    title: "Ərzaqlarını əlavə et",
    text: "Yaz, şəklini çək və ya hazır siyahıdan bir toxunuşla seç. Hərf səhvlərini özümüz düzəldirik.",
    visual: (
      <>
        <span className={`${chip} bg-forest-800 text-cream`}>
          <Check className="size-3.5" aria-hidden /> Kartof
        </span>
        <span className={`${chip} bg-forest-800 text-cream`}>
          <Check className="size-3.5" aria-hidden /> Yumurta
        </span>
        <span className={`${chip} border border-dashed border-forest-900/30 bg-white/70 text-forest-800`}>
          <Plus className="size-3.5" aria-hidden /> Soğan
        </span>
      </>
    ),
  },
  {
    title: "Seçimlərini et",
    text: "Yalnız evdəkilərlə, yoxsa 1-2 əlavə ərzaqla? Hazırlanma vaxtı və neçə nəfər üçün?",
    visual: (
      <>
        <span className={`${chip} bg-forest-800 text-cream`}>Yalnız evdəkilər</span>
        <span className={`${chip} border border-forest-900/20 bg-white text-forest-800`}>
          <Clock className="size-3.5" aria-hidden /> 30 dəq
        </span>
        <span className={`${chip} border border-forest-900/20 bg-white text-forest-800`}>
          <Users className="size-3.5" aria-hidden /> 2 nəfər
        </span>
      </>
    ),
  },
  {
    title: "Bişirməyə başla",
    text: "Miqdarları, çatışmayan ərzaqları və addımları gör. Bəyəndiyini seçilmişlərə saxla.",
    visual: (
      <span className="flex w-full items-center gap-2.5 rounded-2xl border border-l-4 border-forest-900/12 border-l-forest-600 bg-white px-3 py-2">
        <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-sage text-forest-800">
          <Soup className="size-4" aria-hidden />
        </span>
        <span className="min-w-0 flex-1 truncate text-sm font-semibold text-forest-900">Kartof şorbası</span>
        <span className="shrink-0 rounded-full bg-sage px-2 py-0.5 text-[11px] font-semibold text-forest-800">
          Hamısı evdə
        </span>
      </span>
    ),
  },
];

export function HowItWorks() {
  return (
    <Section id="nece-isleyir" labelledBy="how-title" className="border-y border-forest-900/10" tone="beige">
      <SectionHeading id="how-title" eyebrow="Necə işləyir?" title="Üç addımda hazır resept" align="center" />

      <ol className="relative mt-12 grid gap-10 md:grid-cols-3 md:gap-6">
        {steps.map(({ title, text, visual }, i) => (
          <li key={title} className="relative flex flex-col rounded-3xl border border-forest-900/12 bg-cream p-6 shadow-card">
            {/* Addımlar bir axındır: kartlar arasında ox (mobildə aşağı, desktopda sağa). */}
            {i < steps.length - 1 && (
              <span
                aria-hidden
                className="absolute -bottom-[38px] left-1/2 z-10 grid size-9 -translate-x-1/2 place-items-center rounded-full bg-orange-500 text-forest-950 shadow-card ring-4 ring-beige md:top-1/2 md:-right-[30px] md:bottom-auto md:left-auto md:translate-x-0 md:-translate-y-1/2"
              >
                <ArrowDown className="size-4 md:hidden" />
                <ArrowRight className="hidden size-4 md:block" />
              </span>
            )}
            <span className="font-display text-7xl leading-none font-semibold text-orange-500/80" aria-hidden>
              {i + 1}
            </span>
            <div aria-hidden className="mt-4 flex min-h-[72px] flex-wrap content-start items-start gap-1.5">
              {visual}
            </div>
            <h3 className="mt-5 text-xl font-semibold text-forest-900">
              <span className="sr-only">Addım {i + 1}: </span>
              {title}
            </h3>
            <p className="mt-2 leading-relaxed text-muted">{text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

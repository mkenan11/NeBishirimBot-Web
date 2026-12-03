"use client";

import Link from "next/link";
import { ArrowRight, Check, Clock, CookingPot, Drumstick, EggFried, Soup, type LucideIcon } from "lucide-react";
import { useState } from "react";
import { DEMO_INGREDIENTS, matchRecipes, type DishIcon } from "@/content/demo";

const DISH: Record<DishIcon, LucideIcon> = { egg: EggFried, soup: Soup, chicken: Drumstick, pot: CookingPot };

/**
 * Hero-dakı canlı demo: ərzaqları seç → nümunə reseptlər dərhal yenilənir.
 * AI çağırmır (xərcsiz və ani); nəticələr real cavablardan götürülmüş nümunələrdir.
 */
export function HeroDemo() {
  const [selected, setSelected] = useState<string[]>(["Kartof", "Yumurta", "Soğan"]);
  // İlk açılışda kartlar dərhal yerində olur (Speed Index); animasiya yalnız istifadəçi seçim edəndən sonra.
  const [touched, setTouched] = useState(false);
  const results = matchRecipes(selected);

  const toggle = (item: string) => {
    setTouched(true);
    setSelected((list) => (list.includes(item) ? list.filter((x) => x !== item) : [...list, item]));
  };

  return (
    <div className="relative rounded-[28px] border border-forest-900/15 bg-white p-5 shadow-phone [view-transition-name:pantry-card] sm:p-6">
      <SteamingPot />
      <div className="flex items-center justify-between pl-14">
        <p className="text-sm font-semibold text-forest-900">Evdə nə var?</p>
        <p className="text-xs text-muted">Toxun və seç</p>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {DEMO_INGREDIENTS.map((item) => {
          const on = selected.includes(item);
          return (
            <button
              key={item}
              type="button"
              aria-pressed={on}
              onClick={() => toggle(item)}
              className={`inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3.5 text-sm font-medium transition-[background-color,border-color,color,scale] duration-200 ease-out active:scale-95 motion-reduce:active:scale-100 ${
                on
                  ? "border-forest-800 bg-forest-800 text-cream hover:-translate-y-0.5 hover:border-forest-950 hover:bg-forest-950 motion-reduce:hover:translate-y-0"
                  : "border-forest-900/20 bg-cream text-forest-800 hover:-translate-y-0.5 hover:border-forest-800 hover:bg-sage motion-reduce:hover:translate-y-0"
              }`}
            >
              {on && <Check className="size-3.5" aria-hidden />}
              {item}
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex items-center gap-3">
        <span className="h-px flex-1 bg-forest-900/12" />
        <span className="text-sm font-medium text-orange-ink">Nə bişirim?</span>
        <span className="h-px flex-1 bg-forest-900/12" />
      </div>

      <ul className="mt-4 space-y-2" aria-live="polite" aria-label="Nümunə reseptlər">
        {results.length ? (
          results.map((recipe) => (
            <li
              key={recipe.name}
              className={`flex items-center gap-3 ${touched ? "animate-recipe-in" : ""} rounded-2xl border border-forest-900/12 bg-cream px-3 py-3 sm:px-4`}
            >
              <DishTile icon={recipe.icon} missing={recipe.missing.length > 0} />
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-forest-900">{recipe.name}</p>
                <p className="mt-0.5 flex items-center gap-1.5 text-sm text-muted">
                  <Clock className="size-3.5" aria-hidden /> {recipe.minutes} dəq
                </p>
              </div>
              <span
                className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${
                  recipe.missing.length ? "bg-beige text-orange-ink" : "bg-sage text-forest-800"
                }`}
              >
                {recipe.missing.length ? `+ ${recipe.missing.join(", ")}` : "Hamısı evdə"}
              </span>
            </li>
          ))
        ) : (
          <li className="rounded-2xl border border-dashed border-forest-900/25 px-4 py-6 text-center text-sm text-muted">
            Ən azı bir ərzaq seç
          </li>
        )}
      </ul>

      <Link
        href={selected.length ? `/app?add=${encodeURIComponent(selected.join(","))}` : "/app"}
        className="group mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-orange-500 font-semibold text-forest-950 transition-[background-color,color,scale] duration-200 ease-out hover:bg-forest-900 hover:text-cream active:scale-[0.98] motion-reduce:active:scale-100"
      >
        Öz ərzaqlarınla sına
        <ArrowRight className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0" aria-hidden />
      </Link>
      <p className="mt-2.5 text-center text-xs text-muted">Bu, nümunədir. Real reseptləri AI sənin siyahına görə hazırlayır.</p>
    </div>
  );
}

function DishTile({ icon, missing }: { icon: DishIcon; missing: boolean }) {
  const Icon = DISH[icon];
  return (
    <span
      aria-hidden
      className={`grid size-10 shrink-0 place-items-center rounded-xl ${missing ? "bg-beige text-orange-ink" : "bg-sage text-forest-800"}`}
    >
      <Icon className="size-5" />
    </span>
  );
}

/** Kartın küncündəki qazan: üstündə sakit buxar xətləri. Saytın "bişirmə" ideyasının imzası. */
function SteamingPot() {
  return (
    <div aria-hidden className="absolute -top-6 left-5 sm:left-6">
      <svg viewBox="0 0 48 40" className="absolute -top-9 left-0 h-10 w-12 text-forest-900/35" fill="none">
        {[10, 24, 38].map((x) => (
          <path
            key={x}
            d={`M${x} 38c-4-5 4-9 0-14s4-9 0-14`}
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        ))}
      </svg>
      <span className="grid size-12 place-items-center rounded-2xl bg-orange-500 text-forest-950 shadow-card ring-4 ring-white">
        <CookingPot className="size-6" />
      </span>
    </div>
  );
}

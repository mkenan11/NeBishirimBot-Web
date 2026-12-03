"use client";

import { Apple, Carrot, ChevronDown, CookingPot, Drumstick, Milk, Plus, Wheat, type LucideIcon } from "lucide-react";
import { useId, useState } from "react";
import type { Pantry } from "@/lib/api";

// Kateqoriya adları botdan gəlir; ikon yalnız görünüş üçündür (tanınmayan ad ikonsuz göstərilir).
const ICONS: Record<string, LucideIcon> = {
  "Tərəvəz": Carrot,
  "Ət, balıq, yumurta": Drumstick,
  "Süd məhsulları": Milk,
  "Taxıl və paxlalı": Wheat,
  "Əsas və ədviyyat": CookingPot,
  "Meyvə": Apple,
};

/**
 * «Tez əlavə et»: yazmaq istəməyənlər üçün əsas giriş yolu.
 * Əvvəl ən populyar ~10 ərzaq, «Hamısı» ilə kateqoriyalar açılır. Hər toxunuş dərhal əlavə edir.
 */
export function QuickAdd({
  pantry,
  busy,
  onAdd,
}: {
  pantry: Pantry;
  busy: string | null;
  onAdd: (name: string) => void;
}) {
  const [open, setOpen] = useState(false);
  // Panel mobil və desktop üçün iki dəfə render olunur: id-lər unikal qalsın.
  const uid = useId();
  const titleId = `quick-title-${uid}`;
  const groupsId = `quick-groups-${uid}`;
  const all = pantry.suggestions ?? [];
  if (!all.length) return null;

  // Köhnə backend yalnız düz siyahı qaytarır: onda populyar = ilk 10, qrup = bir «Digər».
  const popular = pantry.popular?.length ? pantry.popular : all.slice(0, 10);
  const groups = pantry.suggestion_groups?.length ? pantry.suggestion_groups : [{ name: "Digər", items: all }];

  const chip = (name: string) => (
    <li key={name}>
      <button
        type="button"
        onClick={() => onAdd(name)}
        disabled={busy === `quick-${name}`}
        className="inline-flex min-h-9 items-center gap-1 rounded-full border border-dashed border-forest-900/30 bg-white/70 px-3 text-sm font-medium text-forest-800 transition-colors hover:-translate-y-px hover:border-solid hover:border-forest-800 hover:bg-white disabled:opacity-50 motion-reduce:hover:translate-y-0"
      >
        <Plus className="size-3.5" aria-hidden />
        {name}
      </button>
    </li>
  );

  return (
    <section aria-labelledby={titleId} className="mt-5 rounded-3xl border border-forest-900/12 bg-sage/60 p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 id={titleId} className="font-sans text-sm font-semibold tracking-normal text-forest-900">
            Tez əlavə et
          </h2>
          <p className="text-xs text-muted">Yazmadan, bir toxunuşla</p>
        </div>
        {all.length > popular.length && (
          <button
            type="button"
            aria-expanded={open}
            aria-controls={groupsId}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex min-h-9 shrink-0 items-center gap-1 rounded-full bg-white px-3 text-sm font-semibold text-forest-800 shadow-card transition-[background-color,color,translate] duration-200 hover:-translate-y-px hover:bg-forest-800 hover:text-cream motion-reduce:hover:translate-y-0"
          >
            {open ? "Daha az" : `Hamısı (${all.length})`}
            <ChevronDown className={`size-4 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
          </button>
        )}
      </div>

      {open ? (
        <div id={groupsId} className="mt-4 space-y-4">
          {groups.map((group) => {
            const Icon = ICONS[group.name];
            return (
              <div key={group.name}>
                <h3 className="mb-2 flex items-center gap-1.5 font-sans text-xs font-semibold tracking-wide text-muted uppercase">
                  {Icon && <Icon className="size-4 text-forest-700" aria-hidden />}
                  {group.name}
                </h3>
                <ul className="flex flex-wrap gap-2">{group.items.map(chip)}</ul>
              </div>
            );
          })}
        </div>
      ) : (
        <ul className="mt-3 flex flex-wrap gap-2">{popular.map(chip)}</ul>
      )}
    </section>
  );
}

/**
 * Ərzaqlar yüklənənə qədər «Tez əlavə et» panelinin yerini tutur. Panel sonradan peyda olub
 * siyahını aşağı itələməsin deyə (CLS) eyni quruluşdadır: başlıq + ~10 çip.
 */
export function QuickAddSkeleton() {
  return (
    <div aria-hidden className="mt-5 rounded-3xl border border-forest-900/12 bg-sage/60 p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="h-5 w-28 rounded bg-forest-900/10" />
          <div className="mt-1 h-4 w-40 rounded bg-forest-900/8" />
        </div>
        <div className="h-9 w-24 rounded-full bg-white/70" />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {[84, 76, 92, 70, 88, 80, 96, 74, 86, 78].map((w, i) => (
          <span key={i} className="h-9 animate-pulse rounded-full bg-white/70" style={{ width: w }} />
        ))}
      </div>
    </div>
  );
}

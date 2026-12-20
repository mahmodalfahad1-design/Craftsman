"use client";

import { useState } from "react";
import {
  Baby,
  Briefcase,
  Camera,
  Car,
  ChevronDown,
  Droplets,
  Fan,
  Flower2,
  GraduationCap,
  Hammer,
  HardHat,
  Home,
  Laptop,
  PawPrint,
  Plug,
  Scissors,
  Search,
  Shield,
  Shirt,
  Siren,
  Stethoscope,
  Truck,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { useApp } from "@/contexts/app-context";
import { CATEGORIES, type Category } from "@/lib/data";
import { cn } from "@/lib/utils";
import type { Nav } from "./shared";

const ICONS: Record<Category["icon"], LucideIcon> = {
  plumbing: Droplets,
  electrical: Zap,
  carpentry: Hammer,
  ac: Fan,
  home: Home,
  transport: Truck,
  emergency: Siren,
  appliances: Plug,
  auto: Car,
  construction: HardHat,
  gardening: Flower2,
  tech: Laptop,
  health: Stethoscope,
  beauty: Scissors,
  education: GraduationCap,
  family: Baby,
  events: Camera,
  laundry: Shirt,
  pets: PawPrint,
  security: Shield,
  professional: Briefcase,
};

export function CategoriesScreen({ nav }: { nav: Nav }) {
  const { t, pick, settings } = useApp();
  const [open, setOpen] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const visible = q
    ? CATEGORIES.filter((c) =>
        [c.label, ...c.subs.map((s) => s.label)].some(
          (l) => l.ar.toLowerCase().includes(q) || l.en.toLowerCase().includes(q),
        ),
      )
    : CATEGORIES;

  return (
    <div>
      <section className="mb-5 rounded-2xl bg-primary px-5 py-6 text-primary-foreground">
        <p className="text-sm opacity-80">{t("tagline")}</p>
        <h1 className="mt-1 text-balance text-2xl font-bold">{t("chooseCategory")}</h1>
        <p className="mt-1 text-sm leading-relaxed opacity-90">{t("homeSubtitle")}</p>
      </section>

      <div className="relative mb-4">
        <Search
          className="pointer-events-none absolute start-3 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
          aria-hidden
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={settings.lang === "ar" ? "ابحث عن خدمة أو مهنة..." : "Search for a service or trade..."}
          aria-label={settings.lang === "ar" ? "بحث في الخدمات" : "Search services"}
          className="h-12 w-full rounded-xl border bg-card ps-10 pe-4 text-base outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </div>

      {visible.length === 0 && (
        <p className="py-10 text-center text-muted-foreground">
          {settings.lang === "ar" ? "لا توجد نتائج مطابقة." : "No matching services."}
        </p>
      )}

      <ul className="flex flex-col gap-3" lang={settings.lang}>
        {visible.map((cat) => {
          const Icon = ICONS[cat.icon];
          const isOpen = open === cat.id;
          const urgent = cat.id === "emergency";
          return (
            <li key={cat.id} className="overflow-hidden rounded-2xl border bg-card">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : cat.id)}
                className="flex w-full items-center gap-3 p-4 text-start"
              >
                <span
                  className={cn(
                    "flex size-11 shrink-0 items-center justify-center rounded-xl",
                    urgent ? "bg-destructive text-destructive-foreground" : "bg-secondary text-primary",
                  )}
                >
                  <Icon className="size-5" aria-hidden />
                </span>
                <span className="flex-1 font-semibold">{pick(cat.label)}</span>
                <ChevronDown
                  className={cn("size-5 text-muted-foreground transition-transform", isOpen && "rotate-180")}
                  aria-hidden
                />
              </button>
              {isOpen && (
                <div className="flex flex-wrap gap-2 border-t bg-muted/50 p-4">
                  <button
                    type="button"
                    onClick={() => nav.push({ name: "location", cat: cat.id })}
                    className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
                  >
                    {t("allIn")}
                  </button>
                  {cat.subs.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => nav.push({ name: "location", cat: `${cat.id}|${s.id}` })}
                      className="rounded-full border bg-card px-4 py-2 text-sm font-medium"
                    >
                      {pick(s.label)}
                    </button>
                  ))}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

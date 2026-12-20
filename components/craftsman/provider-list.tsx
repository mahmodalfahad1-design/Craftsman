"use client";

import { useMemo, useState } from "react";
import { MapPin, UserRound } from "lucide-react";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty";
import { useApp } from "@/contexts/app-context";
import { findCategory, findSub } from "@/lib/data";
import { cn } from "@/lib/utils";
import { RatingBadge, ScreenHeader, VerifiedBadge, type Nav } from "./shared";

export function ProviderList({ nav, cat, sub }: { nav: Nav; cat: string; sub?: string }) {
  const { t, pick, providers } = useApp();
  const category = findCategory(cat);
  const [activeSub, setActiveSub] = useState<string | undefined>(sub);

  const list = useMemo(
    () =>
      providers
        .filter((p) =>
          activeSub ? p.subs.includes(activeSub) : p.subs.some((s) => s.startsWith(`${cat}.`)),
        )
        .sort((a, b) => a.distance - b.distance || b.rating - a.rating),
    [providers, cat, activeSub],
  );

  const chip = (selected: boolean) =>
    cn(
      "shrink-0 rounded-full border px-4 py-1.5 text-sm font-medium",
      selected ? "border-primary bg-primary text-primary-foreground" : "bg-card",
    );

  return (
    <div>
      <ScreenHeader
        title={category ? pick(category.label) : ""}
        subtitle={t("nearby")}
        onBack={nav.pop}
      />
      <div className="-mx-4 mb-4 flex gap-2 overflow-x-auto px-4 pb-1">
        <button type="button" className={chip(!activeSub)} onClick={() => setActiveSub(undefined)}>
          {t("all")}
        </button>
        {category?.subs.map((s) => (
          <button key={s.id} type="button" className={chip(activeSub === s.id)} onClick={() => setActiveSub(s.id)}>
            {pick(s.label)}
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <Empty>
          <EmptyHeader>
            <EmptyTitle>{t("noProviders")}</EmptyTitle>
            <EmptyDescription>{activeSub ? pick(findSub(activeSub)!.label) : ""}</EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <ul className="flex flex-col gap-3">
          {list.map((p) => (
            <li key={p.id}>
              <button
                type="button"
                onClick={() => nav.push({ name: "provider", id: p.id })}
                className="flex w-full items-start gap-3 rounded-2xl border bg-card p-4 text-start"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                  <UserRound className="size-6" aria-hidden />
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-2">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold">{pick(p.name)}</span>
                    {p.verified && <VerifiedBadge />}
                  </span>
                  <span className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                    {pick(p.bio)}
                  </span>
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                      <MapPin className="size-4" aria-hidden />
                      {p.distance.toFixed(1)} {t("km")}
                    </span>
                    <RatingBadge rating={p.rating} count={p.reviewCount} />
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

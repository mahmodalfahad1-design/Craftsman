"use client";

import { MapPin, MessageCircle, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useApp } from "@/contexts/app-context";
import { SEED_REVIEWS, SEED_PROVIDERS, findSub } from "@/lib/data";
import { RatingBadge, ScreenHeader, StarPicker, VerifiedBadge, type Nav } from "./shared";

export function ProviderProfileScreen({ nav, id }: { nav: Nav; id: string }) {
  const { t, pick, lang, getProvider, reviewsFor, bookings } = useApp();
  const provider = getProvider(id);
  if (!provider) return null;

  const mine = reviewsFor(id);
  const seeded = SEED_PROVIDERS.find((p) => p.id === id);
  const shownSeed = seeded ? SEED_REVIEWS.slice(0, Math.min(3, seeded.reviewCount)) : [];
  const existing = bookings.find(
    (b) => b.providerId === id && (b.status === "requested" || b.status === "confirmed"),
  );

  return (
    <div className="pb-24">
      <ScreenHeader title={pick(provider.name)} onBack={nav.pop} />

      <section className="flex flex-col items-center gap-3 rounded-2xl border bg-card p-5 text-center">
        <span className="flex size-20 items-center justify-center rounded-full bg-secondary text-primary">
          <UserRound className="size-10" aria-hidden />
        </span>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {provider.verified && <VerifiedBadge />}
          <RatingBadge rating={provider.rating} count={provider.reviewCount} />
        </div>
        <span className="inline-flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin className="size-4" aria-hidden />
          {provider.area ? `${provider.area} · ` : ""}
          {provider.distance.toFixed(1)} {t("km")}
        </span>
      </section>

      <section className="mt-5">
        <h2 className="mb-2 font-bold">{t("about")}</h2>
        <p className="text-pretty leading-relaxed text-muted-foreground">{pick(provider.bio)}</p>
      </section>

      <section className="mt-5">
        <h2 className="mb-2 font-bold">{t("services")}</h2>
        <div className="flex flex-wrap gap-2">
          {provider.subs.map((s) => {
            const sub = findSub(s);
            return sub ? (
              <span key={s} className="rounded-full bg-secondary px-3 py-1 text-sm text-secondary-foreground">
                {pick(sub.label)}
              </span>
            ) : null;
          })}
        </div>
      </section>

      {provider.photos.length > 0 && (
        <section className="mt-5">
          <h2 className="mb-2 font-bold">{t("gallery")}</h2>
          <div className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-1">
            {provider.photos.map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={i}
                src={src}
                alt={`${t("photoAlt")} ${i + 1}`}
                className="h-36 w-52 shrink-0 rounded-xl border object-cover"
              />
            ))}
          </div>
        </section>
      )}

      <section className="mt-5">
        <h2 className="mb-2 font-bold">{t("reviewsTitle")}</h2>
        {mine.length + shownSeed.length === 0 ? (
          <p className="text-sm text-muted-foreground">{t("noReviews")}</p>
        ) : (
          <ul className="flex flex-col gap-3">
            {mine.map((r) => (
              <li key={r.id} className="rounded-xl border bg-card p-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{t("you")}</span>
                  <StarPicker value={r.rating} size="size-4" />
                </div>
                {r.comment && <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{r.comment}</p>}
              </li>
            ))}
            {shownSeed.map((r, i) => (
              <li key={i} className="rounded-xl border bg-card p-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{r.author[lang]}</span>
                  <StarPicker value={r.rating} size="size-4" />
                </div>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{r.comment[lang]}</p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <div className="fixed inset-x-0 bottom-16 z-10 border-t bg-background/95 p-3 backdrop-blur">
        <div className="mx-auto flex max-w-xl gap-3">
          {provider.own ? (
            <p className="w-full py-2 text-center text-sm text-muted-foreground">{t("ownNote")}</p>
          ) : (
            <>
              <Button
                variant="outline"
                size="lg"
                className="flex-1"
                disabled={!existing}
                onClick={() => existing && nav.push({ name: "chat", bookingId: existing.id })}
              >
                <MessageCircle className="size-4" aria-hidden />
                {t("message")}
              </Button>
              <Button size="lg" className="flex-[2]" onClick={() => nav.push({ name: "book", providerId: id })}>
                {t("book")}
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

"use client";

import { BadgeCheck, ChevronLeft, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useApp } from "@/contexts/app-context";
import { cn } from "@/lib/utils";

export type Screen =
  | { name: "categories" }
  | { name: "location"; cat: string }
  | { name: "list"; cat: string; sub?: string }
  | { name: "provider"; id: string }
  | { name: "book"; providerId: string; sub?: string }
  | { name: "chat"; bookingId: string };

export interface Nav {
  push: (s: Screen) => void;
  pop: () => void;
  goTab: (tab: "home" | "bookings" | "emergency" | "profile") => void;
}

export function RatingBadge({ rating, count }: { rating: number; count: number }) {
  const { t } = useApp();
  if (count === 0) return null;
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2 py-0.5 text-sm font-semibold text-secondary-foreground">
      <Star className="size-3.5 fill-star text-star" aria-hidden />
      {rating.toFixed(1)}
      <span className="font-normal text-muted-foreground">
        ({count} {t("reviewsWord")})
      </span>
    </span>
  );
}

export function VerifiedBadge() {
  const { t } = useApp();
  return (
    <Badge className="gap-1 border-transparent bg-verified text-primary-foreground">
      <BadgeCheck className="size-3.5" aria-hidden />
      {t("verified")}
    </Badge>
  );
}

export function StarPicker({
  value,
  onChange,
  size = "size-8",
}: {
  value: number;
  onChange?: (v: number) => void;
  size?: string;
}) {
  return (
    <div className="flex gap-1" role={onChange ? "radiogroup" : "img"} aria-label={`${value}/5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          disabled={!onChange}
          onClick={() => onChange?.(n)}
          aria-label={`${n}`}
          className="disabled:cursor-default"
        >
          <Star
            className={cn(size, n <= value ? "fill-star text-star" : "text-border")}
            aria-hidden
          />
        </button>
      ))}
    </div>
  );
}

export function ScreenHeader({
  title,
  subtitle,
  onBack,
}: {
  title: string;
  subtitle?: string;
  onBack?: () => void;
}) {
  const { t } = useApp();
  return (
    <header className="flex items-center gap-2 pb-4">
      {onBack && (
        <Button variant="ghost" size="icon" onClick={onBack} aria-label={t("back")}>
          <ChevronLeft className="size-5 rtl:rotate-180" />
        </Button>
      )}
      <div className="min-w-0">
        <h1 className="text-balance text-xl font-bold leading-tight">{title}</h1>
        {subtitle && <p className="text-sm leading-relaxed text-muted-foreground">{subtitle}</p>}
      </div>
    </header>
  );
}

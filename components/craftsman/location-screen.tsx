"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { useApp } from "@/contexts/app-context";
import { findCategory } from "@/lib/data";
import { ScreenHeader, type Nav } from "./shared";

export function LocationScreen({ nav, cat }: { nav: Nav; cat: string }) {
  const { t, pick, setLocation } = useApp();
  const [catId, subId] = cat.split("|");
  const category = findCategory(catId);
  const [busy, setBusy] = useState(false);
  const [denied, setDenied] = useState(false);

  const proceed = () => nav.push({ name: "list", cat: catId, sub: subId });

  const locate = () => {
    if (!("geolocation" in navigator)) {
      setDenied(true);
      return;
    }
    setBusy(true);
    setDenied(false);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setBusy(false);
        proceed();
      },
      () => {
        setBusy(false);
        setDenied(true);
      },
      { timeout: 10000 },
    );
  };

  return (
    <div>
      <ScreenHeader
        title={category ? pick(category.label) : ""}
        onBack={nav.pop}
      />
      <div className="flex flex-col items-center gap-4 rounded-2xl border bg-card px-6 py-10 text-center">
        <span className="flex size-16 items-center justify-center rounded-full bg-secondary text-primary">
          <MapPin className="size-8" aria-hidden />
        </span>
        <h2 className="text-xl font-bold">{t("locTitle")}</h2>
        <p className="text-pretty leading-relaxed text-muted-foreground">{t("locDesc")}</p>
        {denied && (
          <p role="alert" className="text-sm text-destructive">
            {t("locDenied")}
          </p>
        )}
        <Button size="lg" className="w-full" onClick={locate} disabled={busy}>
          {busy ? (
            <>
              <Spinner /> {t("locating")}
            </>
          ) : (
            t("useLocation")
          )}
        </Button>
        <Button
          variant="ghost"
          className="w-full"
          onClick={() => {
            setLocation(null);
            proceed();
          }}
        >
          {t("continueWithout")}
        </Button>
      </div>
    </div>
  );
}

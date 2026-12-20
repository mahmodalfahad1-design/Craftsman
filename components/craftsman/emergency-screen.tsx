"use client";

import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useApp } from "@/contexts/app-context";
import { EMERGENCY_REGIONS } from "@/lib/data";
import { ScreenHeader } from "./shared";

export function EmergencyScreen() {
  const { t, pick, settings, updateSettings } = useApp();
  const region = EMERGENCY_REGIONS.find((r) => r.id === settings.region) ?? EMERGENCY_REGIONS[0];

  return (
    <div>
      <ScreenHeader title={t("emergencyTitle")} subtitle={t("emergencyDesc")} />
      <Field className="mb-4">
        <FieldLabel>{t("region")}</FieldLabel>
        <Select value={region.id} onValueChange={(v) => updateSettings({ region: v })}>
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {EMERGENCY_REGIONS.map((r) => (
              <SelectItem key={r.id} value={r.id}>
                {pick(r.label)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <ul className="flex flex-col gap-3">
        {region.numbers.map((n) => (
          <li key={n.label.en} className="flex items-center justify-between gap-3 rounded-2xl border bg-card p-4">
            <div>
              <p className="font-semibold">{pick(n.label)}</p>
              <p dir="ltr" className="text-start text-2xl font-bold text-destructive">
                {n.number}
              </p>
            </div>
            <Button asChild variant="destructive" size="lg">
              <a href={`tel:${n.number}`}>
                <Phone className="size-4" aria-hidden />
                {t("call")}
              </a>
            </Button>
          </li>
        ))}
      </ul>
    </div>
  );
}

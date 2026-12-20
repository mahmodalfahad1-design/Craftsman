"use client";

import { useState } from "react";
import { notify } from "@/lib/notify";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { useApp } from "@/contexts/app-context";
import { findSub } from "@/lib/data";
import { ScreenHeader, type Nav } from "./shared";

export function BookingForm({ nav, providerId, sub }: { nav: Nav; providerId: string; sub?: string }) {
  const { t, pick, getProvider, addBooking } = useApp();
  const provider = getProvider(providerId);
  const [service, setService] = useState(sub ?? provider?.subs[0] ?? "");
  const [when, setWhen] = useState("");
  const [details, setDetails] = useState("");

  if (!provider) return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!service || !when) return;
    const id = addBooking({ providerId, sub: service, when, details: details.trim().slice(0, 500) });
    notify.success(t("bookingSent"));
    nav.goTab("bookings");
    void id;
  };

  return (
    <form onSubmit={submit}>
      <ScreenHeader title={t("bookingTitle")} subtitle={pick(provider.name)} onBack={nav.pop} />
      <FieldGroup>
        <Field>
          <FieldLabel>{t("chooseService")}</FieldLabel>
          <RadioGroup value={service} onValueChange={setService} className="gap-2">
            {provider.subs.map((s) => {
              const label = findSub(s);
              return (
                <label
                  key={s}
                  htmlFor={`svc-${s}`}
                  className="flex items-center gap-3 rounded-xl border bg-card p-3 text-sm font-medium"
                >
                  <RadioGroupItem id={`svc-${s}`} value={s} />
                  {label ? pick(label.label) : s}
                </label>
              );
            })}
          </RadioGroup>
        </Field>
        <Field>
          <FieldLabel htmlFor="when">{t("preferredTime")}</FieldLabel>
          <Input
            id="when"
            type="datetime-local"
            required
            value={when}
            onChange={(e) => setWhen(e.target.value)}
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="details">{t("details")}</FieldLabel>
          <Textarea
            id="details"
            rows={4}
            maxLength={500}
            placeholder={t("detailsPh")}
            value={details}
            onChange={(e) => setDetails(e.target.value)}
          />
        </Field>
        <Button type="submit" size="lg" disabled={!service || !when}>
          {t("submitBooking")}
        </Button>
      </FieldGroup>
    </form>
  );
}

"use client";

import { useRef, useState } from "react";
import { ImagePlus, UserRound, X } from "lucide-react";
import { notify } from "@/lib/notify";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { usePiAuth } from "@/contexts/pi-auth-context";
import { isVerified, useApp, type ProviderProfile } from "@/contexts/app-context";
import { CATEGORIES } from "@/lib/data";
import { ScreenHeader, VerifiedBadge } from "./shared";

function resizeImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const scale = Math.min(1, 200 / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext("2d")?.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/jpeg", 0.5));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("image"));
    };
    img.src = url;
  });
}

export function ProfileScreen() {
  const { t, pick, settings, updateSettings, providerProfile, saveProviderProfile } = useApp();
  const { user } = usePiAuth();
  const [draft, setDraft] = useState<ProviderProfile>(providerProfile);
  const fileRef = useRef<HTMLInputElement>(null);

  const patch = (p: Partial<ProviderProfile>) => setDraft((d) => ({ ...d, ...p }));

  const toggleNotifications = async (on: boolean) => {
    if (on && typeof Notification !== "undefined" && Notification.permission === "default") {
      try {
        await Notification.requestPermission();
      } catch {
        // Permission prompt unavailable; in-app alerts still work.
      }
    }
    updateSettings({ notifications: on });
  };

  const addPhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file || !file.type.startsWith("image/")) return;
    if (draft.photos.length >= 3) {
      notify(t("maxPhotos"));
      return;
    }
    try {
      const data = await resizeImage(file);
      patch({ photos: [...draft.photos, data] });
    } catch {
      notify.error(t("saveError"));
    }
  };

  const save = () => {
    saveProviderProfile({
      ...draft,
      name: draft.name.trim().slice(0, 60),
      bio: draft.bio.trim().slice(0, 400),
      area: draft.area.trim().slice(0, 60),
    });
    notify.success(t("saved"));
  };

  const verified = isVerified(draft);
  const allSubs = CATEGORIES.flatMap((c) => c.subs);

  return (
    <div className="pb-6">
      <ScreenHeader title={t("profile")} />

      <section className="flex items-center gap-3 rounded-2xl border bg-card p-4">
        <span className="flex size-12 items-center justify-center rounded-full bg-secondary text-primary">
          <UserRound className="size-6" aria-hidden />
        </span>
        <div>
          <p className="text-sm text-muted-foreground">{t("piAccount")}</p>
          <p className="font-semibold" dir="ltr">
            {user?.username ?? ""}
          </p>
        </div>
      </section>

      <section className="mt-4 flex flex-col gap-4 rounded-2xl border bg-card p-4">
        <Field>
          <FieldLabel>{t("language")}</FieldLabel>
          <ToggleGroup
            type="single"
            variant="outline"
            value={settings.lang}
            onValueChange={(v) => v && updateSettings({ lang: v as "ar" | "en" })}
            className="w-full"
          >
            <ToggleGroupItem value="ar" className="flex-1">
              {t("arabic")}
            </ToggleGroupItem>
            <ToggleGroupItem value="en" className="flex-1">
              {t("english")}
            </ToggleGroupItem>
          </ToggleGroup>
        </Field>
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="font-medium">{t("notifications")}</p>
            <p className="text-sm text-muted-foreground">{t("notificationsDesc")}</p>
          </div>
          <Switch
            checked={settings.notifications}
            onCheckedChange={toggleNotifications}
            aria-label={t("notifications")}
          />
        </div>
      </section>

      <section className="mt-4 rounded-2xl border bg-card p-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="font-bold">{t("providerMode")}</h2>
            <p className="text-sm text-muted-foreground">{t("providerModeDesc")}</p>
          </div>
          <Switch
            checked={draft.active}
            onCheckedChange={(v) => {
              patch({ active: v });
              saveProviderProfile({ ...draft, active: v });
            }}
            aria-label={t("providerMode")}
          />
        </div>

        {draft.active && (
          <FieldGroup className="mt-4">
            <Field>
              <FieldLabel htmlFor="pname">{t("name")}</FieldLabel>
              <Input id="pname" maxLength={60} value={draft.name} onChange={(e) => patch({ name: e.target.value })} />
            </Field>
            <Field>
              <FieldLabel htmlFor="pbio">{t("bio")}</FieldLabel>
              <Textarea id="pbio" rows={3} maxLength={400} value={draft.bio} onChange={(e) => patch({ bio: e.target.value })} />
            </Field>
            <Field>
              <FieldLabel htmlFor="parea">{t("area")}</FieldLabel>
              <Input id="parea" maxLength={60} value={draft.area} onChange={(e) => patch({ area: e.target.value })} />
            </Field>
            <Field>
              <FieldLabel>{t("categories")}</FieldLabel>
              <ToggleGroup
                type="multiple"
                variant="outline"
                value={draft.subs}
                onValueChange={(v) => patch({ subs: v })}
                className="flex-wrap justify-start"
              >
                {allSubs.map((s) => (
                  <ToggleGroupItem key={s.id} value={s.id} className="rounded-full px-3 text-sm">
                    {pick(s.label)}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </Field>
            <Field>
              <FieldLabel>{t("workPhotos")}</FieldLabel>
              <div className="flex flex-wrap gap-3">
                {draft.photos.map((src, i) => (
                  <div key={i} className="relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src} alt={`${t("photoAlt")} ${i + 1}`} className="size-24 rounded-xl border object-cover" />
                    <button
                      type="button"
                      aria-label={t("back")}
                      onClick={() => patch({ photos: draft.photos.filter((_, j) => j !== i) })}
                      className="absolute -end-2 -top-2 rounded-full bg-destructive p-1 text-destructive-foreground"
                    >
                      <X className="size-3" />
                    </button>
                  </div>
                ))}
                {draft.photos.length < 3 && (
                  <button
                    type="button"
                    onClick={() => fileRef.current?.click()}
                    className="flex size-24 flex-col items-center justify-center gap-1 rounded-xl border border-dashed text-xs text-muted-foreground"
                  >
                    <ImagePlus className="size-5" aria-hidden />
                    {t("addPhoto")}
                  </button>
                )}
                <input ref={fileRef} type="file" accept="image/*" className="sr-only" onChange={addPhoto} tabIndex={-1} />
              </div>
            </Field>
            <div className="flex items-start gap-2 rounded-xl bg-secondary p-3 text-sm leading-relaxed">
              {verified ? <VerifiedBadge /> : <p className="text-muted-foreground">{t("verifyHint")}</p>}
            </div>
            <Button size="lg" onClick={save}>
              {t("save")}
            </Button>
          </FieldGroup>
        )}
      </section>
    </div>
  );
}

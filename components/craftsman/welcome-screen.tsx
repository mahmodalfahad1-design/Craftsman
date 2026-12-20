"use client";

import { useState } from "react";
import { BadgeCheck, MapPin, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useApp } from "@/contexts/app-context";

const COPY = {
  ar: {
    tagline: "حرفيّو منطقتك، بلمسة واحدة",
    welcome: "مرحبًا بك",
    signedIn: "تم تسجيل دخولك عبر حساب Pi الرسمي",
    f1: "حرفيون موثّقون قريبون منك",
    f2: "حجز مباشر ومحادثة داخل التطبيق",
    f3: "خدمات الطوارئ حسب منطقتك",
    agree: "أوافق على شروط الاستخدام وسياسة الخصوصية",
    terms: "عرض الشروط والخصوصية",
    hide: "إخفاء",
    start: "ابدأ",
    langBtn: "English",
    legal: [
      "التطبيق وسيط يربط المستخدمين بمزوّدي الخدمات، وليس طرفًا في الاتفاق بينهم.",
      "نستخدم اسم المستخدم في Pi وبياناتك داخل التطبيق (الحجوزات، الرسائل، التقييمات) لتشغيل الخدمة فقط.",
      "موقعك يُستخدم لعرض الأقرب إليك ولا يُشارك مع أطراف أخرى.",
      "لا نطلب كلمة مرور Pi أو عبارة الاسترداد أبدًا، ولا تشاركها مع أحد.",
      "يُمنع المحتوى المسيء أو المضلّل، ويحق لنا إيقاف الحسابات المخالفة.",
    ],
  },
  en: {
    tagline: "Local craftsmen, one tap away",
    welcome: "Welcome",
    signedIn: "You are signed in with your official Pi account",
    f1: "Verified craftsmen near you",
    f2: "Direct booking and in-app chat",
    f3: "Emergency services for your region",
    agree: "I agree to the Terms of Use and Privacy Policy",
    terms: "View terms and privacy",
    hide: "Hide",
    start: "Get started",
    langBtn: "العربية",
    legal: [
      "The app is a marketplace that connects users with service providers and is not a party to their agreements.",
      "We use your Pi username and your in-app data (bookings, messages, reviews) only to run the service.",
      "Your location is used to show who is closest and is not shared with third parties.",
      "We never ask for your Pi password or passphrase. Never share them with anyone.",
      "Abusive or misleading content is prohibited and violating accounts may be suspended.",
    ],
  },
} as const;

export function WelcomeScreen() {
  const { lang, updateSettings, acceptConsent } = useApp();
  const c = COPY[lang];
  const [agreed, setAgreed] = useState(false);
  const [showTerms, setShowTerms] = useState(false);

  return (
    <div className="mx-auto flex min-h-dvh max-w-xl flex-col px-6 py-8" lang={lang}>
      <div className="flex justify-end">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => updateSettings({ lang: lang === "ar" ? "en" : "ar" })}
        >
          {c.langBtn}
        </Button>
      </div>

      <section className="flex flex-1 flex-col items-center justify-center gap-6 text-center">
        <div className="flex items-center gap-3" aria-hidden>
          <span className="flex size-20 items-center justify-center rounded-3xl bg-primary text-4xl font-bold text-primary-foreground shadow-lg">
            م
          </span>
          <span className="flex size-12 items-center justify-center rounded-full border-2 border-primary font-serif text-2xl font-bold text-primary">
            π
          </span>
        </div>

        <div className="flex flex-col gap-2">
          <p className="text-sm text-muted-foreground">{c.welcome}</p>
          <h1 className="text-balance text-4xl font-bold">
            مُعلِم <span className="font-normal text-muted-foreground">Craftsman</span>
          </h1>
          <p className="text-pretty text-muted-foreground">{c.tagline}</p>
        </div>

        <p className="flex items-center gap-2 rounded-full border bg-card px-4 py-2 text-sm">
          <ShieldCheck className="size-4 text-primary" aria-hidden />
          {c.signedIn}
        </p>

        <ul className="flex w-full flex-col gap-3 text-start">
          {[
            { icon: BadgeCheck, text: c.f1 },
            { icon: MapPin, text: c.f2 },
            { icon: ShieldCheck, text: c.f3 },
          ].map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-3 rounded-xl border bg-card p-3">
              <Icon className="size-5 shrink-0 text-primary" aria-hidden />
              <span className="text-sm">{text}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="flex flex-col gap-3 pt-6">
        <button
          type="button"
          className="self-start text-sm text-primary underline"
          aria-expanded={showTerms}
          onClick={() => setShowTerms((v) => !v)}
        >
          {showTerms ? c.hide : c.terms}
        </button>
        {showTerms && (
          <ul className="flex max-h-48 list-disc flex-col gap-2 overflow-y-auto rounded-xl border bg-card p-4 ps-8 text-sm leading-relaxed">
            {c.legal.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        )}
        <label className="flex items-start gap-3 text-sm">
          <input
            type="checkbox"
            className="mt-1 size-5 accent-[var(--primary)]"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
          />
          <span>{c.agree}</span>
        </label>
        <Button size="lg" disabled={!agreed} onClick={acceptConsent}>
          {c.start}
        </Button>
      </div>
    </div>
  );
}

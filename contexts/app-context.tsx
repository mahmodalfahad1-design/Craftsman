"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { notify as toast } from "@/lib/notify";
import { pi } from "@/lib/pi";
import { dictionaries, type Lang, type TKey } from "@/lib/i18n";
import {
  AUTO_REPLIES,
  SEED_PROVIDERS,
  guessRegion,
  type Bi,
} from "@/lib/data";

export type BookingStatus = "requested" | "confirmed" | "completed" | "cancelled";

export interface Booking {
  id: string;
  providerId: string;
  providerName: Bi;
  sub: string;
  when: string;
  details: string;
  status: BookingStatus;
  createdAt: number;
  reviewed: boolean;
}
export interface Message {
  from: "me" | "them";
  text: string;
  at: number;
}
export interface Review {
  id: string;
  providerId: string;
  rating: number;
  comment: string;
  at: number;
}
export interface ProviderProfile {
  name: string;
  bio: string;
  area: string;
  subs: string[];
  photos: string[];
  active: boolean;
}
export interface Settings {
  lang: Lang;
  region: string;
  notifications: boolean;
}
export interface Provider {
  id: string;
  name: Bi;
  bio: Bi;
  subs: string[];
  rating: number;
  reviewCount: number;
  verified: boolean;
  distance: number;
  photos: string[];
  area?: string;
  own: boolean;
}
export interface UserLocation {
  lat: number;
  lng: number;
}

export function isVerified(p: ProviderProfile) {
  return (
    p.name.trim().length > 1 &&
    p.bio.trim().length >= 20 &&
    p.area.trim().length > 1 &&
    p.subs.length > 0 &&
    p.photos.length > 0
  );
}

const EMPTY_PROVIDER: ProviderProfile = {
  name: "",
  bio: "",
  area: "",
  subs: [],
  photos: [],
  active: false,
};

interface AppContextType {
  loaded: boolean;
  lang: Lang;
  t: (key: TKey) => string;
  pick: (b: Bi) => string;
  settings: Settings;
  updateSettings: (patch: Partial<Settings>) => void;
  location: UserLocation | null;
  setLocation: (l: UserLocation | null) => void;
  providers: Provider[];
  getProvider: (id: string) => Provider | undefined;
  bookings: Booking[];
  addBooking: (b: Pick<Booking, "providerId" | "sub" | "when" | "details">) => string;
  updateBooking: (id: string, patch: Partial<Booking>) => void;
  messages: Record<string, Message[]>;
  sendMessage: (bookingId: string, text: string) => void;
  reviews: Review[];
  reviewsFor: (providerId: string) => Review[];
  addReview: (r: Omit<Review, "id" | "at">) => void;
  providerProfile: ProviderProfile;
  saveProviderProfile: (p: ProviderProfile) => void;
  notify: (title: string, body?: string) => void;
  consented: boolean;
  acceptConsent: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const uid = () => Math.random().toString(36).slice(2, 10);

const defaultSettings = (): Settings => ({
  lang: "ar",
  region: "EG",
  notifications: false,
});

// Staggered delays keep us under the backend write rate limits.
const SAVE_DELAYS: Record<string, number> = {
  settings: 2500,
  bookings: 5500,
  messages: 8000,
  reviews: 10500,
  provider: 13000,
  consent: 15500,
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [loaded, setLoaded] = useState(false);
  const [settings, setSettings] = useState<Settings>(defaultSettings);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [messages, setMessages] = useState<Record<string, Message[]>>({});
  const [reviews, setReviews] = useState<Review[]>([]);
  const [providerProfile, setProviderProfile] = useState<ProviderProfile>(EMPTY_PROVIDER);
  const [location, setLocation] = useState<UserLocation | null>(null);
  const [consented, setConsented] = useState(false);
  const confirmTimers = useRef<Set<string>>(new Set());

  const lang = settings.lang;
  const t = useCallback((key: TKey) => dictionaries[lang][key], [lang]);
  const pick = useCallback((b: Bi) => b[lang], [lang]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  // Load saved data from the user's Pi account.
  useEffect(() => {
    let cancelled = false;
    let timedOut = false;
    // Never leave the user on a spinner if the saved-data request stalls.
    const fallback = setTimeout(() => {
      timedOut = true;
      setSettings((prev) => ({ ...prev, region: guessRegion() }));
      setLoaded(true);
    }, 12000);
    (async () => {
      try {
        const [s, b, m, r, p, c] = await Promise.all([
          pi.userState.get("settings"),
          pi.userState.get("bookings"),
          pi.userState.get("messages"),
          pi.userState.get("reviews"),
          pi.userState.get("provider"),
          pi.userState.get("consent"),
        ]);
        if (cancelled || timedOut) return;
        setConsented((c?.blob as { accepted?: boolean } | undefined)?.accepted === true);
        const sb = (s?.blob ?? {}) as Partial<Settings>;
        const base = defaultSettings();
        setSettings({
          lang: sb.lang === "en" || sb.lang === "ar" ? sb.lang : base.lang,
          region:
            typeof sb.region === "string" && sb.region ? sb.region : guessRegion(),
          notifications: sb.notifications === true,
        });
        if (b?.blob && Array.isArray((b.blob as any).items)) {
          setBookings(
            (b.blob as any).items.filter(
              (x: any) => x && typeof x.id === "string" && x.providerName && typeof x.providerName === "object",
            ),
          );
        }
        if (m?.blob && (m.blob as any).map && typeof (m.blob as any).map === "object") {
          setMessages((m.blob as any).map);
        }
        if (r?.blob && Array.isArray((r.blob as any).items)) {
          setReviews((r.blob as any).items.filter((x: any) => x && typeof x.providerId === "string"));
        }
        if (p?.blob && typeof p.blob === "object") {
          const pb = p.blob as Partial<ProviderProfile>;
          setProviderProfile({
            name: typeof pb.name === "string" ? pb.name : "",
            bio: typeof pb.bio === "string" ? pb.bio : "",
            area: typeof pb.area === "string" ? pb.area : "",
            subs: Array.isArray(pb.subs) ? pb.subs.filter((x) => typeof x === "string") : [],
            photos: Array.isArray(pb.photos) ? pb.photos.filter((x) => typeof x === "string") : [],
            active: pb.active === true,
          });
        }
        if (!s) setSettings((prev) => ({ ...prev, region: guessRegion() }));
      } catch (e) {
        console.error("Failed to load saved data", e);
      } finally {
        clearTimeout(fallback);
        if (!cancelled) setLoaded(true);
      }
    })();
    return () => {
      cancelled = true;
      clearTimeout(fallback);
    };
  }, []);

  // Debounced write-through saves, one slice per key.
  const useSave = (key: string, value: unknown) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useEffect(() => {
      if (!loaded) return;
      let attempts = 0;
      const run = async () => {
        try {
          await pi.userState.set(key, value as any);
        } catch (e) {
          attempts += 1;
          if (attempts === 1) toast.error(dictionaries[lang].saveError);
          if (attempts < 3) timer = setTimeout(run, 8000 * attempts);
        }
      };
      let timer = setTimeout(run, SAVE_DELAYS[key]);
      return () => clearTimeout(timer);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [value, loaded]);
  };
  useSave("settings", settings);
  useSave("bookings", useMemo(() => ({ items: bookings }), [bookings]));
  useSave("messages", useMemo(() => ({ map: messages }), [messages]));
  useSave("reviews", useMemo(() => ({ items: reviews }), [reviews]));
  useSave("provider", providerProfile);
  useSave("consent", useMemo(() => ({ accepted: consented }), [consented]));
  const acceptConsent = useCallback(() => setConsented(true), []);

  const notify = useCallback(
    (title: string, body?: string) => {
      toast(title, { description: body });
      if (
        settings.notifications &&
        typeof Notification !== "undefined" &&
        Notification.permission === "granted"
      ) {
        try {
          new Notification(title, { body });
        } catch {
          // Some embedded browsers block the constructor.
        }
      }
    },
    [settings.notifications],
  );

  const updateSettings = useCallback((patch: Partial<Settings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  const addReview = useCallback((r: Omit<Review, "id" | "at">) => {
    setReviews((prev) => [...prev, { ...r, id: uid(), at: Date.now() }]);
  }, []);
  const reviewsFor = useCallback(
    (providerId: string) =>
      reviews.filter((r) => r.providerId === providerId).sort((a, b) => b.at - a.at),
    [reviews],
  );

  const providers = useMemo<Provider[]>(() => {
    const seeded: Provider[] = SEED_PROVIDERS.map((p) => {
      const mine = reviews.filter((r) => r.providerId === p.id);
      const total = p.reviewCount + mine.length;
      const rating =
        (p.rating * p.reviewCount + mine.reduce((s, r) => s + r.rating, 0)) / total;
      return {
        id: p.id,
        name: p.name,
        bio: p.bio,
        subs: p.subs,
        rating,
        reviewCount: total,
        verified: p.verified,
        distance: Math.hypot(p.dx, p.dy),
        photos: Array.from({ length: p.photos }, (_, i) => `/placeholder.svg?height=240&width=320&q=${p.id}-${i}`),
        own: false,
      };
    });
    if (providerProfile.active && providerProfile.subs.length > 0) {
      const mine = reviews.filter((r) => r.providerId === "own");
      seeded.push({
        id: "own",
        name: { ar: providerProfile.name, en: providerProfile.name },
        bio: { ar: providerProfile.bio, en: providerProfile.bio },
        subs: providerProfile.subs,
        rating: mine.length ? mine.reduce((s, r) => s + r.rating, 0) / mine.length : 0,
        reviewCount: mine.length,
        verified: isVerified(providerProfile),
        distance: 0.7,
        photos: providerProfile.photos,
        area: providerProfile.area,
        own: true,
      });
    }
    return seeded;
  }, [reviews, providerProfile]);

  const getProvider = useCallback(
    (id: string) => providers.find((p) => p.id === id),
    [providers],
  );

  const addBooking = useCallback<AppContextType["addBooking"]>(
    (b) => {
      const id = uid();
      const provider = providers.find((p) => p.id === b.providerId);
      setBookings((prev) => [
        {
          id,
          ...b,
          providerName: provider?.name ?? { ar: "", en: "" },
          status: "requested",
          createdAt: Date.now(),
          reviewed: false,
        },
        ...prev,
      ]);
      return id;
    },
    [providers],
  );

  const updateBooking = useCallback((id: string, patch: Partial<Booking>) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, ...patch } : b)));
  }, []);

  const pushMessage = useCallback((bookingId: string, m: Message) => {
    setMessages((prev) => ({ ...prev, [bookingId]: [...(prev[bookingId] ?? []), m] }));
  }, []);

  const sendMessage = useCallback(
    (bookingId: string, text: string) => {
      pushMessage(bookingId, { from: "me", text, at: Date.now() });
      const reply = AUTO_REPLIES[Math.floor(Math.random() * AUTO_REPLIES.length)];
      setTimeout(() => {
        pushMessage(bookingId, { from: "them", text: reply[lang], at: Date.now() });
        notify(dictionaries[lang].notifyMessage, reply[lang]);
      }, 2500);
    },
    [lang, notify, pushMessage],
  );

  // Craftsmen confirm requested bookings shortly after they arrive.
  useEffect(() => {
    if (!loaded) return;
    bookings.forEach((b) => {
      if (b.status !== "requested" || confirmTimers.current.has(b.id)) return;
      confirmTimers.current.add(b.id);
      setTimeout(() => {
        setBookings((prev) =>
          prev.map((x) => (x.id === b.id && x.status === "requested" ? { ...x, status: "confirmed" } : x)),
        );
        notify(dictionaries[lang].notifyConfirmed, b.providerName[lang]);
      }, 5000);
    });
  }, [bookings, loaded, lang, notify]);

  const value: AppContextType = {
    loaded,
    lang,
    t,
    pick,
    settings,
    updateSettings,
    location,
    setLocation,
    providers,
    getProvider,
    bookings,
    addBooking,
    updateBooking,
    messages,
    sendMessage,
    reviews,
    reviewsFor,
    addReview,
    providerProfile,
    saveProviderProfile: setProviderProfile,
    notify,
    consented,
    acceptConsent,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}

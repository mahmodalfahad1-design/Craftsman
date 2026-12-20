"use client";

import { useCallback, useState } from "react";
import { CalendarCheck, Home, Siren, UserRound, type LucideIcon } from "lucide-react";
import { Notifier } from "@/components/craftsman/notifier";
import { Spinner } from "@/components/ui/spinner";
import { useApp } from "@/contexts/app-context";
import { cn } from "@/lib/utils";
import { BookingForm } from "./booking-form";
import { BookingsScreen } from "./bookings-screen";
import { CategoriesScreen } from "./categories-screen";
import { ChatScreen } from "./chat-screen";
import { EmergencyScreen } from "./emergency-screen";
import { LocationScreen } from "./location-screen";
import { ProfileScreen } from "./profile-screen";
import { ProviderList } from "./provider-list";
import { ProviderProfileScreen } from "./provider-profile";
import type { Nav, Screen } from "./shared";
import { WelcomeScreen } from "./welcome-screen";

type Tab = "home" | "bookings" | "emergency" | "profile";

const TABS: { id: Tab; key: "tabHome" | "tabBookings" | "tabEmergency" | "tabProfile"; icon: LucideIcon }[] = [
  { id: "home", key: "tabHome", icon: Home },
  { id: "bookings", key: "tabBookings", icon: CalendarCheck },
  { id: "emergency", key: "tabEmergency", icon: Siren },
  { id: "profile", key: "tabProfile", icon: UserRound },
];

export function AppShell() {
  const { t, loaded, lang, consented } = useApp();
  const [tab, setTab] = useState<Tab>("home");
  const [stack, setStack] = useState<Screen[]>([{ name: "categories" }]);

  const nav: Nav = {
    push: useCallback((s) => setStack((st) => [...st, s]), []),
    pop: useCallback(() => setStack((st) => (st.length > 1 ? st.slice(0, -1) : st)), []),
    goTab: useCallback((next) => {
      setTab(next);
      setStack([{ name: "categories" }]);
    }, []),
  };

  const screen = stack[stack.length - 1];

  const renderHome = () => {
    switch (screen.name) {
      case "categories":
        return <CategoriesScreen nav={nav} />;
      case "location":
        return <LocationScreen nav={nav} cat={screen.cat} />;
      case "list":
        return <ProviderList nav={nav} cat={screen.cat} sub={screen.sub} />;
      case "provider":
        return <ProviderProfileScreen nav={nav} id={screen.id} />;
      case "book":
        return <BookingForm nav={nav} providerId={screen.providerId} sub={screen.sub} />;
      case "chat":
        return <ChatScreen nav={nav} bookingId={screen.bookingId} />;
    }
  };

  const renderTab = () => {
    if (tab === "bookings") {
      return screen.name === "chat" ? renderHome() : <BookingsScreen nav={nav} />;
    }
    if (tab === "emergency") return <EmergencyScreen />;
    if (tab === "profile") return <ProfileScreen />;
    return renderHome();
  };

  if (!loaded) {
    return (
      <div className="flex min-h-dvh items-center justify-center" role="status" aria-label="Loading">
        <Spinner className="size-8 text-primary" />
      </div>
    );
  }

  if (!consented) {
    return (
      <>
        <WelcomeScreen />
        <Notifier />
      </>
    );
  }

  return (
    <div className="mx-auto min-h-dvh max-w-xl" lang={lang}>
      <header className="sticky top-0 z-20 flex items-center gap-2 border-b bg-background/95 px-4 py-3 backdrop-blur">
        <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">
          م
        </span>
        <span className="font-bold">
          {t("appName")} <span className="font-normal text-muted-foreground">Craftsman</span>
        </span>
      </header>

      <main className="px-4 pb-28 pt-4">{renderTab()}</main>

      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-20 border-t bg-card"
      >
        <ul className="mx-auto flex max-w-xl">
          {TABS.map(({ id, key, icon: Icon }) => (
            <li key={id} className="flex-1">
              <button
                type="button"
                aria-current={tab === id ? "page" : undefined}
                onClick={() => nav.goTab(id)}
                className={cn(
                  "flex h-16 w-full flex-col items-center justify-center gap-1 text-xs font-medium",
                  tab === id ? "text-primary" : "text-muted-foreground",
                  id === "emergency" && tab !== id && "text-destructive",
                )}
              >
                <Icon className="size-5" aria-hidden />
                {t(key)}
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <Notifier />
    </div>
  );
}

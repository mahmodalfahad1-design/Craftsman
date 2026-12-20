"use client";

import { AppProvider } from "@/contexts/app-context";
import { AppShell } from "@/components/craftsman/app-shell";

export default function HomePage() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}

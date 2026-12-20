"use client";

import { useSyncExternalStore } from "react";
import { dismiss, getServerSnapshot, getSnapshot, subscribe } from "@/lib/notify";
import { cn } from "@/lib/utils";

export function Notifier() {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 top-3 z-[100] flex flex-col items-center gap-2 px-4"
    >
      {items.map((item) => (
        <div
          key={item.id}
          role={item.kind === "error" ? "alert" : "status"}
          onClick={() => dismiss(item.id)}
          className={cn(
            "pointer-events-auto w-full max-w-sm cursor-pointer rounded-lg border px-4 py-3 text-sm shadow-lg",
            item.kind === "error"
              ? "border-destructive bg-destructive text-destructive-foreground"
              : "border-border bg-card text-card-foreground",
          )}
        >
          <p className="font-medium">{item.title}</p>
          {item.description ? (
            <p className="mt-1 opacity-80">{item.description}</p>
          ) : null}
        </div>
      ))}
    </div>
  );
}

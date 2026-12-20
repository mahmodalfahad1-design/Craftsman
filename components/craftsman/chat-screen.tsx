"use client";

import { useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useApp } from "@/contexts/app-context";
import { cn } from "@/lib/utils";
import { ScreenHeader, type Nav } from "./shared";

export function ChatScreen({ nav, bookingId }: { nav: Nav; bookingId: string }) {
  const { t, pick, bookings, messages, sendMessage } = useApp();
  const booking = bookings.find((b) => b.id === bookingId);
  const list = messages[bookingId] ?? [];
  const [text, setText] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [list.length]);

  if (!booking) return null;

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const value = text.trim().slice(0, 1000);
    if (!value) return;
    sendMessage(bookingId, value);
    setText("");
  };

  return (
    <div className="flex min-h-[calc(100dvh-9rem)] flex-col">
      <ScreenHeader title={pick(booking.providerName)} subtitle={t("chat")} onBack={nav.pop} />
      <div className="flex flex-1 flex-col gap-2 pb-4" aria-live="polite">
        {list.length === 0 && (
          <p className="py-10 text-center text-sm text-muted-foreground">{t("noMessages")}</p>
        )}
        {list.map((m, i) => (
          <div
            key={i}
            className={cn(
              "max-w-[80%] rounded-2xl px-4 py-2 text-sm leading-relaxed",
              m.from === "me"
                ? "self-start bg-primary text-primary-foreground"
                : "self-end border bg-card",
            )}
          >
            {m.text}
          </div>
        ))}
        <div ref={endRef} />
      </div>
      <form onSubmit={send} className="sticky bottom-16 flex gap-2 bg-background py-3">
        <Input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={t("typeMessage")}
          aria-label={t("typeMessage")}
          maxLength={1000}
        />
        <Button type="submit" size="icon" aria-label={t("send")}>
          <Send className="size-4 rtl:-scale-x-100" />
        </Button>
      </form>
    </div>
  );
}

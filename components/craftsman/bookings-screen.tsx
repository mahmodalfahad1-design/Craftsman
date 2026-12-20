"use client";

import { useState } from "react";
import { CalendarClock, MessageCircle } from "lucide-react";
import { notify } from "@/lib/notify";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty";
import { Textarea } from "@/components/ui/textarea";
import { useApp, type Booking, type BookingStatus } from "@/contexts/app-context";
import { findSub } from "@/lib/data";
import { cn } from "@/lib/utils";
import { ScreenHeader, StarPicker, type Nav } from "./shared";

const STATUS_STYLE: Record<BookingStatus, string> = {
  requested: "bg-secondary text-secondary-foreground",
  confirmed: "bg-primary text-primary-foreground",
  completed: "bg-verified text-primary-foreground",
  cancelled: "bg-muted text-muted-foreground",
};

export function BookingsScreen({ nav }: { nav: Nav }) {
  const { t, pick, lang, bookings, updateBooking, addReview } = useApp();
  const [reviewing, setReviewing] = useState<Booking | null>(null);
  const [stars, setStars] = useState(5);
  const [comment, setComment] = useState("");

  const submitReview = () => {
    if (!reviewing) return;
    addReview({ providerId: reviewing.providerId, rating: stars, comment: comment.trim().slice(0, 500) });
    updateBooking(reviewing.id, { reviewed: true });
    notify.success(t("thanks"));
    setReviewing(null);
    setStars(5);
    setComment("");
  };

  return (
    <div>
      <ScreenHeader title={t("tabBookings")} />
      {bookings.length === 0 ? (
        <Empty>
          <EmptyHeader>
            <EmptyTitle>{t("noBookings")}</EmptyTitle>
            <EmptyDescription>{t("noBookingsDesc")}</EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <ul className="flex flex-col gap-3">
          {bookings.map((b) => {
            const sub = findSub(b.sub);
            return (
              <li key={b.id} className="flex flex-col gap-3 rounded-2xl border bg-card p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold">{pick(b.providerName)}</p>
                    <p className="text-sm text-muted-foreground">{sub ? pick(sub.label) : ""}</p>
                  </div>
                  <Badge className={cn("border-transparent", STATUS_STYLE[b.status])}>{t(b.status)}</Badge>
                </div>
                <p className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                  <CalendarClock className="size-4" aria-hidden />
                  {b.when ? new Date(b.when).toLocaleString(lang === "ar" ? "ar" : "en") : ""}
                </p>
                {b.details && <p className="text-sm leading-relaxed">{b.details}</p>}
                <div className="flex flex-wrap gap-2">
                  {b.status !== "cancelled" && (
                    <Button variant="outline" size="sm" onClick={() => nav.push({ name: "chat", bookingId: b.id })}>
                      <MessageCircle className="size-4" aria-hidden />
                      {t("chat")}
                    </Button>
                  )}
                  {b.status === "confirmed" && (
                    <Button size="sm" onClick={() => updateBooking(b.id, { status: "completed" })}>
                      {t("markDone")}
                    </Button>
                  )}
                  {(b.status === "requested" || b.status === "confirmed") && (
                    <Button variant="ghost" size="sm" onClick={() => updateBooking(b.id, { status: "cancelled" })}>
                      {t("cancelBooking")}
                    </Button>
                  )}
                  {b.status === "completed" && !b.reviewed && (
                    <Button size="sm" onClick={() => setReviewing(b)}>
                      {t("rate")}
                    </Button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <Dialog open={!!reviewing} onOpenChange={(o) => !o && setReviewing(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("rateTitle")}</DialogTitle>
            <DialogDescription>{reviewing ? pick(reviewing.providerName) : ""}</DialogDescription>
          </DialogHeader>
          <div className="flex justify-center py-2">
            <StarPicker value={stars} onChange={setStars} size="size-9" />
          </div>
          <Textarea
            rows={3}
            maxLength={500}
            placeholder={t("comment")}
            aria-label={t("comment")}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
          <DialogFooter>
            <Button onClick={submitReview}>{t("submit")}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

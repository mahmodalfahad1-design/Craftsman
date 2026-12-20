"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[app-error]", error);
  }, [error]);

  return (
    <div className="flex min-h-dvh items-center justify-center bg-background px-6 text-foreground">
      <div className="max-w-md space-y-4 text-center" role="alert">
        <h1 className="text-xl font-bold">حدث خطأ غير متوقع / Something went wrong</h1>
        <p className="break-words text-sm text-muted-foreground" dir="ltr">
          {error.message}
          {error.digest ? ` (ref: ${error.digest})` : ""}
        </p>
        <button
          type="button"
          onClick={reset}
          className="rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground"
        >
          إعادة المحاولة / Retry
        </button>
      </div>
    </div>
  );
}

"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body
        style={{
          margin: 0,
          minHeight: "100dvh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#f6fafa",
          color: "#12262c",
          fontFamily: "system-ui, sans-serif",
          padding: 24,
        }}
      >
        <div role="alert" style={{ maxWidth: 420, textAlign: "center" }}>
          <h1 style={{ fontSize: 20 }}>حدث خطأ غير متوقع / Something went wrong</h1>
          <p dir="ltr" style={{ fontSize: 14, opacity: 0.7, wordBreak: "break-word" }}>
            {error.message}
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              marginTop: 12,
              padding: "12px 24px",
              borderRadius: 8,
              border: 0,
              background: "#1e5f6e",
              color: "#fff",
              fontSize: 16,
            }}
          >
            إعادة المحاولة / Retry
          </button>
        </div>
      </body>
    </html>
  );
}

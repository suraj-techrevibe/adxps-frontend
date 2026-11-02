"use client";

import { useEffect } from "react";
import { startTransition } from "react";
import { useRouter } from "next/navigation";


export default function GlobalErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const router = useRouter();

  function handleReset() {
    startTransition(() => {
      router.refresh();
      reset();
    });
  }

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html>
      <body style={{ margin: 0, fontFamily: "Arial, sans-serif", color: "#172033", background: "#f8fafc" }}>
        <main style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}>
          <div style={{ maxWidth: "560px", textAlign: "center" }}>
              <h2 style={{ margin: "0 0 16px", fontSize: "30px", lineHeight: 1.2, fontWeight: 700 }}>
                Oops, something went wrong!
              </h2>
              <p style={{ margin: "0 0 24px", fontSize: "18px", lineHeight: 1.6, color: "#64748b" }}>
                We&apos;re sorry, but an unexpected error has occurred. Please
                try again later or contact support if the issue persists.
              </p>
            <button type="button" onClick={handleReset} style={{ cursor: "pointer", border: "1px solid #cbd5e1", borderRadius: "8px", background: "white", padding: "10px 18px", fontSize: "15px", fontWeight: 600, color: "#172033" }}>
              Try again
            </button>
          </div>
        </main>
      </body>
    </html>
  );
}

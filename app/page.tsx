"use client";

import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    // Redirect to the static HTML page added in /public
    if (typeof window !== "undefined") {
      window.location.href = "/global-today.html";
    }
  }, []);

  return <div style={{ padding: 40 }}>Redirecting to presentation…</div>;
}

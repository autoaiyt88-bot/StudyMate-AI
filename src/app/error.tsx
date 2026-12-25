"use client";

import { useEffect } from "react";
import { ErrorState } from "@/components/ui/states";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => console.error(error), [error]);
  return (
    <main className="grid min-h-dvh place-items-center px-6">
      <ErrorState
        headingLevel={1}
        title="Halaman gagal dimuat"
        description={`Coba muat ulang. Jika terus terjadi, hubungi kami${error.digest ? ` dengan kode ${error.digest}` : ""}.`}
        onRetry={reset}
      />
    </main>
  );
}

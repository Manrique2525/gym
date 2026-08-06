"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="bg-background flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="font-display text-brand text-sm font-semibold tracking-widest uppercase">
        Error
      </p>
      <h1 className="font-display text-foreground text-3xl font-bold">Algo salió mal</h1>
      <p className="text-muted-foreground max-w-md text-sm">
        Ocurrió un error inesperado. Vuelve a intentarlo o recarga la página.
      </p>
      <Button onClick={reset}>Intentar de nuevo</Button>
    </div>
  );
}

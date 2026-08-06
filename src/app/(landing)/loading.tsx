export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Cargando IronVault"
      className="bg-background flex min-h-screen flex-col items-center justify-center gap-6"
    >
      <div className="bg-brand flex size-9 items-center justify-center rounded-xl">
        <span className="size-4 animate-pulse rounded-sm bg-white/60" />
      </div>
      <div className="flex gap-2" aria-hidden>
        <span className="bg-brand size-2.5 animate-pulse rounded-full" />
        <span className="bg-brand size-2.5 animate-pulse rounded-full [animation-delay:150ms]" />
        <span className="bg-brand size-2.5 animate-pulse rounded-full [animation-delay:300ms]" />
      </div>
      <span className="sr-only">Cargando contenido</span>
    </div>
  );
}

import Link from "next/link";
import { Container } from "@/components/common/Container";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="bg-background flex min-h-screen flex-col items-center justify-center">
      <Container className="flex flex-col items-center gap-5 py-24 text-center">
        <p className="font-display text-brand text-6xl font-bold">404</p>
        <h1 className="font-display text-foreground text-3xl font-bold">Página no encontrada</h1>
        <p className="text-muted-foreground max-w-md text-sm leading-relaxed">
          La página que buscas no existe o ha cambiado de lugar. Vuelve al inicio y sigue forjando.
        </p>
        <Button asChild>
          <Link href="/">Volver al inicio</Link>
        </Button>
      </Container>
    </div>
  );
}

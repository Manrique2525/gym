import { Container } from "./Container";

export interface LegalSection {
  heading: string;
  body: string;
}

interface LegalPageProps {
  title: string;
  updated: string;
  sections: LegalSection[];
}

export function LegalPage({ title, updated, sections }: LegalPageProps) {
  return (
    <section className="bg-card/30 py-24">
      <Container size="narrow">
        <p className="text-brand text-xs font-semibold tracking-widest uppercase">Legal</p>
        <h1 className="font-display text-foreground mt-3 text-3xl font-bold md:text-4xl">
          {title}
        </h1>
        <p className="text-muted-foreground mt-2 text-sm">Última actualización: {updated}</p>
        <div className="mt-10 space-y-8">
          {sections.map((section) => (
            <div key={section.heading}>
              <h2 className="font-display text-foreground text-lg font-semibold">
                {section.heading}
              </h2>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{section.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

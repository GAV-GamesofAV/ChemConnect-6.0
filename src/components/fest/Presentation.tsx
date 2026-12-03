import { Reveal, SectionHeading } from "./primitives";

export function Presentation() {
  return (
    <section id="presentation" className="relative px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            number="07"
            symbol="Pr"
            tone="red"
            eyebrow="discover chem connect"
            title="Explore Our Presentation"
            intro="Take a closer look at our Chemistry Club and everything that makes Chem Connect special."
          />
        </Reveal>

        <Reveal>
          <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
            <iframe
              src="https://www.canva.com/design/DAHbMlp3RRg/GO2bFysg-61CdTz1fjP9jg/view?embed"
              className="aspect-video w-full"
              allowFullScreen
              loading="lazy"
              title="Chem Connect 6.0 Presentation"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

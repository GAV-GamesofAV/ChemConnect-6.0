import { Landmark, GraduationCap } from "lucide-react";
import { Reveal, SectionHeading } from "./primitives";
import principalImg from "@/assets/Principal Image.jpeg";

export function Patronage() {
  return (
    <section id="guidance" className="relative px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            number="06"
            symbol="Pg"
            tone="red"
            eyebrow="the people behind the initiative"
            title="Patronage & Guidance"
            intro="Chem Connect 6.0 is made possible through the encouragement, support and mentorship of our school leadership and dedicated faculty."
          />
        </Reveal>

        <div className="mx-auto mt-12 grid max-w-3xl gap-6 sm:grid-cols-2">
          {/* Principal */}
          <Reveal>
            <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-border bg-card p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <img
                src={principalImg}
                alt="Sanjay Kumar, Head of School and Principal"
                className="mb-5 h-28 w-28 rounded-full border-4 border-border object-cover shadow-md"
              />

              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Under the Patronage of
              </p>

              <h3 className="text-xl font-semibold text-foreground">Sanjay Kumar</h3>

              <p className="mt-2 text-sm text-muted-foreground">HoS</p>
            </div>
          </Reveal>

          {/* Club In-charge */}
          <Reveal>
            <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-border bg-card p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                <GraduationCap size={30} strokeWidth={1.5} />
              </div>

              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Under the Guidance of
              </p>

              <h3 className="text-xl font-semibold text-foreground">Mohd Shahwez Siddiqui</h3>
              <p className="mt-2 text-sm text-muted-foreground">Chemistry Club In-charge</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

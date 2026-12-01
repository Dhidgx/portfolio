type Tone = "base" | "band";

type SectionProps = {
  id: string;
  title: string;
  intro?: string;
  tone?: Tone;
  children: React.ReactNode;
};

const tones: Record<Tone, string> = {
  base: "bg-bg",
  band: "bg-band",
};

// A full-width home-page band: colour reaches the screen edges, content sits in the centred column.
export function Section({ id, title, intro, tone = "base", children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`border-t border-line text-fg ${tones[tone]}`}>
      <div className="mx-auto max-w-page px-6 py-20 sm:px-8 md:py-28">
        <h2 id={`${id}-heading`} className="max-w-[24ch] text-section font-semibold text-balance text-white">
          {title}
        </h2>
        {intro && <p className="mt-4 max-w-[60ch] text-muted">{intro}</p>}
        <div className="mt-12 md:mt-16">{children}</div>
      </div>
    </section>
  );
}

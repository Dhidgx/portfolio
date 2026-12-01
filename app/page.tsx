import Link from "next/link";
import { AgentSchematic } from "@/components/AgentSchematic";
import { button } from "@/components/button";
import { Chips } from "@/components/Chips";
import { CopyEmail } from "@/components/CopyEmail";
import { Pipeline } from "@/components/Pipeline";
import { Section } from "@/components/Section";
import { SkillIcon } from "@/components/SkillIcon";
import { education, roles } from "@/lib/experience";
import { getProject, projects, type Project } from "@/lib/projects";
import { facts, research, site, skills } from "@/lib/site";

export default function Home() {
  const researchProject = getProject(research.slug);
  if (!researchProject) throw new Error(`research.slug "${research.slug}" doesn't match a project in lib/projects.ts`);

  return (
    <>
      <section data-hero aria-labelledby="hero-heading" className="relative isolate overflow-hidden bg-bg text-white">
        <div aria-hidden="true" className="blueprint-grid fade-down absolute inset-0 -z-10" />
        <div
          aria-hidden="true"
          className="absolute -right-48 -top-56 -z-10 size-[42rem] rounded-full bg-aqua/15 blur-[140px]"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-40 -left-56 -z-10 size-[40rem] rounded-full bg-indigo/20 blur-[140px]"
        />
        <div className="mx-auto flex max-w-page flex-col items-center px-6 pb-20 pt-[calc(var(--header-h)+3.5rem)] text-center sm:px-8 lg:pb-24 lg:pt-[calc(var(--header-h)+5rem)]">
          <p className="inline-flex min-h-9 items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-4 text-small font-medium text-white/85">
            <span aria-hidden="true" className="brand-fill size-2 rounded-full shadow-[0_0_10px_rgb(45_212_191/0.9)]" />
            Available now for remote work
          </p>
          <h1 id="hero-heading" className="mt-7 max-w-[19ch] text-display font-bold text-balance">
            I build LLM agents, RAG pipelines <span className="brand-text">and the web apps people use them through.</span>
          </h1>
          <p className="mt-6 max-w-[58ch] text-muted lg:text-card lg:leading-normal lg:tracking-normal">
            AI engineer working in Python, FastAPI and Next.js. I&apos;ve built multi-agent systems for business
            workflows and computer vision for a US healthcare-facilities client, and I&apos;m finishing an MS in
            Computer Science at UET Lahore.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href="#projects" className={button("brand")}>
              See my work
            </a>
            <a href={site.resume} download className={button("ghost")}>
              Download resume
            </a>
          </div>
          <div className="relative mt-16 w-full max-w-3xl rounded-3xl border border-line bg-surface/70 px-5 py-8 text-left backdrop-blur-sm sm:px-10 sm:py-10 lg:mt-20">
            <span aria-hidden="true" className="brand-fill absolute inset-x-16 -top-px h-px opacity-70" />
            <div className="mx-auto max-w-[36rem]">
              <AgentSchematic />
            </div>
          </div>
        </div>
      </section>

      <Section id="about" title="About">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="max-w-[64ch] space-y-5 text-fg/90 lg:col-span-7">
            <p>
              I&apos;m Mudassar, an AI engineer based in Lahore. I like owning a feature from start to finish: the
              model or agent, the Python API that serves it, and the interface someone actually clicks.
            </p>
            <p>
              So far that has meant multi-agent assistants and RAG at Webevis Technologies, Django and FastAPI apps at
              Globex IT Solutions and ViSigma Apparel Group, and computer vision and speech work at InvoZone.
            </p>
            <p>
              Alongside work I&apos;m doing an MS in Computer Science at UET Lahore. My research looks at how
              adaptive assessment systems can decide whom to ask to verify their results without treating some
              learners unfairly.
            </p>
          </div>
          <dl className="brand-border self-start rounded-2xl p-7 [--fill:var(--color-surface)] sm:p-8 lg:col-span-5">
            {facts.map((f) => (
              <div key={f.term} className="grid gap-1 border-t border-line py-5 first:border-t-0 first:pt-0 last:pb-0">
                <dt className="text-small text-muted">{f.term}</dt>
                <dd className="font-semibold leading-snug text-white">{f.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section id="experience" title="Experience" tone="band">
        <ol className="max-w-4xl">
          {roles.map((role) => (
            <TimelineItem key={role.title} dates={role.dates}>
              <h3 className="text-card font-semibold text-white">{role.title}</h3>
              <p className="mt-1 font-medium text-aqua">{role.company}</p>
              <p className="mt-3 max-w-[60ch] text-fg/85">{role.summary}</p>
            </TimelineItem>
          ))}
          <TimelineItem dates={education.dates} quiet last>
            <h3 className="font-semibold text-white">{education.degree}</h3>
            <p className="mt-1 text-muted">{education.school}</p>
          </TimelineItem>
        </ol>
      </Section>

      <Section
        id="projects"
        title="Featured projects"
        intro="Four things I've built, from client systems to research. Each card shows the project's pipeline, from input to output."
      >
        <div className="space-y-8 md:space-y-10">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} flip={i % 2 === 1} />
          ))}
        </div>
        <p className="mt-12 text-muted">
          Smaller builds and practice projects are on{" "}
          <a
            href={site.github}
            className="-my-2.5 inline-block rounded-sm py-2.5 font-semibold text-aqua underline underline-offset-4 hover:text-white"
          >
            GitHub
          </a>
          .
        </p>
      </Section>

      <section
        id="research"
        aria-labelledby="research-heading"
        className="relative isolate overflow-hidden border-t border-line bg-band text-white"
      >
        <div
          aria-hidden="true"
          className="absolute -right-40 top-1/2 -z-10 size-[34rem] -translate-y-1/2 rounded-full bg-indigo/20 blur-[130px]"
        />
        <div className="mx-auto grid max-w-page gap-8 px-6 py-16 sm:px-8 md:py-24 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-8">
            <p className="brand-text inline-block text-small font-semibold">{research.label}</p>
            <h2 id="research-heading" className="mt-3 text-section font-semibold text-balance">
              {researchProject.title}
            </h2>
            <p className="mt-5 max-w-[60ch] text-muted">{researchProject.summary}</p>
            <p className="mt-3 font-medium text-fg">{research.status}</p>
          </div>
          <div className="lg:col-span-4 lg:justify-self-end">
            <Link
              href={`/projects/${researchProject.slug}/`}
              aria-label={`Read the case study: ${researchProject.title}`}
              className={button("brand")}
            >
              Read the case study
            </Link>
          </div>
        </div>
      </section>

      <Section id="skills" title="Skills" intro="The tools I've built with.">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {skills.map((s, i) => (
            <li key={s.group} className={`rounded-2xl border border-line bg-surface p-7 ${skillSpan(i, skills.length)}`}>
              <div className="flex items-center gap-4">
                <span className="brand-border grid size-11 shrink-0 place-items-center rounded-xl text-aqua [--fill:var(--color-raised)]">
                  <SkillIcon name={s.icon} className="size-6" />
                </span>
                <h3 className="text-card font-semibold text-white">{s.group}</h3>
              </div>
              <Chips items={s.items} className="mt-5" />
            </li>
          ))}
        </ul>
      </Section>

      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="relative isolate overflow-hidden border-t border-line bg-bg text-white"
      >
        <div aria-hidden="true" className="blueprint-grid fade-edges absolute inset-0 -z-10" />
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 -z-10 h-[26rem] w-[46rem] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky/10 blur-[120px]"
        />
        <div className="mx-auto flex max-w-page flex-col items-center px-6 py-24 text-center sm:px-8 md:py-32">
          <h2 id="contact-heading" className="max-w-[18ch] text-display font-bold text-balance">
            Hiring for AI or Python work?
          </h2>
          <p className="mt-6 max-w-[56ch] text-muted lg:text-card lg:leading-normal lg:tracking-normal">
            I&apos;m available now for remote contract and full-time roles with teams in the US and Canada. Email is
            the fastest way to reach me.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href={`mailto:${site.email}`} className={button("brand")}>
              Email me
            </a>
            <a href={site.linkedin} className={button("ghost")}>
              LinkedIn
            </a>
            <a href={site.github} className={button("ghost")}>
              GitHub
            </a>
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 border-t border-line pt-8">
            <p className="font-medium text-fg">{site.email}</p>
            <CopyEmail email={site.email} />
          </div>
        </div>
      </section>
    </>
  );
}

// One entry on the Experience timeline. Phones: marker, then dates above the title.
// From 768px: dates in a left column, the line and marker in the middle, details on the right.
function TimelineItem({
  dates,
  quiet = false,
  last = false,
  children,
}: {
  dates: string;
  quiet?: boolean;
  last?: boolean;
  children: React.ReactNode;
}) {
  return (
    <li
      className={`relative grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-4 md:grid-cols-[11rem_2rem_minmax(0,1fr)] md:gap-x-6 ${
        last ? "" : "pb-12"
      }`}
    >
      {!last && (
        <span
          aria-hidden="true"
          className="absolute -bottom-3.5 left-[calc(0.875rem-1px)] top-3.5 w-0.5 bg-gradient-to-b from-sky/60 to-line-strong md:left-[calc(13.5rem-1px)]"
        />
      )}
      <span
        aria-hidden="true"
        className={`relative col-start-1 row-start-1 justify-self-center rounded-full md:col-start-2 ${
          quiet ? "mt-2 size-3 border-2 border-line-strong bg-band" : "brand-fill mt-1.5 size-4 ring-4 ring-sky/15"
        }`}
      />
      <p className="col-start-2 row-start-1 text-small font-medium text-muted md:col-start-1 md:pt-0.5 md:text-right">
        {dates}
      </p>
      <div className={`col-start-2 mt-1 md:col-start-3 md:row-start-1 md:mt-0 ${quiet ? "text-fg/90" : ""}`}>
        {children}
      </div>
    </li>
  );
}

// Text on one side, the pipeline diagram on the other; the sides swap on every other card.
// The whole card is one link target, through the "Read the case study" link stretched over it.
function ProjectCard({ project, flip }: { project: Project; flip: boolean }) {
  return (
    <article
      className={`relative grid overflow-hidden rounded-2xl border border-line bg-surface focus-within:border-sky/50 focus-within:shadow-[0_0_48px_-16px_rgb(56_189_248/0.45)] hover:border-sky/50 hover:shadow-[0_0_48px_-16px_rgb(56_189_248/0.45)] motion-safe:transition-[border-color,box-shadow] motion-safe:duration-200 md:grid-cols-2 ${
        flip ? "xl:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]" : "xl:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]"
      }`}
    >
      <div className={`flex flex-col p-7 sm:p-9 ${flip ? "md:order-2" : ""}`}>
        <h3 className="text-card font-semibold text-balance text-white">{project.title}</h3>
        <p className="mt-2 text-small text-muted">{project.context}</p>
        <p className="mt-4 text-fg/90">{project.summary}</p>
        <Chips items={project.stack} label="Tech stack" className="mt-6" />
        <div className="mt-auto pt-6">
          <Link
            href={`/projects/${project.slug}/`}
            aria-label={`Read the case study: ${project.title}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-md font-semibold text-aqua after:absolute after:inset-0 after:z-10 hover:text-white"
          >
            Read the case study
            <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4.5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 10h11.5M11 5.5l4.5 4.5-4.5 4.5" />
            </svg>
          </Link>
        </div>
      </div>
      <div
        className={`@container blueprint-grid flex items-center border-line bg-band p-6 max-md:border-t ${
          flip ? "md:order-1 md:border-r" : "md:border-l"
        }`}
      >
        <Pipeline stages={project.pipeline} label={`${project.title} pipeline`} />
      </div>
    </article>
  );
}

// Five skill groups: three across, then two wider cards, so no row on a large screen is left half empty.
function skillSpan(index: number, count: number) {
  const large = index < 3 ? "lg:col-span-2" : "lg:col-span-3";
  const small = count % 2 === 1 && index === count - 1 ? "sm:col-span-2" : "";
  return `${small} ${large}`;
}

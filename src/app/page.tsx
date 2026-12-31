import { getProjects } from "@/lib/github";
import { ProjectCard } from "@/components/project-card";
import { ScrollProgress } from "@/components/scroll-progress";
import { PinnedHeading } from "@/components/section-heading";
import { StageTrack } from "@/components/stage-track";
import { Contact, Footer, Hero, SiteNav, container, sectionDivide } from "@/components/site-chrome";

const dateFormat = new Intl.DateTimeFormat("en-CA", { month: "short", day: "numeric", year: "numeric", timeZone: "America/Toronto" });

export default async function Home() {
  const projects = await getProjects();
  const featured = projects.find((p) => p.featured && p.stages?.length);

  return (
    <>
      <SiteNav />
      <main id="top">
        <ScrollProgress />
        {/* The hero and the 65px nav fill the first screen, so the projects only show on scroll. */}
        <div className={`${container} ak-hero flex min-h-[calc(100svh-65px)] flex-col justify-center py-16`}>
          <Hero />
        </div>

        {/* Opaque and in front, so it covers the hero as it slides up. */}
        <div className="relative z-10 border-t border-line-strong bg-paper">
          <div className={container}>
            <section id="work" aria-labelledby="work-h" data-fill className="pt-9">
              <PinnedHeading id="work-h" className="mb-5">What I&apos;m building</PinnedHeading>
              {/* Two large boxes, then three small ones. */}
              <ul className="grid gap-4 md:grid-cols-6">
                {projects.map((project, i) => (
                  <ProjectCard key={project.slug} project={project} large={i < 2} />
                ))}
              </ul>
            </section>

            {featured?.stages && (
              <section id="current" aria-labelledby="current-h" data-fill className={sectionDivide}>
                <PinnedHeading id="current-h" className="mb-1">{`Where ${featured.name} is now`}</PinnedHeading>
                <p className="ak-reveal mb-8 max-w-[640px] text-base leading-[26px] text-ink-muted">
                  Four stages, built on a scan of a real vehicle and public driving datasets.
                </p>
                <StageTrack stages={featured.stages} current={featured.currentStage ?? 0} />
                <div className="ak-reveal mt-6 flex flex-wrap items-baseline gap-x-6 gap-y-2">
                  {featured.href && (
                    <a
                      href={featured.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-base leading-[26px] text-ink underline decoration-line-strong underline-offset-4 transition-colors duration-[160ms] hover:text-signal-ink hover:decoration-current"
                    >
                      Follow the build on GitHub ↗
                    </a>
                  )}
                  {featured.updatedAt && (
                    <span className="text-sm leading-[22px] text-ink-muted">
                      Last updated {dateFormat.format(new Date(featured.updatedAt))}
                    </span>
                  )}
                </div>
              </section>
            )}

            <Contact />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

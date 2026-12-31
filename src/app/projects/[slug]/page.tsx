import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaGithub } from "react-icons/fa6";
import { SiDevpost } from "react-icons/si";
import { StackChips, StatusBox } from "@/components/boxes";
import { DemoVideo } from "@/components/demo-video";
import { EntryList, FactStrip, ProjectSection, StepTrack } from "@/components/project-section";
import { ScrollProgress } from "@/components/scroll-progress";
import { Footer, SiteNav, container, iconLink } from "@/components/site-chrome";
import { projectPages } from "@/content/project-pages";
import { projects as localProjects, site } from "@/content/projects";
import { getProjects } from "@/lib/github";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";

const link =
  "text-ink underline decoration-line-strong underline-offset-4 transition-colors duration-[160ms] hover:text-signal-ink hover:decoration-current";
const body = "max-w-[640px] text-base leading-[26px] text-ink-muted";

export function generateStaticParams() {
  return localProjects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = localProjects.find((p) => p.slug === slug);
  if (!project) return {};
  return { title: `${project.name} | ${site.name}`, description: project.description };
}

/** Box linking to another project, styled like the ones on the home page. */
function ProjectLink({ label, project, className }: { label: string; project: Project; className?: string }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={cn("ak-reveal group rounded-lg border border-line bg-paper-raised p-5 no-underline transition-[border-color] duration-[160ms] hover:border-signal focus-visible:border-signal", className)}
    >
      <span className="block text-sm leading-[22px] text-ink-muted">{label}</span>
      <span className="mt-1 block text-xl leading-7 font-semibold tracking-[-0.01em] text-ink transition-colors duration-[160ms] group-hover:text-signal-ink">{project.name}</span>
      <span className="mt-1 block text-base leading-[26px] text-ink-muted">{project.description}</span>
    </Link>
  );
}

/**
 * The template every project page shares. Order: header with the demo or a picture beside it,
 * facts, overview, how it works, results, challenges, limits and what's next, photos, skills,
 * previous and next project. Sections without content are skipped.
 */
export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const projects = await getProjects();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  const page = projectPages[slug];
  if (!project || !page) notFound();
  // Wraps around, so every page has both.
  const previousProject = projects[(index - 1 + projects.length) % projects.length];
  const nextProject = projects[(index + 1) % projects.length];
  const hasMedia = Boolean(project.demoVideoId || project.image);

  return (
    <>
      <SiteNav />
      <main id="top" className={`${container} pt-10 pb-14`}>
        <ScrollProgress />
        <Link href="/#work" className={`inline-flex min-h-11 items-center text-sm font-medium ${link}`}>
          All projects
        </Link>

        <header className={cn("ak-intro mt-6 mb-10 grid items-center gap-x-12 gap-y-8", hasMedia && "lg:grid-cols-[minmax(0,1fr)_480px]")}>
          <div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
              <h1 className="text-[clamp(36px,6vw,56px)] leading-none font-semibold tracking-[-0.035em]">{project.name}</h1>
              <StatusBox status={project.status} />
              <span className="text-sm leading-7 text-ink-muted">{project.year}</span>
            </div>
            {project.fullName && <p className="mt-3 text-base leading-[26px] font-medium">{project.fullName}</p>}
            <p className="mt-4 max-w-[640px] text-lg leading-[30px] text-ink-muted">{project.description}</p>
            {project.award && <p className="mt-3 text-base leading-[26px] font-medium">{project.award}</p>}
            {(project.href || project.devpost) && (
              <div className="mt-4 flex flex-wrap gap-x-6 text-base leading-[26px]">
                {project.href && (
                  <a href={project.href} target="_blank" rel="noreferrer" className={`min-h-11 ${iconLink}`}>
                    <FaGithub aria-hidden="true" className="size-4" />
                    GitHub ↗
                  </a>
                )}
                {project.devpost && (
                  <a href={project.devpost} target="_blank" rel="noreferrer" className={`min-h-11 ${iconLink}`}>
                    <SiDevpost aria-hidden="true" className="size-4" />
                    Devpost ↗
                  </a>
                )}
              </div>
            )}
          </div>
          {hasMedia && (
            <div className="w-full max-w-[560px]">
              {project.demoVideoId ? (
                <DemoVideo youtubeId={project.demoVideoId} title={`${project.name} demo`} image={project.image} />
              ) : (
                project.image && (
                  <div className="relative aspect-video overflow-hidden rounded-lg border border-line">
                    <Image src={project.image.src} alt={project.image.alt} fill preload sizes="(min-width: 640px) 560px, 100vw" className="object-cover" />
                  </div>
                )
              )}
            </div>
          )}
        </header>

        <FactStrip facts={page.facts} />

        <ProjectSection title="Overview">
          <div className="grid gap-4">
            {page.overview.map((text) => (
              <p key={text} className={`${body} ak-reveal`}>{text}</p>
            ))}
          </div>
        </ProjectSection>

        <ProjectSection title="How it works">
          <StepTrack steps={page.steps} stages={project.stages} current={project.currentStage} complete={project.status.state === "done"} />
        </ProjectSection>

        {page.results && (
          <ProjectSection title="Results">
            {page.results.note && <p className={`${body} ak-reveal mb-5`}>{page.results.note}</p>}
            <dl className="grid max-w-[640px] gap-5">
              {page.results.items.map(({ value, label }) => (
                <div key={label} className="ak-reveal grid gap-x-6 sm:grid-cols-[140px_minmax(0,1fr)]">
                  <dt className="text-xl leading-[26px] font-semibold tracking-[-0.01em]">{value}</dt>
                  <dd className="text-base leading-[26px] text-ink-muted">{label}</dd>
                </div>
              ))}
            </dl>
          </ProjectSection>
        )}

        {page.challenges && (
          <ProjectSection title="Challenges">
            <EntryList entries={page.challenges} />
          </ProjectSection>
        )}

        {(page.limits || page.next) && (
          <ProjectSection title={!page.limits ? "What's next" : !page.next ? "Limits" : "Limits and what's next"}>
            <div className="grid gap-4">
              {page.limits && <p className={`${body} ak-reveal`}>{page.limits}</p>}
              {page.next && <p className={`${body} ak-reveal`}>{page.next}</p>}
            </div>
          </ProjectSection>
        )}

        {page.photos && (
          <ProjectSection title="Photos">
            {/* Growing by aspect ratio keeps photos in a row the same height. */}
            <div className="grid gap-6 sm:flex sm:gap-4">
              {page.photos.map(({ src, alt, caption, width, height }) => (
                <figure key={src} className="ak-reveal" style={{ flex: `${width / height} 1 0` }}>
                  <Image src={src} alt={alt} width={width} height={height} sizes="(min-width: 640px) 480px, 100vw" className="h-auto w-full rounded-lg border border-line" />
                  <figcaption className="mt-2 text-sm leading-[22px] text-ink-muted">{caption}</figcaption>
                </figure>
              ))}
            </div>
          </ProjectSection>
        )}

        <ProjectSection title="Skills and tools">
          {/* Clipped so the blocks don't widen the page while they're off to the right. */}
          <dl className="grid max-w-[640px] gap-5 overflow-x-clip">
            {page.skills.map(({ group, items }) => (
              <div key={group} className="grid gap-x-6 gap-y-2 sm:grid-cols-[140px_minmax(0,1fr)]">
                <dt className="ak-slide text-sm leading-[22px] font-medium">{group}</dt>
                <dd>
                  <StackChips stack={items} slide />
                </dd>
              </div>
            ))}
          </dl>
        </ProjectSection>

        <nav aria-label="Other projects" className="grid gap-4 border-t border-line pt-10 sm:grid-cols-2">
          <ProjectLink label="Previous project" project={previousProject} />
          <ProjectLink label="Next project" project={nextProject} className="sm:text-right" />
        </nav>
      </main>
      <Footer />
    </>
  );
}

import Link from "next/link";
import { StackChips, StatusBox } from "@/components/boxes";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";

/** One project in a box; the whole box links to its page. */
export function ProjectCard({ project, large = false }: { project: Project; large?: boolean }) {
  return (
    <li
      className={cn(
        "ak-reveal group relative flex flex-col rounded-lg border border-line bg-paper-raised p-5 transition-[border-color] duration-[160ms] focus-within:border-signal hover:border-signal",
        large ? "md:col-span-3 md:p-6" : "md:col-span-2",
      )}
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <h3 className="text-xl leading-7 font-semibold tracking-[-0.01em]">
          {/* The link's ::after covers the box, so all of it is clickable. */}
          <Link href={`/projects/${project.slug}`} className="text-ink no-underline after:absolute after:inset-0">
            {project.name}
          </Link>
        </h3>
        <StatusBox status={project.status} />
        <span className="ml-auto text-sm leading-7 text-ink-muted">{project.year}</span>
      </div>
      {project.fullName && <p className="text-sm leading-[22px] font-medium">{project.fullName}</p>}
      <p className="mt-1 text-base leading-[26px] text-ink-muted">{project.description}</p>
      {project.award && <p className="mt-1 text-sm leading-[22px] font-medium">{project.award}</p>}
      <StackChips stack={project.stack} className="mt-3" />
      <span aria-hidden="true" className="mt-auto pt-5 text-sm leading-[22px] font-medium transition-colors duration-[160ms] group-hover:text-signal-ink">
        {project.demoVideoId ? "Watch demo and read more" : "Read more"} →
      </span>
    </li>
  );
}

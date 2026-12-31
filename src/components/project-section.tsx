import type { CSSProperties, ReactNode } from "react";
import { StatusBox } from "@/components/boxes";
import { SectionHeading } from "@/components/section-heading";
import type { Entry, Stage } from "@/lib/types";
import { cn } from "@/lib/utils";

/** One section of a project page. The heading stays in view, filling with raspberry, while its content scrolls. */
export function ProjectSection({ title, children }: { title: string; children: ReactNode }) {
  const id = `${title.toLowerCase().replaceAll(" ", "-")}-h`;
  return (
    <section aria-labelledby={id} data-fill className="grid gap-x-12 gap-y-5 border-t border-line py-10 md:grid-cols-[220px_minmax(0,1fr)]">
      <SectionHeading id={id} className="ak-reveal sticky top-0 z-10 -my-2 self-start bg-paper py-2 text-[22px] leading-7 tracking-[-0.015em] md:top-6">
        {title}
      </SectionHeading>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

/** Short facts under the page header, side by side from tablet up. */
export function FactStrip({ facts }: { facts: { label: string; value: string }[] }) {
  return (
    <dl className="grid gap-x-8 gap-y-5 border-t border-line py-6 md:auto-cols-fr md:grid-flow-col">
      {facts.map(({ label, value }) => (
        <div key={label} className="ak-reveal">
          <dt className="text-sm leading-[22px] text-ink-muted">{label}</dt>
          <dd className="text-base leading-[26px] font-medium">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * The project's pipeline as a connected track. A step named after one of the project's stages
 * shows that stage's live status, and the track is raspberry up to the current stage.
 * `complete` is for finished projects: the circles fill one after another as the section is read.
 */
export function StepTrack({ steps, stages = [], current = -1, complete = false }: { steps: Entry[]; stages?: Stage[]; current?: number; complete?: boolean }) {
  return (
    <ol className="max-w-[640px]">
      {steps.map(({ title, text }, i) => {
        const stage = stages.find((s) => s.name === title);
        return (
          <li
            key={title}
            aria-current={stage && i === current ? "step" : undefined}
            className={cn("ak-reveal relative grid grid-cols-[28px_minmax(0,1fr)] gap-x-4 pb-7 last:pb-0", complete && "ak-step")}
            style={{ "--i": i, "--steps": steps.length } as CSSProperties}
          >
            {i < steps.length - 1 && (
              <span aria-hidden="true" className="absolute top-7 bottom-0 left-[13px] w-0.5 bg-line">
                {complete && <span className="ak-step-line absolute inset-0 bg-signal" />}
              </span>
            )}
            <span
              className={cn(
                "relative flex size-7 items-center justify-center rounded-full border text-sm leading-none",
                stage && i <= current ? "border-signal text-signal-ink" : "border-line-strong text-ink-muted",
              )}
            >
              {i + 1}
              {complete && (
                <span aria-hidden="true" className="ak-step-circle absolute -inset-px flex items-center justify-center rounded-full bg-signal font-medium text-on-signal">
                  {i + 1}
                </span>
              )}
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <h3 className="text-base leading-7 font-semibold">{title}</h3>
                {stage && <StatusBox status={stage.status} />}
              </div>
              <p className="text-base leading-[26px] text-ink-muted">{text}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/** Titled entries with no order, two across from desktop. */
export function EntryList({ entries }: { entries: Entry[] }) {
  return (
    <ul className={cn("grid gap-x-8 gap-y-6", entries.length > 1 ? "lg:grid-cols-2" : "max-w-[640px]")}>
      {entries.map(({ title, text }) => (
        <li key={title} className="ak-reveal">
          <h3 className="text-base leading-[26px] font-semibold">{title}</h3>
          <p className="text-base leading-[26px] text-ink-muted">{text}</p>
        </li>
      ))}
    </ul>
  );
}

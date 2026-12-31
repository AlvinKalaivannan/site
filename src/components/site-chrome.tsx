import Image from "next/image";
import Link from "next/link";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { SiDevpost } from "react-icons/si";
import { PinnedHeading } from "@/components/section-heading";
import { Logo } from "@/components/logo";
import { site } from "@/content/projects";

const container = "mx-auto max-w-[1080px] px-4 md:px-12";

const button =
  "inline-flex min-h-11 items-center rounded-lg px-4 text-sm font-medium no-underline transition-[color,background-color,box-shadow,transform] duration-[120ms] motion-safe:active:scale-[0.98]";

/** Same type as the buttons, without the box. */
const navLink =
  "inline-flex min-h-11 items-center text-sm font-medium text-ink no-underline transition-colors duration-[160ms] hover:text-signal";

export function SiteNav() {
  return (
    <nav aria-label="Main" className="border-b border-line">
      {/* Full width, so the logo and Resume sit in the corners of the screen. */}
      <div className="flex h-16 items-center justify-end gap-6 px-4 md:gap-8 md:px-6">
        <Link href="/" aria-label="Alvin Kalaivannan, home" className="mr-auto flex h-11 items-center text-ink">
          <Logo />
        </Link>
        <Link href="/#work" className={navLink}>Work</Link>
        <Link href="/#contact" className={navLink}>Contact</Link>
        <a href={site.resume} className={navLink} target="_blank" rel="noreferrer">
          Resume ↗
        </a>
      </div>
    </nav>
  );
}

const outlineButton = `${button} text-ink shadow-[inset_0_0_0_1px_var(--line-strong)] hover:bg-paper-raised hover:shadow-[inset_0_0_0_1px_var(--signal)]`;

export function Hero() {
  return (
    // The title's font size is set on the section so the photo can be sized in em and scale with it.
    // From tablet up the photo spans every row of text, so it never adds space of its own;
    // on desktop it's taller than the text and grows upward past the name.
    <section
      aria-label="Intro"
      className="ak-intro grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 text-[clamp(36px,11vw,44px)] md:gap-x-10 md:text-[clamp(44px,8vw,72px)] lg:grid-cols-[minmax(0,640px)_auto] lg:gap-x-16"
    >
      <h1 className="m-0 min-w-0 self-center leading-[0.95] font-semibold tracking-[-0.035em]">{site.name}</h1>
      <div className="relative size-[2.2em] self-center overflow-hidden rounded-full border border-line-strong bg-paper-raised md:row-span-3 md:size-[2.8em] md:self-start lg:-mt-10 lg:mb-3 lg:size-[3.5em] lg:self-end">
        {site.photo ? (
          <Image src={site.photo} alt={site.name} fill preload sizes="252px" className="object-cover" />
        ) : (
          <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center text-[0.7em] font-semibold tracking-[-0.03em] text-ink-muted">
            AK
          </span>
        )}
      </div>
      <p className="col-span-2 mt-6 max-w-[640px] text-lg leading-[30px] text-ink-muted md:col-span-1">{site.line}</p>
      <div className="col-span-2 mt-8 flex flex-wrap items-center gap-4 text-base md:col-span-1">
        <a href={`mailto:${site.email}`} className={`${button} bg-ink text-paper hover:bg-signal hover:text-on-signal`}>
          Email me
        </a>
        <a
          href={site.resume}
          className={outlineButton}
          target="_blank"
          rel="noreferrer"
        >
          Resume ↗
        </a>
        <span className="inline-flex items-center gap-2 text-sm leading-[22px] text-ok">
          <span aria-hidden="true" className="size-2 rounded-full bg-ok" />
          {site.availability}
        </span>
      </div>
    </section>
  );
}

/** Underlined link with room for a logo in front. */
export const iconLink =
  "inline-flex items-center gap-2 text-ink underline decoration-line-strong underline-offset-4 transition-colors duration-[160ms] hover:text-signal-ink hover:decoration-current";

/** Hairline between sections: 48px above, and 48px below once the heading's own 12px is added. */
export const sectionDivide = "mt-12 border-t border-line pt-9";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-h" data-fill className={`${sectionDivide} pb-24`}>
      <PinnedHeading id="contact-h" className="mb-1">Get in touch</PinnedHeading>
      <p className="ak-reveal mb-6 max-w-[640px] text-base leading-[26px] text-ink-muted">{site.contactLine}</p>
      <div className="ak-reveal flex flex-wrap gap-6 text-base leading-[26px]">
        <a href={`mailto:${site.email}`} className={iconLink}>{site.email}</a>
        <a href={site.github} className={iconLink} target="_blank" rel="noreferrer">
          <FaGithub aria-hidden="true" className="size-4" />
          GitHub ↗
        </a>
        <a href={site.linkedin} className={iconLink} target="_blank" rel="noreferrer">
          <FaLinkedin aria-hidden="true" className="size-4" />
          LinkedIn ↗
        </a>
        {site.devpost && (
          <a href={site.devpost} className={iconLink} target="_blank" rel="noreferrer">
            <SiDevpost aria-hidden="true" className="size-4" />
            Devpost ↗
          </a>
        )}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className={`${container} py-6 text-sm leading-[22px] text-ink-muted`}>
        <span>{site.name}, 2026</span>
      </div>
    </footer>
  );
}

export { container };

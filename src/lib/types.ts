export type StatusState = "active" | "partial" | "waiting" | "done";

export type Status = {
  label: string;
  state: StatusState;
};

export type Stage = {
  name: string;
  description: string;
  status: Status;
};

export type RepoRef = {
  owner: string;
  repo: string;
};

export type Project = {
  slug: string;
  name: string;
  /** Spelled-out name shown in brackets after the short name, e.g. VSCS. */
  fullName?: string;
  year: string;
  /** One line, about 10 words: what it does. Edited here, never pulled from the repo. */
  description: string;
  award?: string;
  stack: string[];
  status: Status;
  repo?: RepoRef;
  href?: string;
  /** Devpost submission, for hackathon projects. */
  devpost?: string;
  /** 16:9 picture for the page header, from public/projects. Doubles as the demo video's thumbnail. */
  image?: { src: string; alt: string };
  /** YouTube video ID. Plays at the top of the project's page. */
  demoVideoId?: string;
  /** The featured project gets the locked detection frame and the stage track. */
  featured?: boolean;
  stages?: Stage[];
  /** Zero-based index into stages. */
  currentStage?: number;
  /** ISO date of the latest commit, filled in from GitHub at render time. */
  updatedAt?: string;
};

export type Entry = { title: string; text: string };

/** Content for a project's own page. Required fields are the minimum for a new page. */
export type ProjectPageContent = {
  /** What goes in, what comes out, and where it was built. Three or four, a few words each. */
  facts: { label: string; value: string }[];
  /** What it is and why it exists, one string per paragraph. */
  overview: string[];
  /** The pipeline or user flow, in order. Name a step after a stage to show its live status. */
  steps: Entry[];
  results?: { note?: string; items: { value: string; label: string }[] };
  challenges?: Entry[];
  next?: string;
  limits?: string;
  skills: { group: string; items: string[] }[];
  /** Event or build photos from public/projects, with their pixel size. */
  photos?: { src: string; alt: string; caption: string; width: number; height: number }[];
};

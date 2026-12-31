import type { Project } from "@/lib/types";

/**
 * Editorial content for every project. Descriptions, stacks and awards live here
 * so you control the copy. Status, stages and the current stage are defaults:
 * when a repo publishes a site.json, those fields are replaced by the repo's values.
 */
export const projects: Project[] = [
  {
    slug: "vscs",
    name: "VSCS",
    fullName: "Vehicle Scanning Collision System",
    year: "2026",
    description: "Segments a scanned vehicle into its parts and scores collision risk for each one.",
    stack: ["Python", "PyTorch", "OpenCV"],
    status: { label: "Building", state: "active" },
    repo: { owner: "AlvinKalaivannan", repo: "VSCS-Vehicle-Scanning-Collision-System-" },
    href: "https://github.com/AlvinKalaivannan/VSCS-Vehicle-Scanning-Collision-System-",
    featured: true,
    currentStage: 0,
    stages: [
      { name: "Scan", description: "Phone video of a vehicle into a metric 3D model.", status: { label: "Capture prep", state: "active" } },
      { name: "Segment", description: "The model split into individual components.", status: { label: "Tested on fixture", state: "partial" } },
      { name: "Track", description: "Nearby objects detected and tracked in 3D.", status: { label: "Built, awaiting capture", state: "waiting" } },
      { name: "Score", description: "Collision risk and time to contact, per component.", status: { label: "In progress", state: "active" } },
    ],
  },
  {
    slug: "overstride",
    name: "Overstride",
    year: "2026",
    description: "Measures running joint angles from video within 3.4° of motion capture.",
    stack: ["Python", "PyTorch", "AthleticsPose", "MoVi", "Google Colab"],
    status: { label: "Demo built", state: "done" },
    repo: { owner: "AlvinKalaivannan", repo: "Overstride_V2" },
    href: "https://github.com/AlvinKalaivannan/Overstride_V2",
    demoVideoId: "5af0mqYFZwc",
    image: { src: "/projects/overstride.png", alt: "Runner filmed from the side with tracked joints drawn over the body" },
  },
  {
    slug: "bananamov",
    name: "BananaMOV",
    year: "2026",
    description: "Generates royalty-free music for any video using a VLM pipeline.",
    award: "Best Use of ElevenLabs, JAMHacks 10",
    stack: ["Next.js", "TypeScript", "Gemini 2.5 Flash", "ElevenLabs"],
    status: { label: "Complete", state: "done" },
    href: "https://github.com/hppddub/jamhacks2026",
    devpost: "https://devpost.com/software/bananamov",
    image: { src: "/projects/bananamov.png", alt: "BananaMOV home page with the headline Score your video with AI" },
  },
  {
    slug: "grabby",
    name: "Grabby",
    year: "2025",
    description: "Counts push-ups by webcam and spends them on a robotic pointer.",
    award: "4th of 60+ teams, Scrapyard Hacks Toronto",
    stack: ["Python", "OpenCV", "MediaPipe", "Arduino", "C++"],
    status: { label: "Complete", state: "done" },
    href: "https://github.com/RyanRoyc/Grabby",
  },
  {
    slug: "konnect",
    name: "Konnect",
    year: "2025",
    description: "Android app that notifies nearby users so they can meet up.",
    award: "Best Pitch, United Hacks V5",
    stack: ["Kotlin", "Java", "Android", "Supabase"],
    devpost: "https://devpost.com/software/konnect-uqfmc3",
    status: { label: "Complete", state: "done" },
  },
];

export const site = {
  name: "Alvin Kalaivannan",
  /** Square photo in public/, e.g. "/alvin.jpg". While empty the hero circle shows initials. */
  photo: "/alvin.jpg",
  line: "Computer Engineering at UofT. Building CV and ML systems that flag risk before it turns into damage.",
  availability: "Open to summer 2027 internships",
  contactLine: "I'm looking for CV and ML internships for summer 2027. Email is the fastest way to reach me.",
  email: "alvin.kalaivannan@mail.utoronto.ca",
  github: "https://github.com/AlvinKalaivannan",
  /** Devpost profile URL. While empty the contact link is hidden. */
  devpost: "https://devpost.com/AlvinKalaivannan",
  linkedin: "https://linkedin.com/in/alvinkalaivannan",
  resume: "/resume.pdf",
};

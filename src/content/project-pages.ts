import type { ProjectPageContent } from "@/lib/types";

/**
 * Long-form content for /projects/[slug], keyed by slug. Every page uses the same template
 * (src/app/projects/[slug]/page.tsx) and section order; leave a section out and it's skipped.
 * Facts only: numbers come from the project's own README or results.
 */
export const projectPages: Record<string, ProjectPageContent> = {
  vscs: {
    facts: [
      { label: "Takes in", value: "Phone video of a vehicle, then driving footage" },
      { label: "Gives back", value: "A risk score and time to contact for each part" },
      { label: "Subject vehicle", value: "2025 Toyota RAV4" },
    ],
    overview: [
      "Parking sensors treat a car as one box and report one distance. They can't tell you that a mirror is about to hit a post, or that a wheel is about to touch a curb.",
      "VSCS splits the vehicle into its parts, such as bumper corners, mirrors, wheels, doors and the underbody, and estimates collision risk for each one. Each part also has a severity weight, so the system can say which part is at risk and how much a hit would matter.",
    ],
    steps: [
      { title: "Scan", text: "A phone video taken around the vehicle becomes a 3D model. Printed markers of known size give it real-world scale." },
      { title: "Segment", text: "The model is split into components, and each one gets its own simplified collision shape." },
      { title: "Track", text: "Nearby people, vehicles and objects are detected in driving footage, placed on the ground plane and followed with a Kalman filter to estimate their speed." },
      { title: "Score", text: "The vehicle's possible paths are projected forward. Each component gets a clearance, a time to contact and a risk score." },
    ],
    results: {
      note: "These are tests on synthetic scenes. Nothing has been measured on real footage yet.",
      items: [
        { value: "200 of 200", label: "simulated runs where two people crossed 0.6 m apart and the tracker kept them separate" },
        { value: "7.5%", label: "volume error of the collision model on the test shape, down from 33% with the first method" },
      ],
    },
    challenges: [
      { title: "Duplicate tracks", text: "The tracker rejected about 1% of real detections as outliers, and each one started a second track for the same person. A looser second check before starting a new track fixed it." },
      { title: "Speed", text: "The object detector takes about 750 ms per image on a laptop CPU, too slow to run live, so heavy steps run on a GPU." },
    ],
    next: "A near-real-time demo on existing vehicle footage, planned for January 2027, with each component's risk score reporting its own uncertainty. The full system will be compared against a version that treats the vehicle as a single box.",
    limits: "VSCS is an advisory-only research prototype. It is not a safety device and doesn't control a vehicle.",
    skills: [
      { group: "Languages", items: ["Python"] },
      { group: "CV and ML", items: ["PyTorch", "OpenCV", "RT-DETR"] },
      { group: "3D and geometry", items: ["Open3D", "trimesh", "Shapely", "CoACD", "NumPy", "SciPy"] },
      { group: "Methods", items: ["Camera calibration", "Kalman filtering", "Multi-object tracking", "Visual odometry", "3D segmentation"] },
      { group: "Tooling", items: ["pytest", "Pydantic", "Rerun", "Google Colab"] },
    ],
  },

  overstride: {
    facts: [
      { label: "Takes in", value: "One side-on video of a runner" },
      { label: "Gives back", value: "Knee and thigh angles, with the error of each" },
      { label: "Runs", value: "Offline, on the user's own computer" },
    ],
    overview: [
      "Measuring how someone runs usually takes a motion capture lab. Overstride does it from one side-on video, and reports knee and thigh angles for each leg.",
      "It started as an injury screening project. The data didn't support that, so it became a measurement tool that states how far off its own numbers are.",
    ],
    steps: [
      { title: "Check the clip", text: "The tool refuses footage it can't measure well, such as a runner who isn't filmed from the side." },
      { title: "Find the joints", text: "A keypoint detector locates the runner and marks 17 body points in every frame." },
      { title: "Lift to 3D", text: "A pose model fine-tuned on athletes turns the 2D points into a 3D skeleton." },
      { title: "Catch misread legs", text: "Frames where the left and right legs were swapped or misplaced are left out. If more than 20% are unusable, the clip is refused." },
      { title: "Write the report", text: "The result is a single HTML file with the angle of each knee and thigh over time, next to the error measured for each. Everything runs offline, so the video never leaves the computer." },
    ],
    results: {
      note: "Average error against motion capture. Lower is better.",
      items: [
        { value: "3.4°", label: "joint-angle error on the sports dataset the pose model was tuned for" },
        { value: "8.1°", label: "error on five people from a different lab, tested once after the method was frozen" },
        { value: "8.4°", label: "error for the knee nearest the camera on indoor iPhone video of ten people, no worse than the 9.2° from a lab camera on the same jogs" },
        { value: "0 of 60", label: "pre-registered injury tests passed, so injury screening was ruled out" },
      ],
    },
    challenges: [
      { title: "Letting go of injury screening", text: "No model beat a simple control that used only demographics. Much of what looked like a signal came from how the data was collected, not from how people ran." },
      { title: "The hip measurement", text: "The largest error on new footage came from the 3D model and the lab defining the trunk differently. Measuring the thigh against gravity instead takes the trunk out of the calculation." },
      { title: "Speed", text: "The goal was 20 frames per second on a laptop, and it wasn't met. A 10-second clip takes about 3.7 minutes, so the tool runs offline." },
    ],
    next: "Live analysis is on hold. It needs a faster detector, and a pose model retrained to match it.",
    limits: "Overstride reports measurements only. It makes no injury or medical claims. Outdoor clips are harder to read than the indoor ones it was measured on.",
    skills: [
      { group: "Languages", items: ["Python", "MATLAB"] },
      { group: "CV and ML", items: ["PyTorch", "torchvision", "OpenCV", "AthleticsPose", "Keypoint R-CNN", "scikit-learn"] },
      { group: "Data", items: ["NumPy", "pandas", "Matplotlib", "BML MoVi", "AthletePose3D"] },
      { group: "Methods", items: ["3D pose estimation", "Biomechanics", "Error budgeting", "Held-out testing", "Pre-registration", "Bootstrap confidence intervals"] },
      { group: "Tooling", items: ["Google Colab", "Kaggle", "pytest", "GitHub Actions"] },
    ],
  },

  bananamov: {
    facts: [
      { label: "Takes in", value: "Any video" },
      { label: "Gives back", value: "An original score that follows it" },
      { label: "Built at", value: "JAMHacks 10, in a team of four" },
    ],
    overview: [
      "Finding music that fits a video is slow, and most of it is copyrighted. BananaMOV watches the video and writes an original score for it.",
      "The score follows the video's own timeline, so it changes when the footage does instead of looping underneath it.",
    ],
    steps: [
      { title: "Upload", text: "The user drops in a video and previews it in the browser." },
      { title: "Analyze", text: "Gemini 2.5 Flash breaks the video into timed segments and describes the mood, pacing and energy of each." },
      { title: "Compose", text: "Those segments become a composition plan, and ElevenLabs generates the music section by section." },
      { title: "Edit", text: "Demucs splits the score into stems. A browser-based audio editor lets the user trim, split, mix and add effects." },
      { title: "Export", text: "The finished mix downloads as a WAV, or saves to a project to come back to." },
    ],
    challenges: [
      { title: "Matching music to footage", text: "One prompt for a whole video gives one flat mood. Building the plan from the video's segments is what lets the score rise and fall with it." },
    ],
    photos: [
      {
        src: "/projects/jamhacks-venue.jpg",
        alt: "A tall atrium with red staircases, seen from an upper floor, with a purple number 10 balloon below",
        caption: "The JAMHacks 10 venue.",
        width: 1600,
        height: 1200,
      },
      {
        src: "/projects/jamhacks-e7.jpg",
        alt: "A hallway entrance under a sign reading E7, Floor 4",
        caption: "E7, floor 4.",
        width: 900,
        height: 1200,
      },
    ],
    skills: [
      { group: "Languages", items: ["TypeScript", "SQL"] },
      { group: "AI", items: ["Gemini 2.5 Flash", "ElevenLabs Music API", "Demucs"] },
      { group: "Frontend", items: ["Next.js", "React", "Tailwind CSS", "TanStack Query", "Web Audio API"] },
      { group: "Backend", items: ["REST APIs", "Neon Postgres", "Drizzle ORM", "Vercel Blob", "Clerk"] },
    ],
  },

  grabby: {
    facts: [
      { label: "Takes in", value: "Push-ups, voice and hand movement" },
      { label: "Gives back", value: "Mouse clicks, and a laser that follows the cursor" },
      { label: "Built at", value: "Scrapyard Hacks Toronto, with teammates" },
    ],
    overview: [
      "Grabby makes you earn your clicks. It counts push-ups over a webcam, and each rep pays for a click you can spend with your voice or a hand gesture.",
      "A robotic pointer sits beside the screen and physically follows the cursor as it moves.",
    ],
    steps: [
      { title: "Count", text: "MediaPipe tracks the body through a webcam and counts push-ups in a 60-second session, with sarcastic spoken commentary along the way." },
      { title: "Earn", text: "Each push-up adds clicks to a balance that's saved between sessions." },
      { title: "Spend", text: "Voice commands trigger the clicks. Hand tracking moves the cursor: close your fingers to grab, then drag." },
      { title: "Point", text: "Cursor coordinates stream over serial to an Arduino, which drives two servo motors to aim a laser pointer at the same spot." },
    ],
    skills: [
      { group: "Languages", items: ["Python", "C++"] },
      { group: "CV", items: ["OpenCV", "MediaPipe", "NumPy", "Pose tracking", "Hand tracking"] },
      { group: "Hardware", items: ["Arduino", "Servo motors", "Serial communication"] },
      { group: "Interaction", items: ["Speech recognition", "Text to speech", "PyAutoGUI"] },
    ],
  },

  konnect: {
    facts: [
      { label: "Takes in", value: "Where registered users are" },
      { label: "Gives back", value: "A nudge to meet when two are close" },
      { label: "Built at", value: "United Hacks V5, in a team of four" },
    ],
    overview: [
      "Konnect is an Android app that gets people to meet in person. When two registered users are near each other, it notifies both so they can meet up.",
      "The idea borrows from LinkedIn, Tinder and Pokémon GO: explore your surroundings, find people and local events, and earn rewards for showing up.",
    ],
    steps: [
      { title: "Locate", text: "An interactive map, built on the Google Maps and Geolocation APIs, shows what's around you." },
      { title: "Notify", text: "When two users are close to each other, both get a notification to meet." },
      { title: "Reward", text: "Meeting in person earns XP, with quests and leaderboards to keep it going." },
      { title: "Sync", text: "Supabase handles sign-in and keeps data in sync across devices in real time." },
    ],
    skills: [
      { group: "Languages", items: ["Kotlin", "Java"] },
      { group: "Mobile", items: ["Android", "Google Maps API", "Geolocation API", "Notifications"] },
      { group: "Backend", items: ["Supabase", "Authentication", "Real-time sync"] },
    ],
  },
};

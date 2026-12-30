import type { BrandId } from "@/lib/project-brands";
import type { ListingId } from "@/lib/project-media";

export type ProjectLinkKind = "github" | "live" | "slides" | "pdf";

export interface ProjectLink {
  kind: ProjectLinkKind;
  href: string;
  label?: string;
}

export interface ProjectCopy {
  techStack: string;
  description: string;
  links: ProjectLink[];
}

export interface ListingCopy extends ProjectCopy {
  tagline: string;
  blurb: string;
}

const linkLabels: Record<ProjectLinkKind, string> = {
  github: "GitHub",
  live: "Live site",
  slides: "Slides",
  pdf: "PDF",
};

export function projectLinkLabel(link: ProjectLink): string {
  return link.label ?? linkLabels[link.kind];
}

function paragraphs(...lines: string[]): string {
  return lines.join("\n\n");
}

export const highlightCopy: Record<BrandId, ProjectCopy> = {
  airphabets: {
    techStack: "Kotlin, Wear OS, TensorFlow Lite, Gemini",
    description: paragraphs(
      "Kids learn their letters by writing them in the air. A smartwatch reads the motion, recognizes the letter on the device, and responds right away, even offline.",
      "We trained the model on 10,560 gesture samples that we recorded ourselves. It reaches 96.91% accuracy in 7.8\u00a0ms on average. Teachers get a companion app to create activities and follow each learner’s progress.",
      "It grew out of Kusho’, our thesis, and became a Top 16 finalist among 200+ teams at the ASEAN AI Hackathon 2026.",
    ),
    links: [
      { kind: "slides", href: "https://canva.link/asean-airphabets-deck" },
      { kind: "github", href: "https://github.com/wncelrcn/Airphabets" },
    ],
  },
  kusho: {
    techStack: "Kotlin, Wear OS, TensorFlow Lite, Gemini",
    description: paragraphs(
      "Our undergraduate thesis: a smartwatch app that helps early learners, ages 3 to 6, practice letters by writing them in the air.",
      "It recognizes all 52 uppercase and lowercase letters with 98.56% average accuracy in 13.59\u00a0ms, and left-handed kids get models of their own. Teachers build word banks, assign activities, and track progress from an Android app.",
      "We tested it with 13 early learners and 2 educators. They rated it 3.77 and 3.93 out of 4.",
    ),
    links: [
      { kind: "slides", href: "https://canva.link/kusho-final-presentation" },
      { kind: "github", href: "https://github.com/wncelrcn/Kusho" },
    ],
  },
  tala: {
    techStack: "Next.js, LangGraph, Gemini, Neon",
    description: paragraphs(
      "A mental wellness journal for Filipinos who need a safe place to start. Talk it out, write freely, or follow a guided prompt, then slow down with breathing and grounding exercises.",
      "Safety is a step in the system, not a line in a prompt. When Tala detects a crisis, it shows Philippine hotlines and professional help instead of a chat reply.",
      "Built in two days for InnOlympics 2026.",
    ),
    links: [
      { kind: "live", href: "https://innolympics-app.vercel.app" },
      { kind: "github", href: "https://github.com/grgttdln/Innolympics-App" },
    ],
  },
  rippl: {
    techStack: "React Native, Expo, Supabase",
    description: paragraphs(
      "One habit. One Ripple. Log a daily eco-habit, share it with the community, and watch everyone’s impact add up.",
      "We didn’t want another awareness campaign. Rippl makes sustainable habits feel worth doing, with the same social pull that keeps people running on Strava and learning on Duolingo.",
      "Built in 24 hours at Blue Hacks 2026, and the first product from Neko Labs.",
    ),
    links: [
      { kind: "live", href: "https://youtube.com/shorts/dUlkLlId19c", label: "Demo video" },
      { kind: "slides", href: "https://canva.link/fm3jmuq7wmrvtsl" },
    ],
  },
  sanka: {
    techStack: "React Native, Expo, Supabase, OpenAI",
    description: paragraphs(
      "An AI travel companion for the Philippines that speaks your language. Say or tap what you feel like doing, and SanKa helps with the places, the commute, and the booking.",
      "It puts local businesses first. Owners get their own side of the app, with listings, bookings, and analytics.",
      "Champion of the South Luzon leg and Top 6 nationwide at the Byte Forward Hackathon 2025.",
    ),
    links: [{ kind: "github", href: "https://github.com/wncelrcn/SanKa" }],
  },
  mindmap: {
    techStack: "Next.js, FastAPI, Supabase, MiniLM",
    description: paragraphs(
      "A journal that helps you understand what you feel. Write freely or follow a guide, and MindMap picks out the emotions in each entry and turns them into insights, coping strategies, and a weekly recap.",
      "I fine-tuned the emotion model on Google’s GoEmotions dataset, which covers 28 emotion classes.",
      "In beta testing with 30 students, 93.3% said they would recommend it.",
    ),
    links: [
      { kind: "live", href: "https://mindmap-journals.vercel.app" },
      { kind: "github", href: "https://github.com/wncelrcn/MindMap" },
    ],
  },
};

export const listingCopy: Record<ListingId, ListingCopy> = {
  "ai-scheduling-agent": {
    tagline: "Agentic Meeting Scheduler",
    blurb: "Ask for a meeting in plain words, and it finds a time that works for everyone.",
    techStack: "Next.js, FastAPI, LangGraph, Gemini, Supabase",
    description: paragraphs(
      "Finding a time that works for everyone takes too many messages. Tell the agent who you want to meet and when. It checks everyone’s calendar, ranks the open slots, and sends the proposal.",
      "When someone declines, a second agent looks for new times. Mark a person as priority, and the meeting won’t go ahead without them.",
    ),
    links: [{ kind: "github", href: "https://github.com/wncelrcn/AI-Scheduling-Agent" }],
  },
  neuroview: {
    tagline: "Brain MRI Classifier",
    blurb: "A neural network trained from scratch to tell three types of brain tumor apart.",
    techStack: "Next.js, Flask, Supabase, Kotlin",
    description: paragraphs(
      "Upload a brain MRI scan and NeuroView tells glioma, meningioma, pituitary tumor, and no tumor apart, with 93.5% accuracy on test data.",
      "We trained the network from scratch for our deep learning course, then built a web app and an Android app around it.",
    ),
    links: [
      { kind: "live", href: "https://neuroview-brainscans.vercel.app" },
      { kind: "github", href: "https://github.com/wncelrcn/NeuroView" },
    ],
  },
  adsafecare: {
    tagline: "Ad Compliance Checker",
    blurb: "Finds risky claims in healthcare ads and suggests a safer rewrite.",
    techStack: "Next.js, Gemini, Material UI",
    description: paragraphs(
      "Healthcare ads have strict rules. AdSafeCare reads the copy and the image, flags unsupported claims, missing disclaimers, and misleading language, then suggests a rewrite.",
      "Built in 24 hours for GoRocky at Ship or Be Shipped 2025, where it won the bounty.",
    ),
    links: [
      { kind: "live", href: "https://kaya-healthcare-ad-compliance-valid.vercel.app" },
      {
        kind: "github",
        href: "https://github.com/grgttdln/Kaya-Healthcare-Ad-Compliance-Validator",
      },
    ],
  },
  metrowatch: {
    tagline: "Community Safety App",
    blurb: "Neighbors report floods, traffic, and other problems on one live map.",
    techStack: "React Native, Next.js, Supabase, Leaflet",
    description: paragraphs(
      "MetroWatch lets Filipinos report problems in their neighborhood, from garbage and flooding to traffic and vandalism. Reports show up on a live map, and the community votes on them.",
      "Built for DLSU Hackercup 2025, our first hackathon.",
    ),
    links: [
      { kind: "github", href: "https://github.com/grgttdln/MetroWatch-Web", label: "Web app" },
      {
        kind: "github",
        href: "https://github.com/grgttdln/MetroWatch-Mobile",
        label: "Mobile app",
      },
      { kind: "slides", href: "https://canva.link/fql8rpem3grurcn" },
    ],
  },
  presenza: {
    tagline: "Face Recognition Attendance",
    blurb: "Event attendance that a camera takes for you.",
    techStack: "Next.js, Firebase, Python, OpenCV",
    description: paragraphs(
      "Create an event, point a camera at the door, and Presenza recognizes each attendee and marks them on time or late.",
      "Organizers see the list for every event and can export it as a PDF.",
    ),
    links: [
      { kind: "github", href: "https://github.com/wncelrcn/Presenza-Face-Recognition" },
    ],
  },
  ecotrack: {
    tagline: "Digital Carbon Tracker",
    blurb: "Shows the carbon footprint of your screen time.",
    techStack: "React Native, Firebase",
    description: paragraphs(
      "Screen time has a footprint too. EcoTrack reads your app usage on Android and estimates the carbon emissions behind it, category by category.",
      "Daily challenges, coins, levels, and a weekly leaderboard give you a reason to cut it down.",
    ),
    links: [
      { kind: "github", href: "https://github.com/wncelrcn/EcoTrack" },
    ],
  },
  wizzy: {
    tagline: "AI Flashcards",
    blurb: "Turns your study material into flashcards.",
    techStack: "Next.js, Material UI, Firebase, Groq",
    description: paragraphs(
      "Give Wizzy your study material and it writes the flashcards for you. Keep them in decks and come back to review anytime.",
    ),
    links: [
      { kind: "live", href: "https://wizzyflashcards.vercel.app" },
      { kind: "github", href: "https://github.com/wncelrcn/Wizzy" },
    ],
  },
  classmate: {
    tagline: "Student Companion App",
    blurb: "Classes, to-dos, and a Pomodoro timer in one Android app.",
    techStack: "C#, Xamarin.Android",
    description: paragraphs(
      "ClassMate keeps a student’s day in one place: class schedules, a to-do list, and a Pomodoro timer, with a dashboard that shows what is due on each date.",
      "Built for our mobile app development course.",
    ),
    links: [
      { kind: "github", href: "https://github.com/wncelrcn/ClassMate" },
    ],
  },
  "breast-cancer-diagnosis": {
    tagline: "Machine Learning Research",
    blurb: "Four classic models compared on one question: benign or malignant?",
    techStack: "Python, scikit-learn, pandas",
    description: paragraphs(
      "A research paper for our machine learning course. We compared logistic regression, KNN, SVM, and random forest on the Breast Cancer Wisconsin dataset, each with three sets of features.",
      "SVM with the full feature set came out on top, with an F1-score of 0.9912.",
    ),
    links: [
      { kind: "pdf", href: "https://drive.google.com/file/d/1TAI-I2Be56vEgABKIIq6hgHxP9ZyDMJN/view", label: "Paper" },
      { kind: "github", href: "https://github.com/wncelrcn/Breast-Cancer-Diagnosis" },
    ],
  },
};

import { notFound } from "next/navigation";
import SectionPage from "@/components/section-page";

const sections = {
  courses: {
    title: "My Courses",
    description: "Explore subjects and organise your learning.",
    icon: "📚",
    features: [
      "Browse available subjects",
      "View course chapters",
      "Track course completion",
      "Continue recent learning"
    ]
  },
  syllabus: {
    title: "Class 1–12 Syllabus",
    description: "Explore your class, board, subjects and chapters.",
    icon: "📖",
    features: [
      "Choose your class",
      "Choose your board",
      "Explore subjects",
      "Browse chapter-wise syllabus"
    ]
  },
  notes: {
    title: "Study Notes",
    description: "Find organised notes and chapter-wise revision material.",
    icon: "📝",
    features: [
      "Chapter-wise notes",
      "Quick revision points",
      "Important concepts",
      "Saved study resources"
    ]
  },
  timetable: {
    title: "Study Timetable",
    description: "Plan your study sessions and build a regular routine.",
    icon: "🗓️",
    features: [
      "Create study sessions",
      "Organise subjects",
      "View your weekly plan",
      "Track completed sessions"
    ]
  },
  revision: {
    title: "Revision Centre",
    description: "Bring your learning together with focused revision.",
    icon: "🔁",
    features: [
      "Review completed chapters",
      "Revise important topics",
      "Find saved revision material",
      "Prepare for upcoming tests"
    ]
  },
  flashcards: {
    title: "Flashcards",
    description: "Practise important terms, facts and concepts.",
    icon: "🗂️",
    features: [
      "Browse flashcard sets",
      "Study questions and answers",
      "Mark cards for review",
      "Track revision activity"
    ]
  },
  tests: {
    title: "Tests & Quizzes",
    description: "Practise questions and check your understanding.",
    icon: "✍️",
    features: [
      "Choose a subject",
      "Attempt practice quizzes",
      "Review submitted answers",
      "View saved test results"
    ]
  },
  progress: {
    title: "My Progress",
    description: "Understand your learning activity and achievements.",
    icon: "📈",
    features: [
      "View completed chapters",
      "Review test history",
      "Track course activity",
      "See learning trends"
    ]
  },
  profile: {
    title: "My Profile",
    description: "Manage your student account information.",
    icon: "👤",
    features: [
      "View student details",
      "Manage class information",
      "Update account preferences",
      "Manage your learning profile"
    ]
  },
  settings: {
    title: "Settings",
    description: "Manage your VidyaSetu account preferences.",
    icon: "⚙️",
    features: [
      "Account preferences",
      "Learning preferences",
      "Privacy information",
      "Account settings"
    ]
  }
} as const;

type SectionSlug = keyof typeof sections;

export default async function DynamicSectionPage({
  params
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;

  if (!Object.prototype.hasOwnProperty.call(sections, section)) {
    notFound();
  }

  const page = sections[section as SectionSlug];

  return (
    <SectionPage
      title={page.title}
      description={page.description}
      icon={page.icon}
      features={[...page.features]}
    />
  );
}

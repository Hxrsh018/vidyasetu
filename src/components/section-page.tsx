"use client";

import Link from "next/link";

type SectionPageProps = {
  title: string;
  description: string;
  icon: string;
  features: string[];
};

const navigation = [
  { label: "Dashboard", icon: "⌂", href: "/" },
  { label: "My Courses", icon: "▤", href: "/courses" },
  { label: "Class 1–12 Syllabus", icon: "▦", href: "/syllabus" },
  { label: "Study Notes", icon: "▧", href: "/notes" },
  { label: "Study Timetable", icon: "◷", href: "/timetable" },
  { label: "Revision Centre", icon: "↻", href: "/revision" },
  { label: "Flashcards", icon: "▣", href: "/flashcards" },
  { label: "Tests & Quizzes", icon: "✓", href: "/tests" },
  { label: "My Progress", icon: "▥", href: "/progress" }
];

export default function SectionPage({
  title,
  description,
  icon,
  features
}: SectionPageProps) {
  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <Link href="/" className="brand">
          <div className="brand-mark">V</div>
          <div>
            <div className="brand-name">VidyaSetu</div>
            <div className="brand-caption">Your learning bridge</div>
          </div>
        </Link>

        <p className="nav-label">Workspace</p>

        <nav className="nav-list" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="nav-link"
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <p className="nav-label">Account</p>
          <nav className="nav-list">
            <Link href="/profile" className="nav-link">
              <span className="nav-icon">◉</span>
              My Profile
            </Link>
            <Link href="/settings" className="nav-link">
              <span className="nav-icon">⚙</span>
              Settings
            </Link>
          </nav>
          <div className="help-card">
            <strong>Keep learning every day!</strong>
            <p>Small steps and regular practice make learning easier.</p>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb">
            <Link href="/">Workspace</Link> / <strong>{title}</strong>
          </div>

          <div className="topbar-right">
            <div className="profile-mini">
              <div className="avatar">S</div>
              <div>
                <div className="profile-label">Student</div>
                <div className="profile-sub">VidyaSetu workspace</div>
              </div>
            </div>
          </div>
        </header>

        <div className="content">
          <section className="section-hero">
            <div className="section-hero-icon">{icon}</div>
            <div>
              <p className="eyebrow">VIDYASETU LEARNING SPACE</p>
              <h1 className="welcome-title">{title}</h1>
              <p className="welcome-description">{description}</p>
            </div>
          </section>

          <section className="section-panel">
            <div className="section-heading">
              <h2>What you can do here</h2>
              <span>Learning tools</span>
            </div>

            <div className="feature-grid">
              {features.map((feature, index) => (
                <div className="feature-card" key={feature}>
                  <span className="feature-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <strong>{feature}</strong>
                </div>
              ))}
            </div>
          </section>

          <section className="section-panel">
            <div className="empty-state">
              <div>
                <div className="empty-state-icon">{icon}</div>
                <strong>This section is ready for setup</strong>
                <p>
                  The page is connected. Its learning tools and saved student
                  data will be activated in the upcoming development stages.
                </p>
              </div>
            </div>
          </section>

          <Link href="/" className="back-link">
            ← Back to Dashboard
          </Link>

          <div className="footer-note">
            VidyaSetu · Learn with clarity. Revise with confidence.
          </div>
        </div>
      </main>
    </div>
  );
}

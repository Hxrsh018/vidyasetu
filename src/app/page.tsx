"use client";

import { useState } from "react";
import Link from "next/link";

const navigation = [
  { label: "Dashboard", icon: "⌂", href: "/", active: true },
  { label: "My Courses", icon: "▤", href: "/courses" },
  { label: "Class 1–12 Syllabus", icon: "▦", href: "/syllabus" },
  { label: "Study Notes", icon: "▧", href: "/notes" },
  { label: "Study Timetable", icon: "◷", href: "/timetable" },
  { label: "Revision Centre", icon: "↻", href: "/revision" },
  { label: "Flashcards", icon: "▣", href: "/flashcards" },
  { label: "Tests & Quizzes", icon: "✓", href: "/tests" },
  { label: "My Progress", icon: "▥", href: "/progress" }
];

const quickLinks = [
  {
    title: "Explore Courses",
    subtitle: "Browse your subjects",
    icon: "📚",
    href: "/courses"
  },
  {
    title: "Chapter Notes",
    subtitle: "Learn topic by topic",
    icon: "📝",
    href: "/notes"
  },
  {
    title: "Flashcards",
    subtitle: "Revise key concepts",
    icon: "🗂️",
    href: "/flashcards"
  },
  {
    title: "Practice Tests",
    subtitle: "Check your learning",
    icon: "✍️",
    href: "/tests"
  },
  {
    title: "Revision Centre",
    subtitle: "Review what you learn",
    icon: "🔁",
    href: "/revision"
  },
  {
    title: "Study Timetable",
    subtitle: "Organise your study time",
    icon: "🗓️",
    href: "/timetable"
  }
];

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);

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
              key={item.label}
              href={item.href}
              className={`nav-link ${item.active ? "active" : ""}`}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <p className="nav-label">Account</p>
          <nav className="nav-list" aria-label="Account navigation">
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
            <p>
              Small steps, regular revision and practice can make learning
              easier.
            </p>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="mobile-menu-button"
              type="button"
              aria-label="Open menu"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? "×" : "☰"}
            </button>
            <div className="breadcrumb">
              Workspace <strong>/ Dashboard</strong>
            </div>
          </div>

          <div className="topbar-right">
            <div className="search-box">
              <span>⌕</span>
              <span>Search learning resources</span>
            </div>
            <div className="profile-mini">
              <div className="avatar">S</div>
              <div>
                <div className="profile-label">Student</div>
                <div className="profile-sub">Welcome to VidyaSetu</div>
              </div>
            </div>
          </div>
        </header>

        {menuOpen && (
          <div className="mobile-nav">
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="nav-link"
                onClick={() => setMenuOpen(false)}
              >
                <span className="nav-icon">{item.icon}</span>
                {item.label}
              </Link>
            ))}
            <Link
              href="/profile"
              className="nav-link"
              onClick={() => setMenuOpen(false)}
            >
              <span className="nav-icon">◉</span>
              My Profile
            </Link>
          </div>
        )}

        <div className="content">
          <section className="welcome-row">
            <div>
              <p className="eyebrow">STUDENT WORKSPACE</p>
              <h1 className="welcome-title">Welcome to VidyaSetu 👋</h1>
              <p className="welcome-description">
                Your learning journey starts here. Learn, revise and track
                your progress in one place.
              </p>
            </div>
            <div className="date-pill">✦ Your learning space</div>
          </section>

          <section className="hero-card">
            <div className="hero-content">
              <p className="hero-kicker">A smarter way to learn</p>
              <h2 className="hero-title">
                Make every study session count.
              </h2>
              <p className="hero-description">
                Explore your subjects, organise your study routine and
                strengthen your understanding with revision and practice.
              </p>
              <Link href="/courses" className="hero-button">
                Explore learning →
              </Link>
            </div>
            <div className="hero-symbol" aria-hidden="true">
              🎓
            </div>
          </section>

          <div className="section-heading">
            <h2>Your learning overview</h2>
            <span>Progress will appear after you start learning</span>
          </div>

          <section className="stats-grid">
            <div className="stat-card">
              <div className="stat-top">
                Enrolled courses
                <span className="stat-icon">📚</span>
              </div>
              <div className="stat-value">—</div>
              <div className="stat-note">Connect your student account</div>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                Chapters completed
                <span className="stat-icon">✓</span>
              </div>
              <div className="stat-value">—</div>
              <div className="stat-note">Your completed chapters</div>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                Tests attempted
                <span className="stat-icon">✍️</span>
              </div>
              <div className="stat-value">—</div>
              <div className="stat-note">Your practice history</div>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                Overall progress
                <span className="stat-icon">📈</span>
              </div>
              <div className="stat-value">—</div>
              <div className="stat-note">Calculated from saved activity</div>
            </div>
          </section>

          <section className="dashboard-grid">
            <div className="panel">
              <div className="panel-title-row">
                <h2 className="panel-title">Continue learning</h2>
                <Link href="/courses" className="panel-link">
                  View courses →
                </Link>
              </div>
              <div className="empty-state">
                <div>
                  <div className="empty-state-icon">📖</div>
                  <strong>Your learning space is ready</strong>
                  <p>
                    Once you enrol in a course and study a chapter, your
                    recent learning activity will appear here.
                  </p>
                </div>
              </div>
            </div>

            <div className="panel">
              <div className="panel-title-row">
                <h2 className="panel-title">Today&apos;s study plan</h2>
                <Link href="/timetable" className="panel-link">
                  Open timetable →
                </Link>
              </div>
              <div className="empty-state">
                <div>
                  <div className="empty-state-icon">🗓️</div>
                  <strong>No study plan added yet</strong>
                  <p>
                    Create your timetable to organise your subjects and
                    study sessions.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <div className="section-heading">
            <h2>Quick access</h2>
            <span>Jump into your learning tools</span>
          </div>

          <section className="quick-grid">
            {quickLinks.map((item) => (
              <Link href={item.href} className="quick-card" key={item.title}>
                <div className="quick-icon">{item.icon}</div>
                <div>
                  <strong>{item.title}</strong>
                  <span>{item.subtitle}</span>
                </div>
              </Link>
            ))}
          </section>

          <div className="footer-note">
            VidyaSetu · Learn with clarity. Revise with confidence.
          </div>
        </div>
      </main>
    </div>
  );
}

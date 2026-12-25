import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VidyaSetu | Learn. Revise. Achieve.",
  description:
    "VidyaSetu is a student learning platform for courses, notes, revision, flashcards, tests and progress tracking.",
  applicationName: "VidyaSetu"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

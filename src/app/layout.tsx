import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { StudyStoreProvider } from "@/lib/store/useStudyStore";
import { AppShell } from "@/components/layout/AppShell";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "C Exam Prep Studio — CSE-1121 Personal Study Platform",
  description:
    "Personal C Programming Semester-End Exam Preparation Platform with syllabus lessons, progressive hints, Monaco C editor, visualizers, and mock exams.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} dark`}>
      <body>
        <StudyStoreProvider>
          <AppShell>{children}</AppShell>
        </StudyStoreProvider>
      </body>
    </html>
  );
}

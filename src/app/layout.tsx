import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "QuizSpark - Learn Something New Every Day",
  description:
    "A fun learning app to explore new topics through interactive quizzes",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

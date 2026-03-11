// src/app/layout.tsx
import type { Metadata } from "next";
import { DarkModeProvider } from "@/components/Header";
import Header from "@/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: "SMT Trust",
  description: "Dr. M. D. Sachidananda Murthy Memorial Educational Trust",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <DarkModeProvider>
          <Header />
          <main>{children}</main>
        </DarkModeProvider>
      </body>
    </html>
  );
}
import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "SMT Trust",
  description: "Dr. M. D. Sachidananda Murthy Memorial Educational Trust",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-black">
        <Header />
        <main className="flex w-full justify-center">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

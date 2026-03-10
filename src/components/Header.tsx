"use client";
import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full flex flex-col items-center">
      {/* Top decorative/header row you asked to insert */}
      <div className="self-stretch flex flex-col justify-start items-center bg-white/100 backdrop-blur-lg">
        <div className="w-full h-36 max-w-[1500px] pt-5 pb-20 inline-flex justify-between items-center">
          <img src="/header/logo.png" alt="Logo" className="w-12 h-14" />
          <div className="self-stretch flex justify-start items-center gap-8">
            <div className="w-6 h-6 relative overflow-hidden">
              <img src="/header/ig.png" alt="Instagram" className="w-6 h-6" />
            </div>
            <div className="w-6 h-6 relative overflow-hidden">
              <img src="/header/linkedin.png" alt="LinkedIn" className="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>

      {/* Floating nav chip (centered) */}
      <div className="fixed left-1/2 top-4 z-50 -translate-x-1/2">
        <nav className="px-6 py-5 bg-white/40 rounded-[100px] backdrop-blur-lg inline-flex items-center gap-7 overflow-hidden">
          <Link className="text-black text-sm font-bold font-['DM_Sans'] leading-5" href="/">Home</Link>
          <Link className="text-black text-sm font-bold font-['DM_Sans'] leading-5" href="/blood-bank">Blood Bank</Link>
          <Link className="text-black text-sm font-bold font-['DM_Sans'] leading-5" href="/sav">SAV</Link>
          <Link className="text-black text-sm font-bold font-['DM_Sans'] leading-5" href="/contact">Contact Us</Link>
          <Link className="text-black text-sm font-bold font-['DM_Sans'] leading-5" href="/donations">Donations</Link>
        </nav>
      </div>
    </header>
  );
}

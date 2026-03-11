'use client';

import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { useDarkMode } from '@/components/Header';

const mapsUrl = 'https://maps.app.goo.gl/TYASLtgbvsTEduedA';

const LINKS = [
  { label: 'Home',       href: '/'           },
  { label: 'SAV',        href: '/sav'        },
  { label: 'Blood Bank', href: '/blood-bank' },
  { label: 'Contact Us', href: '/contact'   },
  { label: 'Donations',  href: '/donations' },
];

const Footer: React.FC = () => {
  const { dark } = useDarkMode();

  const textMain  = dark ? 'rgba(240,232,223,0.88)' : '#000000';
  const textMuted = dark ? 'rgba(240,232,223,0.5)'  : 'rgba(0,0,0,0.6)';
  const textLink  = dark ? 'rgba(240,232,223,0.65)' : '#111111';
  const borderCol = dark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.08)';
  const bg        = dark ? '#0f0a07'                : '#fff7ed';
  const mapFilter = dark ? 'brightness(0.7) saturate(0.8) contrast(1.1)' : 'none';

  const hoverIn  = (e: React.MouseEvent<HTMLAnchorElement>) => {
    (e.currentTarget as HTMLAnchorElement).style.color = '#92400e';
  };
  const hoverOut = (color: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    (e.currentTarget as HTMLAnchorElement).style.color = color;
  };

  return (
    <footer
      className="w-full px-6 sm:px-10 md:px-20 lg:px-36 py-12 sm:py-16 lg:py-20 flex flex-col gap-12 sm:gap-16 overflow-hidden"
      style={{
        background: bg,
        borderTop: `1px solid ${borderCol}`,
        transition: 'background 0.4s ease, border-color 0.4s ease',
      }}
    >

      {/* ── MIDDLE: Contact + Address + Nav + Map ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

        {/* Contact */}
        <div className="flex flex-col gap-4">
          <h3
            className="text-xs font-bold font-['DM_Sans'] tracking-widest uppercase"
            style={{ color: '#92400e' }}
          >
            Contact
          </h3>
          <div className="flex flex-col gap-3">
            {/* Phone */}
            <a
              href="tel:+918214280152"
              className="flex items-start gap-2.5 group"
              style={{ color: textLink, transition: 'color 0.4s ease' }}
              onMouseEnter={hoverIn} onMouseLeave={hoverOut(textLink)}
            >
              <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.12 3.18 2 2 0 012.11 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.09a16 16 0 006 6l.46-.46a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
              </svg>
              <span className="text-sm font-inter leading-snug">+91 821 428 0152</span>
            </a>

            {/* Email */}
            <a
              href="mailto:info@sudhanandgroup.com"
              className="flex items-start gap-2.5"
              style={{ color: textLink, transition: 'color 0.4s ease' }}
              onMouseEnter={hoverIn} onMouseLeave={hoverOut(textLink)}
            >
              <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
              <span className="text-sm font-geist leading-tight break-all">info@sudhanandgroup.com</span>
            </a>

            {/* Email SMT */}
            <a
              href="mailto:info@tiameds.ai"
              className="flex items-start gap-2.5"
              style={{ color: textLink, transition: 'color 0.4s ease' }}
              onMouseEnter={hoverIn} onMouseLeave={hoverOut(textLink)}
            >
              <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
              <span className="text-sm font-geist leading-tight break-all">info@tiameds.ai</span>
            </a>
          </div>
        </div>

        {/* Address */}
        <div className="flex flex-col gap-4">
          <h3
            className="text-xs font-bold font-['DM_Sans'] tracking-widest uppercase"
            style={{ color: '#92400e' }}
          >
            Address
          </h3>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-2.5"
            style={{ color: textLink, transition: 'color 0.4s ease' }}
            onMouseEnter={hoverIn} onMouseLeave={hoverOut(textLink)}
          >
            <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            <span className="text-sm font-inter leading-relaxed">
              Sy. No. 59, 2nd Floor, Dakshina Murthy Towers, Devanooru,
              Rajeevnagara 2nd Stage, Udayagiri, Mysore 570019.
            </span>
          </a>
        </div>

        
      </div>

      {/* ── BOTTOM: SMT logo + copyright ── */}
      <div
        className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 pt-8"
        style={{ borderTop: `1px solid ${borderCol}`, transition: 'border-color 0.4s ease' }}
      >
        <div className="flex items-end gap-6 sm:gap-8">
          <img
            src="/header/logo.png"
            alt="SMT Trust"
            className="w-10 h-12 sm:w-12 sm:h-14"
            style={{
              filter: dark ? 'brightness(0.85) drop-shadow(0 0 6px rgba(255,180,60,0.1))' : 'none',
              transition: 'filter 0.4s ease',
            }}
          />
          <span
            className="text-xs font-normal font-['Roboto_Mono'] leading-4"
            style={{ color: dark ? 'rgba(146,100,60,0.8)' : '#3f6212', transition: 'color 0.4s ease' }}
          >
            All Rights Reserved
          </span>
        </div>

        <p className="text-xs font-['DM_Sans']" style={{ color: textMuted, transition: 'color 0.4s ease' }}>
          © {new Date().getFullYear()} Dr. M. D. Sachidananda Murthy Memorial Educational Trust
        </p>
      </div>

    </footer>
  );
};

export default Footer;
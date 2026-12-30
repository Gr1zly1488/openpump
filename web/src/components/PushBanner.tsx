import React from 'react'

export function PushBanner() {
  return (
    <div className="w-full bg-black border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-center">
        <svg viewBox="0 0 1200 300" className="w-full max-w-4xl h-auto" xmlns="http://www.w3.org/2000/svg">
          {/* фон */}
          <rect width="1200" height="300" fill="#000000" />

          {/* ліва стрілка (біла) */}
          <polygon points="120,90 260,90 320,150 260,210 120,210 180,150" fill="#FFFFFF" />

          {/* ліва стрілка (зелена) */}
          <polygon points="80,210 180,150 240,210 120,270" fill="#A3FF12" />

          {/* роздільник */}
          <line x1="340" y1="70" x2="340" y2="230" stroke="#FFFFFF" strokeWidth="4" />

          {/* PUSH */}
          <text x="380" y="180" fontFamily="Arial Black, Impact, sans-serif" fontSize="150" fontWeight="900" fontStyle="italic" fill="#FFFFFF" letterSpacing="4">PUSH</text>

          {/* ракета замість I */}
          <g transform="translate(960, 40) rotate(-10)">
            <path d="M40 0 C60 30 70 70 60 120 L40 140 L20 120 C10 70 20 30 40 0 Z" fill="#FFFFFF" />
            <circle cx="40" cy="55" r="12" fill="#A3FF12" />
            <path d="M22 120 L8 150 L28 140 Z" fill="#FFFFFF" />
            <path d="M58 120 L72 150 L52 140 Z" fill="#FFFFFF" />
            <path d="M32 145 Q40 190 48 145 Z" fill="#A3FF12" />
          </g>

          {/* T */}
          <text x="1050" y="180" fontFamily="Arial Black, Impact, sans-serif" fontSize="150" fontWeight="900" fontStyle="italic" fill="#FFFFFF">T</text>

          {/* підпис */}
          <text x="500" y="250" fontFamily="Arial, sans-serif" fontSize="38" fontWeight="700" fill="#FFFFFF" letterSpacing="8">LAUNCH. TRADE.</text>
          <text x="850" y="250" fontFamily="Arial, sans-serif" fontSize="38" fontWeight="900" fontStyle="italic" fill="#A3FF12" letterSpacing="8">PUSH.</text>
        </svg>
      </div>
    </div>
  )
}

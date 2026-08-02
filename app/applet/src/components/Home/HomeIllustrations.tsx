import React from 'react';

// Common Animation Keyframes
function HeroAnimationStyles() {
  return (
    <style>{`
      @keyframes floatLoop3D {
        0%, 100% { transform: translateY(0px) rotateX(15deg) rotateY(-10deg) rotateZ(0deg); }
        50% { transform: translateY(-16px) rotateX(25deg) rotateY(15deg) rotateZ(8deg); }
      }
      @keyframes spinLoopSlow {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
      @keyframes pulseGlowRing {
        0%, 100% { opacity: 0.4; transform: scale(0.95); }
        50% { opacity: 0.85; transform: scale(1.1); }
      }
      @keyframes isoDashFlow {
        0% { stroke-dashoffset: 40; }
        100% { stroke-dashoffset: 0; }
      }
      @keyframes floatBob {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-8px); }
      }
      @keyframes floatBobReverse {
        0%, 100% { transform: translateY(-6px); }
        50% { transform: translateY(6px); }
      }

      .anim-3d-loop { animation: floatLoop3D 8s ease-in-out infinite; transform-style: preserve-3d; }
      .anim-spin-bg { animation: spinLoopSlow 40s linear infinite; }
      .anim-pulse-ring { animation: pulseGlowRing 3.5s ease-in-out infinite; }
      .anim-dash-stream { stroke-dasharray: 8 6; animation: isoDashFlow 2s linear infinite; }
      .anim-bob { animation: floatBob 4s ease-in-out infinite; }
      .anim-bob-reverse { animation: floatBobReverse 5s ease-in-out infinite; }
    `}</style>
  );
}

// 1. HERO 3D GLOSSY IRIDESCENT LOOP
export function Hero3DLoop() {
  return (
    <div className="relative w-80 h-80 sm:w-[420px] sm:h-[420px] flex items-center justify-center">
      <HeroAnimationStyles />

      {/* Radial Background Ambient Neon Glows */}
      <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/35 via-blue-500/40 to-cyan-400/30 rounded-full blur-3xl anim-pulse-ring" />
      <div className="absolute w-72 h-72 rounded-full bg-blue-600/20 blur-2xl pointer-events-none" />

      {/* 3D Glassmobius / Twisted Loop Rendered with SVG & Gradients */}
      <div className="relative w-full h-full flex items-center justify-center anim-3d-loop">
        <svg
          viewBox="0 0 320 320"
          className="w-full h-full drop-shadow-[0_25px_60px_rgba(37,99,235,0.45)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Glossy Metallic Glass Gradients */}
            <linearGradient id="glassLoopGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#C084FC" stopOpacity="0.95" />
              <stop offset="35%" stopColor="#3B82F6" stopOpacity="0.9" />
              <stop offset="70%" stopColor="#06B6D4" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.95" />
            </linearGradient>

            <linearGradient id="glassHighlight" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
              <stop offset="50%" stopColor="#60A5FA" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.8" />
            </linearGradient>

            <filter id="glassRefraction" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Outer Ambient Orbital Ring */}
          <ellipse
            cx="160"
            cy="160"
            rx="140"
            ry="90"
            fill="none"
            stroke="#3B82F6"
            strokeWidth="1.5"
            strokeDasharray="6 6"
            strokeOpacity="0.4"
            className="anim-spin-bg"
          />

          {/* Main 3D Glossy Twisted Loop - Primary Layer */}
          <path
            d="M 160 50 C 240 50, 270 120, 240 180 C 210 240, 150 270, 90 230 C 40 190, 40 120, 80 80 C 120 40, 120 50, 160 50 Z"
            fill="none"
            stroke="url(#glassLoopGrad1)"
            strokeWidth="38"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#glassRefraction)"
          />

          {/* Inner Glossy Glass Specular Highlight Layer */}
          <path
            d="M 160 50 C 240 50, 270 120, 240 180 C 210 240, 150 270, 90 230 C 40 190, 40 120, 80 80 C 120 40, 120 50, 160 50 Z"
            fill="none"
            stroke="url(#glassHighlight)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.7"
          />

          {/* Inner Light Core Accent */}
          <path
            d="M 160 50 C 240 50, 270 120, 240 180 C 210 240, 150 270, 90 230"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.9"
          />

          {/* Floating Light Sparkles */}
          <circle cx="210" cy="80" r="5" fill="#38BDF8" className="anim-bob" />
          <circle cx="90" cy="220" r="4" fill="#C084FC" className="anim-bob-reverse" />
          <circle cx="250" cy="190" r="6" fill="#60A5FA" className="anim-bob" />
        </svg>
      </div>
    </div>
  );
}

// 2. OUR SERVICES - 3D ISOMETRIC IT SERVICES ILLUSTRATION
export function ITService3DIllustration() {
  return (
    <div className="relative w-full h-64 flex items-center justify-center overflow-hidden">
      <HeroAnimationStyles />
      <svg className="w-80 h-60" viewBox="0 0 320 240" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="laptopGrad" x1="0" y1="0" x2="200" y2="150" gradientUnits="userSpaceOnUse">
            <stop stopColor="#1E293B" />
            <stop offset="1" stopColor="#0F172A" />
          </linearGradient>
          <linearGradient id="screenGrad" x1="0" y1="0" x2="160" y2="100" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2563EB" />
            <stop offset="1" stopColor="#1D4ED8" />
          </linearGradient>
          <filter id="shadow3D" x="-10%" y="-10%" width="130%" height="130%">
            <feDropShadow dx="0" dy="12" stdDeviation="10" floodColor="#1E3A8A" floodOpacity="0.25" />
          </filter>
        </defs>

        {/* Isometric Circuit Base Platform */}
        <ellipse cx="160" cy="180" rx="110" ry="45" fill="#EEF2FF" stroke="#C7D2FE" strokeWidth="1.5" />
        <ellipse cx="160" cy="180" rx="85" ry="32" fill="none" stroke="#818CF8" strokeWidth="1" strokeDasharray="6 4" className="anim-spin-bg" />

        {/* Floating 3D Laptop */}
        <g filter="url(#shadow3D)" className="anim-bob">
          {/* Laptop Screen Frame */}
          <path d="M90 130 L180 85 L180 20 L90 65 Z" fill="url(#laptopGrad)" />
          {/* Screen Display */}
          <path d="M96 124 L174 85 L174 26 L96 65 Z" fill="url(#screenGrad)" />
          {/* Code Lines on Screen */}
          <path d="M106 72 L145 53" stroke="#60A5FA" strokeWidth="3" strokeLinecap="round" />
          <path d="M106 82 L155 58" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
          <path d="M106 92 L130 80" stroke="#A78BFA" strokeWidth="2" strokeLinecap="round" />

          {/* Laptop Keyboard Base */}
          <path d="M90 130 L180 85 L220 105 L130 150 Z" fill="#334155" />
          <path d="M90 130 L130 150 V156 L90 136 Z" fill="#1E293B" />
          <path d="M220 105 L130 150 V156 L220 111 Z" fill="#0F172A" />

          {/* Trackpad */}
          <path d="M140 135 L160 125 L170 130 L150 140 Z" fill="#475569" />
        </g>

        {/* Floating 3D Firmware Drive / Microchip Badge */}
        <g className="anim-bob-reverse" transform="translate(195, 80)">
          <path d="M0 20 L35 0 L55 12 L20 32 Z" fill="#2563EB" />
          <path d="M0 20 L20 32 V38 L0 26 Z" fill="#1D4ED8" />
          <path d="M55 12 L20 32 V38 L55 18 Z" fill="#1E40AF" />
          <text x="14" y="18" fill="white" fontSize="7" fontWeight="bold" transform="rotate(-25 14 18)">FIRMWARE</text>
        </g>

        {/* Floating 3D Microchip */}
        <g className="anim-bob" transform="translate(140, 140)">
          <path d="M0 15 L25 0 L45 10 L20 25 Z" fill="#1E293B" stroke="#38BDF8" strokeWidth="1" />
          <circle cx="22" cy="11" r="3" fill="#10B981" />
        </g>
      </svg>
    </div>
  );
}

// 3. OUR SERVICES - 3D ISOMETRIC DIGITAL MARKETING ILLUSTRATION
export function DigitalMarketing3DIllustration() {
  return (
    <div className="relative w-full h-64 flex items-center justify-center overflow-hidden">
      <HeroAnimationStyles />
      <svg className="w-80 h-60" viewBox="0 0 320 240" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="mktPhoneGrad" x1="0" y1="0" x2="150" y2="100" gradientUnits="userSpaceOnUse">
            <stop stopColor="#1E3A8A" />
            <stop offset="1" stopColor="#2563EB" />
          </linearGradient>
          <filter id="mktGlow" x="-10%" y="-10%" width="130%" height="130%">
            <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#2563EB" floodOpacity="0.25" />
          </filter>
        </defs>

        {/* 3D Smartphone Base Platform */}
        <g filter="url(#mktGlow)" className="anim-bob" transform="translate(30, 20)">
          <path d="M90 160 L190 105 L190 40 L90 95 Z" fill="url(#mktPhoneGrad)" />
          <path d="M90 160 L190 105 V112 L90 167 Z" fill="#1D4ED8" />

          {/* Screen Surface */}
          <path d="M96 153 L184 105 L184 48 L96 96 Z" fill="#FFFFFF" />

          {/* Envelope Item inside Phone */}
          <path d="M120 120 L160 98 L170 104 L130 126 Z" fill="#3B82F6" />
          <path d="M120 120 L145 106 L170 104" stroke="white" strokeWidth="1.5" />
        </g>

        {/* 3D Floating Megaphone */}
        <g className="anim-bob-reverse" transform="translate(60, 45)">
          <path d="M15 25 L45 10 L50 35 L20 40 Z" fill="#2563EB" />
          <path d="M45 10 C60 0, 75 15, 65 30 Z" fill="#38BDF8" />
          <path d="M10 23 L20 20 V38 L10 35 Z" fill="#1D4ED8" />
        </g>

        {/* Floating Social Media Icons & Badges */}
        {/* Twitter Icon */}
        <g className="anim-bob" transform="translate(180, 40)">
          <circle cx="12" cy="12" r="12" fill="#1D9BF0" />
          <path d="M8 15 L16 9 M8 9 L16 15" stroke="white" strokeWidth="2" />
        </g>

        {/* Thumbs Up Badge */}
        <g className="anim-bob-reverse" transform="translate(205, 65)">
          <circle cx="12" cy="12" r="12" fill="#2563EB" />
          <path d="M8 12 L11 15 L16 8" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
        </g>

        {/* Heart Badge */}
        <g className="anim-bob" transform="translate(225, 95)">
          <circle cx="12" cy="12" r="12" fill="#EF4444" />
          <circle cx="12" cy="12" r="5" fill="white" />
        </g>

        {/* Percentage Badge */}
        <g className="anim-bob-reverse" transform="translate(130, 120)">
          <rect x="0" y="0" width="38" height="22" rx="11" fill="#2563EB" />
          <text x="12" y="15" fill="white" fontSize="12" fontWeight="bold">%</text>
        </g>

        {/* Bullseye Target */}
        <g className="anim-bob" transform="translate(210, 130)">
          <circle cx="18" cy="18" r="18" fill="white" stroke="#2563EB" strokeWidth="2" />
          <circle cx="18" cy="18" r="12" fill="#EF4444" />
          <circle cx="18" cy="18" r="6" fill="white" />
          <circle cx="18" cy="18" r="2" fill="#2563EB" />
        </g>
      </svg>
    </div>
  );
}

// 4. WHY BUSINESSES CHOOSE SMANV - 3D QUESTION MARK TALL ILLUSTRATION
export function WhyChooseUs3DGraphic() {
  return (
    <div className="w-full h-full min-h-[320px] bg-slate-50 rounded-3xl p-6 border border-slate-200 flex flex-col items-center justify-center relative overflow-hidden">
      <HeroAnimationStyles />

      {/* Background Soft Glow */}
      <div className="absolute w-40 h-40 bg-blue-400/20 rounded-full blur-2xl pointer-events-none" />

      {/* 3D Question Mark Character Scene */}
      <div className="relative z-10 flex flex-col items-center anim-bob">
        <svg className="w-44 h-56" viewBox="0 0 180 220" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="qMarkGrad" x1="0" y1="0" x2="100" y2="150" gradientUnits="userSpaceOnUse">
              <stop stopColor="#3B82F6" />
              <stop offset="1" stopColor="#1D4ED8" />
            </linearGradient>
            <filter id="qShadow" x="-10%" y="-10%" width="130%" height="130%">
              <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#1E3A8A" floodOpacity="0.2" />
            </filter>
          </defs>

          {/* Giant 3D Question Mark */}
          <g filter="url(#qShadow)">
            <path
              d="M 60 70 C 60 40, 120 40, 120 75 C 120 100, 90 105, 90 135 H 80 C 80 95, 110 90, 110 75 C 110 50, 70 50, 70 70 Z"
              fill="url(#qMarkGrad)"
            />
            <circle cx="85" cy="155" r="7" fill="#2563EB" />
          </g>

          {/* 3D Person Silhouette */}
          <g transform="translate(100, 110)" className="anim-bob-reverse">
            <circle cx="20" cy="12" r="10" fill="#1E293B" />
            <path d="M5 45 C5 30, 35 30, 35 45 V65 H5 Z" fill="#2563EB" />
          </g>

          {/* Floating Lightbulb / Idea Spark */}
          <circle cx="40" cy="40" r="4" fill="#F59E0B" className="anim-bob" />
          <circle cx="140" cy="30" r="3" fill="#3B82F6" className="anim-bob-reverse" />
        </svg>
      </div>
    </div>
  );
}

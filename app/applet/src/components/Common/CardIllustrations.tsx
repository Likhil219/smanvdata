import React from 'react';

// Shared SVG animation keyframes inserted once in a style block or wrapper
function AnimationStyles() {
  return (
    <style>{`
      @keyframes isoFloat {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-8px); }
      }
      @keyframes isoFloatSlow {
        0%, 100% { transform: translateY(0px) rotate(0deg); }
        50% { transform: translateY(-12px) rotate(1deg); }
      }
      @keyframes isoFloatReverse {
        0%, 100% { transform: translateY(-6px); }
        50% { transform: translateY(4px); }
      }
      @keyframes isoSpinSlow {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
      @keyframes isoSpinReverse {
        from { transform: rotate(360deg); }
        to { transform: rotate(0deg); }
      }
      @keyframes isoPulseGlow {
        0%, 100% { opacity: 0.4; transform: scale(1); }
        50% { opacity: 0.9; transform: scale(1.12); }
      }
      @keyframes isoPulseLight {
        0%, 100% { opacity: 0.3; }
        50% { opacity: 0.85; }
      }
      @keyframes isoDashStream {
        0% { stroke-dashoffset: 40; }
        100% { stroke-dashoffset: 0; }
      }
      @keyframes isoScanLine {
        0% { transform: translateY(-15px); opacity: 0.2; }
        50% { opacity: 0.9; }
        100% { transform: translateY(25px); opacity: 0.2; }
      }
      @keyframes isoParticleFloat1 {
        0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.3; }
        50% { transform: translate(-5px, -10px) scale(1.3); opacity: 0.9; }
      }
      @keyframes isoParticleFloat2 {
        0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.4; }
        50% { transform: translate(7px, -8px) scale(1.2); opacity: 1; }
      }

      .anim-float { animation: isoFloat 4s ease-in-out infinite; }
      .anim-float-slow { animation: isoFloatSlow 6s ease-in-out infinite; }
      .anim-float-reverse { animation: isoFloatReverse 4.5s ease-in-out infinite; }
      .anim-spin { animation: isoSpinSlow 18s linear infinite; transform-origin: center; }
      .anim-spin-reverse { animation: isoSpinReverse 22s linear infinite; transform-origin: center; }
      .anim-pulse-glow { animation: isoPulseGlow 3s ease-in-out infinite; transform-origin: center; }
      .anim-pulse-light { animation: isoPulseLight 2.5s ease-in-out infinite; }
      .anim-dash { stroke-dasharray: 8 6; animation: isoDashStream 2s linear infinite; }
      .anim-scan { animation: isoScanLine 3s ease-in-out infinite; }
      .anim-particle-1 { animation: isoParticleFloat1 3.5s ease-in-out infinite; }
      .anim-particle-2 { animation: isoParticleFloat2 4s ease-in-out infinite; }
    `}</style>
  );
}

// Common Canvas Container
function CardCanvas({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full h-52 bg-gradient-to-b from-slate-50/90 via-blue-50/40 to-indigo-50/30 rounded-2xl flex items-center justify-center relative overflow-hidden border border-slate-100 shadow-sm hover:shadow-md group-hover:border-blue-300 transition-all duration-300">
      <AnimationStyles />
      {/* Background ambient radial blue & purple neon glows */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,235,0.12),transparent_70%)] pointer-events-none" />
      <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -top-10 -left-10 w-32 h-32 bg-cyan-400/10 rounded-full blur-2xl pointer-events-none" />
      
      {/* Isometric Content Container */}
      <div className="relative z-10 transform group-hover:scale-105 transition-transform duration-500 ease-out">
        {children}
      </div>
    </div>
  );
}

// 1. WEB DEVELOPMENT
export function WebDevIllustration() {
  return (
    <CardCanvas>
      <svg className="w-60 h-44" viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="webGrad1" x1="0" y1="0" x2="200" y2="150" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2563EB" />
            <stop offset="0.5" stopColor="#3B82F6" />
            <stop offset="1" stopColor="#8B5CF6" />
          </linearGradient>
          <linearGradient id="webGrad2" x1="0" y1="0" x2="150" y2="100" gradientUnits="userSpaceOnUse">
            <stop stopColor="#60A5FA" stopOpacity="0.95" />
            <stop offset="1" stopColor="#1D4ED8" stopOpacity="0.95" />
          </linearGradient>
          <filter id="webShadow" x="-10%" y="-10%" width="130%" height="130%">
            <feDropShadow dx="0" dy="12" stdDeviation="10" floodColor="#1E3A8A" floodOpacity="0.18" />
          </filter>
        </defs>

        {/* Isometric Grid Floor */}
        <path d="M140 175 L250 120 L140 65 L30 120 Z" fill="none" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="4 4" className="anim-pulse-light" />

        {/* Floating Code Streams background */}
        <path d="M50 70 L90 50" stroke="#06B6D4" strokeWidth="1.5" className="anim-dash" />
        <path d="M190 150 L230 130" stroke="#8B5CF6" strokeWidth="1.5" className="anim-dash" />

        {/* Main Isometric Web Browser Window */}
        <g filter="url(#webShadow)" className="anim-float">
          {/* Main Frame */}
          <path d="M50 105 L160 50 L230 85 L120 140 Z" fill="white" stroke="#93C5FD" strokeWidth="1.5" />
          <path d="M50 105 L120 140 L120 147 L50 112 Z" fill="#DBEAFE" />
          <path d="M230 85 L120 140 L120 147 L230 92 Z" fill="#BFDBFE" />

          {/* Browser Header Bar */}
          <path d="M50 105 L160 50 L180 60 L70 115 Z" fill="url(#webGrad2)" />
          <circle cx="65" cy="100" r="2.5" fill="#EF4444" />
          <circle cx="73" cy="96" r="2.5" fill="#F59E0B" />
          <circle cx="81" cy="92" r="2.5" fill="#10B981" />

          {/* Holographic Code Lines */}
          <path d="M75 115 L125 90" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" />
          <path d="M75 122 L145 87" stroke="#06B6D4" strokeWidth="2" strokeLinecap="round" />
          <path d="M75 128 L115 108" stroke="#8B5CF6" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* Floating Holographic UI Card 1 (Mobile Preview) */}
        <g className="anim-float-reverse">
          <path d="M160 85 L210 60 L235 72 L185 97 Z" fill="white" fillOpacity="0.9" stroke="#3B82F6" strokeWidth="1.5" />
          <rect x="175" y="72" width="22" height="12" rx="3" fill="#3B82F6" fillOpacity="0.2" transform="rotate(-25 175 72)" />
          <circle cx="180" cy="76" r="4" fill="#06B6D4" />
          <path d="M190 75 L215 62" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* Floating Particles */}
        <circle cx="90" cy="45" r="3" fill="#3B82F6" className="anim-particle-1" />
        <circle cx="210" cy="130" r="4" fill="#8B5CF6" className="anim-particle-2" />
        <circle cx="140" cy="30" r="2.5" fill="#06B6D4" className="anim-particle-1" />
      </svg>
    </CardCanvas>
  );
}

// 2. MOBILE DEVELOPMENT
export function MobileDevIllustration() {
  return (
    <CardCanvas>
      <svg className="w-60 h-44" viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="mobGrad1" x1="0" y1="0" x2="160" y2="160" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2563EB" />
            <stop offset="1" stopColor="#4F46E5" />
          </linearGradient>
          <filter id="mobGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#2563EB" floodOpacity="0.25" />
          </filter>
        </defs>

        {/* Background Rotating Dual OS Orbit Rings */}
        <ellipse cx="140" cy="100" rx="90" ry="35" fill="none" stroke="#60A5FA" strokeWidth="1.2" strokeDasharray="6 4" className="anim-spin" />
        <ellipse cx="140" cy="100" rx="65" ry="25" fill="none" stroke="#8B5CF6" strokeWidth="1" strokeDasharray="4 4" className="anim-spin-reverse" />

        {/* Floating Main Isometric Phone */}
        <g filter="url(#mobGlow)" className="anim-float">
          <path d="M100 160 L180 120 L180 40 L100 80 Z" fill="url(#mobGrad1)" />
          <path d="M100 160 L180 120 L180 126 L100 166 Z" fill="#1D4ED8" />
          <path d="M100 160 L100 166 L95 163 L95 157 Z" fill="#1E40AF" />

          {/* Glass Screen */}
          <path d="M106 153 L174 119 L174 48 L106 82 Z" fill="#FFFFFF" fillOpacity="0.95" />

          {/* Mobile UI Elements */}
          <path d="M115 90 L165 65" stroke="#3B82F6" strokeWidth="5" strokeLinecap="round" />
          <path d="M115 104 L145 89" stroke="#06B6D4" strokeWidth="3" strokeLinecap="round" />
          <path d="M115 114 L155 94" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />

          {/* Floating UI Widget - iOS Card */}
          <g className="anim-float-reverse">
            <path d="M55 115 L100 92 L120 102 L75 125 Z" fill="#FFFFFF" stroke="#60A5FA" strokeWidth="1.5" />
            <circle cx="75" cy="108" r="4" fill="#10B981" />
            <path d="M85 106 L108 95" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
          </g>

          {/* Floating UI Widget - Android Notification */}
          <g className="anim-float-slow">
            <path d="M165 75 L210 52 L230 62 L185 85 Z" fill="#8B5CF6" />
            <circle cx="185" cy="68" r="4" fill="#F59E0B" />
            <path d="M195 66 L218 55" stroke="#EDE9FE" strokeWidth="2" strokeLinecap="round" />
          </g>
        </g>

        {/* Ambient Floating Icons */}
        <circle cx="60" cy="50" r="3" fill="#3B82F6" className="anim-particle-1" />
        <circle cx="220" cy="140" r="4" fill="#06B6D4" className="anim-particle-2" />
      </svg>
    </CardCanvas>
  );
}

// 3. AI & MACHINE LEARNING
export function AIMLIllustration() {
  return (
    <CardCanvas>
      <svg className="w-60 h-44" viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="aiGrad1" x1="0" y1="0" x2="0" y2="100" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8B5CF6" />
            <stop offset="0.5" stopColor="#3B82F6" />
            <stop offset="1" stopColor="#06B6D4" />
          </linearGradient>
          <filter id="aiGlowFilter" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Isometric Circuit Base */}
        <path d="M140 170 L240 120 L140 70 L40 120 Z" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.5" />
        <path d="M40 120 L140 170 V178 L40 128 Z" fill="#BFDBFE" />
        <path d="M240 120 L140 170 V178 L240 128 Z" fill="#93C5FD" />

        {/* Circuit Lines on Platform */}
        <path d="M90 125 L140 150 L190 125" stroke="#60A5FA" strokeWidth="1.5" strokeDasharray="4 4" className="anim-dash" />
        <path d="M110 105 L140 120 L170 105" stroke="#8B5CF6" strokeWidth="1.5" />

        {/* Floating Holographic Orbit Rings */}
        <g className="anim-spin">
          <ellipse cx="140" cy="85" rx="50" ry="20" fill="none" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="8 6" />
        </g>
        <g className="anim-spin-reverse">
          <ellipse cx="140" cy="85" rx="60" ry="24" fill="none" stroke="#A78BFA" strokeWidth="1" strokeDasharray="4 4" />
        </g>

        {/* Glowing AI Brain Core */}
        <g className="anim-float">
          <circle cx="140" cy="85" r="32" fill="url(#aiGrad1)" filter="url(#aiGlowFilter)" opacity="0.95" />
          <circle cx="140" cy="85" r="24" fill="#0F172A" opacity="0.35" />

          {/* Neural Nodes & Synapses */}
          <circle cx="128" cy="74" r="4" fill="#38BDF8" className="anim-pulse-glow" />
          <circle cx="152" cy="78" r="4" fill="#A78BFA" className="anim-pulse-glow" />
          <circle cx="134" cy="96" r="4" fill="#60A5FA" className="anim-pulse-glow" />
          <circle cx="152" cy="92" r="3" fill="#F472B6" className="anim-pulse-glow" />

          <path d="M128 74 L152 78 L152 92 L134 96 Z" stroke="white" strokeWidth="1.5" strokeOpacity="0.8" fill="none" />
        </g>

        {/* Floating Analytics Hologram Card */}
        <g className="anim-float-reverse">
          <path d="M190 55 L235 32 L250 40 L205 63 Z" fill="white" fillOpacity="0.85" stroke="#8B5CF6" strokeWidth="1.2" />
          <path d="M200 48 L215 40 L225 45 L240 37" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* Upward Floating Light Particles */}
        <circle cx="110" cy="60" r="2.5" fill="#06B6D4" className="anim-particle-1" />
        <circle cx="170" cy="50" r="3" fill="#8B5CF6" className="anim-particle-2" />
      </svg>
    </CardCanvas>
  );
}

// 4. HOSTING & DOMAINS
export function HostingIllustration() {
  return (
    <CardCanvas>
      <svg className="w-60 h-44" viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="hostGrad1" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2563EB" />
            <stop offset="1" stopColor="#06B6D4" />
          </linearGradient>
        </defs>

        {/* Isometric Grid Floor */}
        <path d="M140 170 L240 120 L140 70 L40 120 Z" fill="none" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="3 3" />

        {/* Server Stack (Floating 3D Blades) */}
        <g className="anim-float">
          {/* Blade 1 - Bottom */}
          <path d="M80 145 L140 115 L200 145 L140 175 Z" fill="#1E293B" />
          <path d="M80 145 L140 175 V182 L80 152 Z" fill="#0F172A" />
          <path d="M200 145 L140 175 V182 L200 152 Z" fill="#334155" />
          <circle cx="120" cy="162" r="3" fill="#10B981" className="anim-pulse-glow" />
          <circle cx="130" cy="157" r="3" fill="#3B82F6" />

          {/* Blade 2 - Middle */}
          <path d="M80 120 L140 90 L200 120 L140 150 Z" fill="#1E293B" />
          <path d="M80 120 L140 150 V128 L80 128 Z" fill="#0F172A" />
          <path d="M200 120 L140 150 V128 L200 128 Z" fill="#334155" />
          <circle cx="120" cy="138" r="3" fill="#10B981" className="anim-pulse-glow" />
          <circle cx="130" cy="133" r="3" fill="#06B6D4" />

          {/* Blade 3 - Top (Active Blue) */}
          <path d="M80 95 L140 65 L200 95 L140 125 Z" fill="url(#hostGrad1)" />
          <path d="M80 95 L140 125 V132 L80 102 Z" fill="#1D4ED8" />
          <path d="M200 95 L140 125 V132 L200 102 Z" fill="#0284C7" />
          <circle cx="120" cy="113" r="3" fill="#34D399" className="anim-pulse-glow" />
          <circle cx="130" cy="108" r="3" fill="#60A5FA" />
        </g>

        {/* Floating Domain Badge (.COM / SSL) */}
        <g className="anim-float-reverse">
          <rect x="155" y="35" width="75" height="30" rx="15" fill="white" stroke="#3B82F6" strokeWidth="1.5" className="shadow-lg" />
          <text x="168" y="54" fill="#1E3A8A" fontSize="11" fontWeight="800" fontFamily="sans-serif">.COM</text>
          <circle cx="214" cy="50" r="4.5" fill="#10B981" className="anim-pulse-glow" />
        </g>

        {/* Floating DNS Sync Stream Lines */}
        <path d="M60 80 L80 95" stroke="#3B82F6" strokeWidth="2" strokeDasharray="4 4" className="anim-dash" />
        <path d="M200 95 L220 80" stroke="#06B6D4" strokeWidth="2" strokeDasharray="4 4" className="anim-dash" />
      </svg>
    </CardCanvas>
  );
}

// 5. CLOUD SOLUTIONS
export function CloudIllustration() {
  return (
    <CardCanvas>
      <svg className="w-60 h-44" viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="cloudGrad1" x1="0" y1="0" x2="200" y2="100" gradientUnits="userSpaceOnUse">
            <stop stopColor="#3B82F6" />
            <stop offset="0.5" stopColor="#06B6D4" />
            <stop offset="1" stopColor="#60A5FA" />
          </linearGradient>
        </defs>

        {/* Base Database Containers */}
        <g className="anim-float-reverse">
          {/* Cylinder Left */}
          <ellipse cx="90" cy="148" rx="28" ry="11" fill="#93C5FD" />
          <path d="M62 132 C62 143, 118 143, 118 132 V148 C118 159, 62 159, 62 148 Z" fill="#2563EB" />
          <ellipse cx="90" cy="132" rx="28" ry="11" fill="#60A5FA" />

          {/* Cylinder Right */}
          <ellipse cx="180" cy="148" rx="28" ry="11" fill="#93C5FD" />
          <path d="M152 132 C152 143, 208 143, 208 132 V148 C208 159, 152 159, 152 148 Z" fill="#0284C7" />
          <ellipse cx="180" cy="132" rx="28" ry="11" fill="#38BDF8" />
        </g>

        {/* Rotating Container Cube (Kubernetes) */}
        <g className="anim-spin" transform="translate(210, 60)">
          <path d="M0 -12 L12 -5 L0 2 L-12 -5 Z" fill="#A78BFA" />
          <path d="M-12 -5 L0 2 V14 L-12 7 Z" fill="#7C3AED" />
          <path d="M12 -5 L0 2 V14 L12 7 Z" fill="#8B5CF6" />
        </g>

        {/* Main 3D Cloud Architecture Graphic */}
        <g className="anim-float">
          <path d="M95 90 C78 90, 68 73, 76 56 C85 39, 112 37, 123 48 C134 30, 172 30, 183 48 C196 37, 220 42, 226 60 C234 76, 222 94, 203 94 Z" fill="url(#cloudGrad1)" />
          <path d="M95 90 H203 C222 94, 234 76, 226 60 C220 42, 196 37, 183 48 C172 30, 134 30, 123 48 C112 37, 85 39, 76 56 C68 73, 78 90, 95 90 Z" fill="#1D4ED8" opacity="0.2" />

          {/* Sync Streams */}
          <path d="M138 95 V122 M130 114 L138 122 L146 114" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="anim-dash" />
        </g>

        {/* Floating Cloud Particles */}
        <circle cx="70" cy="40" r="3" fill="#38BDF8" className="anim-particle-1" />
        <circle cx="230" cy="120" r="4" fill="#8B5CF6" className="anim-particle-2" />
      </svg>
    </CardCanvas>
  );
}

// 6. CYBERSECURITY
export function SecurityIllustration() {
  return (
    <CardCanvas>
      <svg className="w-60 h-44" viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="shieldGrad1" x1="0" y1="0" x2="120" y2="160" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2563EB" />
            <stop offset="0.6" stopColor="#1E1B4B" />
            <stop offset="1" stopColor="#0F172A" />
          </linearGradient>
        </defs>

        {/* Isometric Grid Floor */}
        <path d="M140 175 L240 125 L140 75 L40 125 Z" fill="none" stroke="#93C5FD" strokeWidth="1" strokeDasharray="4 4" className="anim-pulse-light" />

        {/* Rotating Radar Scanner Ring */}
        <g className="anim-spin">
          <ellipse cx="140" cy="125" rx="80" ry="32" fill="none" stroke="#06B6D4" strokeWidth="1.5" strokeDasharray="12 8" />
        </g>

        {/* 3D Holographic Cyber Shield */}
        <g className="anim-float">
          <path d="M140 25 C140 25, 180 20, 202 32 V90 C202 125, 140 155, 140 155 C140 155, 78 125, 78 90 V32 C100 20, 140 25, 140 25 Z" fill="url(#shieldGrad1)" stroke="#60A5FA" strokeWidth="2" />

          {/* Glass Reflection Highlight */}
          <path d="M140 30 C140 30, 175 26, 194 36 V85 C194 108, 158 132, 140 142 Z" fill="white" fillOpacity="0.18" />

          {/* Digital Security Lock Core */}
          <rect x="124" y="78" width="32" height="26" rx="5" fill="white" />
          <path d="M131 78 V67 C131 61, 149 61, 149 67 V78" stroke="white" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <circle cx="140" cy="91" r="4" fill="#2563EB" className="anim-pulse-glow" />
        </g>

        {/* Floating Encrypted Data Streams */}
        <path d="M50 70 L75 85" stroke="#06B6D4" strokeWidth="2" strokeDasharray="4 4" className="anim-dash" />
        <path d="M205 85 L230 70" stroke="#8B5CF6" strokeWidth="2" strokeDasharray="4 4" className="anim-dash" />
      </svg>
    </CardCanvas>
  );
}

// 7. SOFTWARE QA
export function QAIllustration() {
  return (
    <CardCanvas>
      <svg className="w-60 h-44" viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Isometric Testing Dashboard Panel */}
        <g className="anim-float">
          <path d="M60 125 L160 75 L230 110 L130 160 Z" fill="white" stroke="#3B82F6" strokeWidth="1.5" />
          <path d="M60 125 L130 160 V167 L60 132 Z" fill="#DBEAFE" />
          <path d="M230 110 L130 160 V167 L230 117 Z" fill="#BFDBFE" />

          {/* Verification Checkmarks */}
          <g className="anim-pulse-glow">
            <circle cx="100" cy="120" r="7" fill="#10B981" />
            <path d="M96 120 L99 123 L104 118" stroke="white" strokeWidth="2" strokeLinecap="round" />
            <path d="M115 117 L170 92" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" />
          </g>

          <g className="anim-pulse-glow">
            <circle cx="115" cy="135" r="7" fill="#10B981" />
            <path d="M111 135 L114 138 L119 133" stroke="white" strokeWidth="2" strokeLinecap="round" />
            <path d="M130 132 L185 107" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" />
          </g>

          {/* Floating Robot Inspector Arm Lens */}
          <g className="anim-float-reverse" transform="translate(115, -15)">
            <circle cx="65" cy="55" r="20" fill="#2563EB" />
            <circle cx="65" cy="55" r="12" fill="#60A5FA" />
            <circle cx="65" cy="55" r="5" fill="white" />
            <path d="M65 75 L65 110" stroke="#06B6D4" strokeWidth="2" strokeDasharray="4 4" className="anim-dash" />
          </g>
        </g>

        {/* Floating Bug Report Glass Card */}
        <g className="anim-float-slow">
          <path d="M185 55 L230 32 L245 40 L200 63 Z" fill="white" fillOpacity="0.85" stroke="#F59E0B" strokeWidth="1.2" />
          <circle cx="202" cy="48" r="4" fill="#EF4444" />
          <path d="M210 46 L230 36" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
        </g>
      </svg>
    </CardCanvas>
  );
}

// 8. BPO / KPO
export function BPOIllustration() {
  return (
    <CardCanvas>
      <svg className="w-60 h-44" viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Global Network Base */}
        <ellipse cx="140" cy="135" rx="85" ry="38" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.5" className="anim-pulse-light" />

        {/* Rotating Satellite Orbit Rings */}
        <g className="anim-spin">
          <ellipse cx="140" cy="135" rx="95" ry="42" fill="none" stroke="#60A5FA" strokeWidth="1" strokeDasharray="6 6" />
        </g>

        {/* Central Operator AI Hub */}
        <g className="anim-float">
          <circle cx="140" cy="95" r="24" fill="#2563EB" />
          <path d="M120 95 C120 75, 160 75, 160 95" stroke="#93C5FD" strokeWidth="3.5" fill="none" />
          <rect x="116" y="90" width="8" height="14" rx="2" fill="#93C5FD" />
          <rect x="156" y="90" width="8" height="14" rx="2" fill="#93C5FD" />

          {/* Connected Global Nodes */}
          <g className="anim-float-reverse">
            <circle cx="75" cy="115" r="9" fill="#3B82F6" />
            <path d="M75 115 L118 102" stroke="#60A5FA" strokeWidth="1.5" strokeDasharray="4 4" className="anim-dash" />
          </g>

          <g className="anim-float-slow">
            <circle cx="205" cy="115" r="9" fill="#8B5CF6" />
            <path d="M205 115 L162 102" stroke="#A78BFA" strokeWidth="1.5" strokeDasharray="4 4" className="anim-dash" />
          </g>
        </g>

        {/* Ambient Floating Chat Hologram */}
        <g className="anim-float-slow">
          <rect x="160" y="35" width="60" height="24" rx="12" fill="white" stroke="#3B82F6" strokeWidth="1.2" />
          <circle cx="175" cy="47" r="3" fill="#10B981" />
          <path d="M183 47 L208 47" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
        </g>
      </svg>
    </CardCanvas>
  );
}

// 9. GCC SETUP
export function GCCIllustration() {
  return (
    <CardCanvas>
      <svg className="w-60 h-44" viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Rotating Holographic Blueprint Ring */}
        <g className="anim-spin" transform="translate(140, 135)">
          <ellipse cx="0" cy="0" rx="80" ry="32" fill="none" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="8 6" />
        </g>

        {/* Smart Corporate Building Isometric */}
        <g className="anim-float">
          {/* Tower Left Wall */}
          <path d="M100 150 L140 130 V45 L100 65 Z" fill="#1D4ED8" />
          {/* Tower Right Wall */}
          <path d="M140 130 L180 150 V65 L140 45 Z" fill="#3B82F6" />
          {/* Tower Roof */}
          <path d="M100 65 L140 45 L180 65 L140 85 Z" fill="#93C5FD" />

          {/* Windows Matrix */}
          <path d="M110 78 L130 68" stroke="#60A5FA" strokeWidth="3" />
          <path d="M110 94 L130 84" stroke="#60A5FA" strokeWidth="3" />
          <path d="M110 110 L130 100" stroke="#60A5FA" strokeWidth="3" />

          <path d="M150 68 L170 78" stroke="#DBEAFE" strokeWidth="3" />
          <path d="M150 84 L170 94" stroke="#DBEAFE" strokeWidth="3" />
          <path d="M150 100 L170 110" stroke="#DBEAFE" strokeWidth="3" />
        </g>

        {/* Floating Office Infrastructure Orbiting Nodes */}
        <g className="anim-float-reverse">
          <circle cx="65" cy="90" r="10" fill="#3B82F6" />
          <path d="M65 90 L100 80" stroke="#60A5FA" strokeWidth="1.5" strokeDasharray="3 3" />
        </g>
        <g className="anim-float-slow">
          <circle cx="215" cy="90" r="10" fill="#8B5CF6" />
          <path d="M215 90 L180 80" stroke="#A78BFA" strokeWidth="1.5" strokeDasharray="3 3" />
        </g>
      </svg>
    </CardCanvas>
  );
}

// 10. VIRTUAL IT STAFFING
export function StaffingIllustration() {
  return (
    <CardCanvas>
      <svg className="w-60 h-44" viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Isometric Network Floor */}
        <path d="M140 170 L240 120 L140 70 L40 120 Z" fill="none" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="3 3" />

        {/* Developer Matrix Nodes */}
        <g className="anim-float">
          {/* Lead Dev Node (Center) */}
          <circle cx="140" cy="80" r="20" fill="#2563EB" />
          <path d="M123 112 C123 96, 157 96, 157 112 V120 H123 Z" fill="#1D4ED8" />

          {/* Dev Node Left */}
          <g className="anim-float-reverse">
            <circle cx="75" cy="102" r="15" fill="#3B82F6" />
            <path d="M62 128 C62 115, 88 115, 88 128 V134 H62 Z" fill="#2563EB" />
            <path d="M90 102 L120 86" stroke="#60A5FA" strokeWidth="2" strokeDasharray="4 4" className="anim-dash" />
          </g>

          {/* Dev Node Right */}
          <g className="anim-float-slow">
            <circle cx="205" cy="102" r="15" fill="#8B5CF6" />
            <path d="M192 128 C192 115, 218 115, 218 128 V134 H192 Z" fill="#7C3AED" />
            <path d="M190 102 L160 86" stroke="#A78BFA" strokeWidth="2" strokeDasharray="4 4" className="anim-dash" />
          </g>
        </g>

        {/* Floating Candidate Match Badge */}
        <g className="anim-float-slow">
          <rect x="155" y="32" width="70" height="26" rx="13" fill="white" stroke="#10B981" strokeWidth="1.2" />
          <text x="168" y="49" fill="#047857" fontSize="10" fontWeight="800" fontFamily="sans-serif">99% MATCH</text>
        </g>
      </svg>
    </CardCanvas>
  );
}

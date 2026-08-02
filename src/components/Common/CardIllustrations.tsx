import React from 'react';

// Common wrapper with soft background, 3D perspective styling and subtle ambient glow
function CardCanvas({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full h-48 bg-gradient-to-b from-slate-50/80 via-blue-50/30 to-indigo-50/20 rounded-2xl flex items-center justify-center relative overflow-hidden border border-slate-100 shadow-inner group-hover:border-blue-200 transition-colors">
      {/* Background radial soft light */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_70%)] pointer-events-none" />
      {/* Floating 3D SVGs */}
      <div className="relative z-10 transform group-hover:scale-105 group-hover:-translate-y-1 transition-all duration-500 ease-out">
        {children}
      </div>
    </div>
  );
}

// 1. WEB DEVELOPMENT
export function WebDevIllustration() {
  return (
    <CardCanvas>
      <svg className="w-56 h-40" viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="webGrad1" x1="0" y1="0" x2="200" y2="150" gradientUnits="userSpaceOnUse">
            <stop stopColor="#3B82F6" />
            <stop offset="1" stopColor="#8B5CF6" />
          </linearGradient>
          <linearGradient id="webGrad2" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
            <stop stopColor="#60A5FA" stopOpacity="0.9" />
            <stop offset="1" stopColor="#2563EB" stopOpacity="0.95" />
          </linearGradient>
          <filter id="shadow3D" x="-10%" y="-10%" width="130%" height="130%">
            <feDropShadow dx="0" dy="12" stdDeviation="10" floodColor="#1E3A8A" floodOpacity="0.15" />
          </filter>
        </defs>

        {/* Isometric Grid Floor */}
        <path d="M140 170 L250 115 L140 60 L30 115 Z" fill="none" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="4 4" />

        {/* Main Isometric Web Window */}
        <g filter="url(#shadow3D)">
          {/* Top/Front Window Frame */}
          <path d="M50 100 L160 45 L230 80 L120 135 Z" fill="white" stroke="#93C5FD" strokeWidth="1.5" />
          <path d="M50 100 L120 135 L120 142 L50 107 Z" fill="#DBEAFE" />
          <path d="M230 80 L120 135 L120 142 L230 87 Z" fill="#BFDBFE" />

          {/* Browser Bar */}
          <path d="M50 100 L160 45 L180 55 L70 110 Z" fill="url(#webGrad2)" />
          <circle cx="65" cy="95" r="2.5" fill="#EF4444" />
          <circle cx="73" cy="91" r="2.5" fill="#F59E0B" />
          <circle cx="81" cy="87" r="2.5" fill="#10B981" />

          {/* Code lines & Content blocks on Isometric Plane */}
          <path d="M75 110 L115 90" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" />
          <path d="M75 118 L135 88" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
          <path d="M75 124 L120 101" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />

          {/* Floating Glassmorphic UI Card */}
          <g transform="translate(20, -18)">
            <path d="M130 90 L190 60 L220 75 L160 105 Z" fill="white" fillOpacity="0.85" stroke="#3B82F6" strokeWidth="1.5" />
            <circle cx="160" cy="80" r="8" fill="#8B5CF6" />
            <path d="M175 78 L205 63" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" />
            <path d="M175 84 L198 72" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
          </g>
        </g>
      </svg>
    </CardCanvas>
  );
}

// 2. MOBILE DEVELOPMENT
export function MobileDevIllustration() {
  return (
    <CardCanvas>
      <svg className="w-56 h-40" viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="mobGrad" x1="0" y1="0" x2="150" y2="150" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2563EB" />
            <stop offset="1" stopColor="#4F46E5" />
          </linearGradient>
          <filter id="mobGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#2563EB" floodOpacity="0.2" />
          </filter>
        </defs>

        {/* Isometric Phone Base */}
        <g filter="url(#mobGlow)">
          <path d="M100 160 L180 120 L180 40 L100 80 Z" fill="url(#mobGrad)" />
          <path d="M100 160 L180 120 L180 126 L100 166 Z" fill="#1D4ED8" />
          <path d="M100 160 L100 166 L95 163 L95 157 Z" fill="#1E40AF" />

          {/* Screen Glass */}
          <path d="M106 153 L174 119 L174 48 L106 82 Z" fill="#FFFFFF" fillOpacity="0.95" />

          {/* Mobile UI Elements */}
          <path d="M115 90 L165 65" stroke="#3B82F6" strokeWidth="6" strokeLinecap="round" />
          <path d="M115 104 L145 89" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
          <path d="M115 114 L155 94" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />

          {/* Floating App Card 1 (iOS Style) */}
          <g transform="translate(-25, -15)">
            <path d="M80 110 L125 87 L145 97 L100 120 Z" fill="#FFFFFF" stroke="#60A5FA" strokeWidth="1.5" />
            <circle cx="100" cy="103" r="5" fill="#10B981" />
            <path d="M110 101 L132 90" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
          </g>

          {/* Floating App Card 2 (Android Style) */}
          <g transform="translate(30, -30)">
            <path d="M140 80 L185 57 L205 67 L160 90 Z" fill="#8B5CF6" />
            <circle cx="160" cy="73" r="5" fill="#F59E0B" />
            <path d="M170 71 L192 60" stroke="#EDE9FE" strokeWidth="2" strokeLinecap="round" />
          </g>
        </g>
      </svg>
    </CardCanvas>
  );
}

// 3. AI & MACHINE LEARNING
export function AIMLIllustration() {
  return (
    <CardCanvas>
      <svg className="w-56 h-40" viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="aiGrad" x1="0" y1="0" x2="0" y2="100" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8B5CF6" />
            <stop offset="1" stopColor="#3B82F6" />
          </linearGradient>
          <filter id="aiGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Isometric Circuit Platform */}
        <path d="M140 165 L240 115 L140 65 L40 115 Z" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.5" />
        <path d="M40 115 L140 165 V173 L40 123 Z" fill="#BFDBFE" />
        <path d="M240 115 L140 165 V173 L240 123 Z" fill="#93C5FD" />

        {/* Circuit Traces */}
        <path d="M90 120 L140 145 L190 120" stroke="#60A5FA" strokeWidth="1.5" strokeDasharray="3 3" />
        <path d="M110 100 L140 115 L170 100" stroke="#8B5CF6" strokeWidth="1.5" />

        {/* Glowing AI Brain Core */}
        <g transform="translate(0, -10)">
          <circle cx="140" cy="85" r="30" fill="url(#aiGrad)" filter="url(#aiGlow)" opacity="0.95" />
          <circle cx="140" cy="85" r="22" fill="#1E1B4B" opacity="0.4" />

          {/* Neural Synapse Nodes */}
          <circle cx="130" cy="75" r="4" fill="#60A5FA" />
          <circle cx="152" cy="78" r="4" fill="#A78BFA" />
          <circle cx="135" cy="95" r="4" fill="#38BDF8" />
          <circle cx="150" cy="92" r="3" fill="#F472B6" />

          {/* Synapse Connecting Lines */}
          <path d="M130 75 L152 78 L150 92 L135 95 Z" stroke="white" strokeWidth="1.5" strokeOpacity="0.8" fill="none" />

          {/* Floating Holographic Ring */}
          <ellipse cx="140" cy="85" rx="42" ry="16" fill="none" stroke="#60A5FA" strokeWidth="1.5" strokeDasharray="6 4" />
        </g>
      </svg>
    </CardCanvas>
  );
}

// 4. HOSTING & DOMAINS
export function HostingIllustration() {
  return (
    <CardCanvas>
      <svg className="w-56 h-40" viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Isometric Server Tower Stack */}
        <g transform="translate(20, -5)">
          {/* Server Blade 1 (Bottom) */}
          <path d="M60 140 L140 100 L200 130 L120 170 Z" fill="#1E293B" />
          <path d="M60 140 L120 170 V178 L60 148 Z" fill="#0F172A" />
          <path d="M200 130 L120 170 V178 L200 138 Z" fill="#334155" />
          <circle cx="110" cy="158" r="3" fill="#10B981" />
          <circle cx="120" cy="153" r="3" fill="#3B82F6" />

          {/* Server Blade 2 (Middle) */}
          <path d="M60 115 L140 75 L200 105 L120 145 Z" fill="#1E293B" />
          <path d="M60 115 L120 145 V123 L60 123 Z" fill="#0F172A" />
          <path d="M200 105 L120 145 V123 L200 113 Z" fill="#334155" />
          <circle cx="110" cy="133" r="3" fill="#10B981" />
          <circle cx="120" cy="128" r="3" fill="#3B82F6" />

          {/* Server Blade 3 (Top - Active Blue) */}
          <path d="M60 90 L140 50 L200 80 L120 120 Z" fill="#2563EB" />
          <path d="M60 90 L120 120 V127 L60 97 Z" fill="#1D4ED8" />
          <path d="M200 80 L120 120 V127 L200 87 Z" fill="#3B82F6" />
          <circle cx="110" cy="108" r="3" fill="#34D399" />
          <circle cx="120" cy="103" r="3" fill="#60A5FA" />

          {/* Floating Domain Badge (.COM / SSL) */}
          <g transform="translate(-15, -25)">
            <rect x="130" y="45" width="65" height="26" rx="13" fill="white" stroke="#3B82F6" strokeWidth="1.5" className="shadow-md" />
            <text x="142" y="62" fill="#1E3A8A" fontSize="11" fontWeight="800" fontFamily="sans-serif">.COM</text>
            <circle cx="182" cy="58" r="4" fill="#10B981" />
          </g>
        </g>
      </svg>
    </CardCanvas>
  );
}

// 5. CLOUD SOLUTIONS
export function CloudIllustration() {
  return (
    <CardCanvas>
      <svg className="w-56 h-40" viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="cloudGrad" x1="0" y1="0" x2="200" y2="100" gradientUnits="userSpaceOnUse">
            <stop stopColor="#3B82F6" />
            <stop offset="1" stopColor="#60A5FA" />
          </linearGradient>
        </defs>

        {/* 3D Isometric Cloud Platform */}
        <g transform="translate(10, 5)">
          {/* Bottom Database Cylinders */}
          <ellipse cx="90" cy="145" rx="25" ry="10" fill="#93C5FD" />
          <path d="M65 130 C65 140, 115 140, 115 130 V145 C115 155, 65 155, 65 145 Z" fill="#2563EB" />
          <ellipse cx="90" cy="130" rx="25" ry="10" fill="#60A5FA" />

          <ellipse cx="170" cy="145" rx="25" ry="10" fill="#93C5FD" />
          <path d="M145 130 C145 140, 195 140, 195 130 V145 C195 155, 145 155, 145 145 Z" fill="#2563EB" />
          <ellipse cx="170" cy="130" rx="25" ry="10" fill="#60A5FA" />

          {/* Main 3D Cloud Graphic */}
          <path d="M100 85 C85 85, 75 70, 82 55 C90 40, 115 38, 125 48 C135 32, 168 32, 178 48 C190 38, 212 42, 218 58 C225 72, 215 88, 198 88 Z" fill="url(#cloudGrad)" />
          <path d="M100 85 H198 C215 88, 225 72, 218 58 C212 42, 190 38, 178 48 C168 32, 135 32, 125 48 C115 38, 90 40, 82 55 C75 70, 85 85, 100 85 Z" fill="#1D4ED8" opacity="0.2" />

          {/* Sync Arrows */}
          <path d="M130 90 V115 M122 107 L130 115 L138 107" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </CardCanvas>
  );
}

// 6. CYBERSECURITY
export function SecurityIllustration() {
  return (
    <CardCanvas>
      <svg className="w-56 h-40" viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="shieldGrad" x1="0" y1="0" x2="100" y2="150" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2563EB" />
            <stop offset="1" stopColor="#1E1B4B" />
          </linearGradient>
        </defs>

        {/* Isometric Grid Floor */}
        <path d="M140 165 L230 120 L140 75 L50 120 Z" fill="none" stroke="#93C5FD" strokeWidth="1" strokeDasharray="3 3" />

        {/* 3D Holographic Shield */}
        <g transform="translate(20, -10)">
          <path d="M120 30 C120 30, 155 25, 175 35 V85 C175 115, 120 140, 120 140 C120 140, 65 115, 65 85 V35 C85 25, 120 30, 120 30 Z" fill="url(#shieldGrad)" stroke="#60A5FA" strokeWidth="2" />

          {/* Glass Reflection Highlight */}
          <path d="M120 34 C120 34, 150 30, 168 38 V80 C168 100, 135 120, 120 128 Z" fill="white" fillOpacity="0.15" />

          {/* Lock Icon Core */}
          <rect x="106" y="75" width="28" height="22" rx="4" fill="white" />
          <path d="M112 75 V66 C112 61, 128 61, 128 66 V75" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx="120" cy="85" r="3" fill="#2563EB" />
        </g>
      </svg>
    </CardCanvas>
  );
}

// 7. SOFTWARE QA
export function QAIllustration() {
  return (
    <CardCanvas>
      <svg className="w-56 h-40" viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Testing Dashboard Panel */}
        <g transform="translate(10, 0)">
          <path d="M60 120 L160 70 L220 100 L120 150 Z" fill="white" stroke="#3B82F6" strokeWidth="1.5" />
          <path d="M60 120 L120 150 V156 L60 126 Z" fill="#DBEAFE" />
          <path d="M220 100 L120 150 V156 L220 106 Z" fill="#BFDBFE" />

          {/* Passed Checklist Nodes */}
          <circle cx="100" cy="115" r="6" fill="#10B981" />
          <path d="M97 115 L99 117 L103 113" stroke="white" strokeWidth="2" strokeLinecap="round" />
          <path d="M115 112 L160 90" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" />

          <circle cx="115" cy="128" r="6" fill="#10B981" />
          <path d="M112 128 L114 130 L118 126" stroke="white" strokeWidth="2" strokeLinecap="round" />
          <path d="M130 125 L175 103" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" />

          {/* Floating Robot Inspector Arm / Lens */}
          <g transform="translate(110, -20)">
            <circle cx="60" cy="60" r="18" fill="#2563EB" />
            <circle cx="60" cy="60" r="10" fill="#60A5FA" />
            <circle cx="60" cy="60" r="4" fill="white" />
            <path d="M60 78 L60 105" stroke="#3B82F6" strokeWidth="2" strokeDasharray="3 3" />
          </g>
        </g>
      </svg>
    </CardCanvas>
  );
}

// 8. BPO / KPO
export function BPOIllustration() {
  return (
    <CardCanvas>
      <svg className="w-56 h-40" viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Global Network Base */}
        <ellipse cx="140" cy="130" rx="80" ry="35" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.5" />

        {/* Central Operator Hub Headset Node */}
        <g transform="translate(0, -10)">
          <circle cx="140" cy="90" r="22" fill="#2563EB" />
          <path d="M122 90 C122 72, 158 72, 158 90" stroke="#93C5FD" strokeWidth="3" fill="none" />
          <rect x="118" y="85" width="8" height="12" rx="2" fill="#93C5FD" />
          <rect x="154" y="85" width="8" height="12" rx="2" fill="#93C5FD" />

          {/* Connected Satellite Orbit Nodes */}
          <circle cx="80" cy="110" r="8" fill="#3B82F6" />
          <path d="M80 110 L120 98" stroke="#60A5FA" strokeWidth="1.5" strokeDasharray="3 3" />

          <circle cx="200" cy="110" r="8" fill="#8B5CF6" />
          <path d="M200 110 L160 98" stroke="#A78BFA" strokeWidth="1.5" strokeDasharray="3 3" />
        </g>
      </svg>
    </CardCanvas>
  );
}

// 9. GCC SETUP
export function GCCIllustration() {
  return (
    <CardCanvas>
      <svg className="w-56 h-40" viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Smart Corporate Building Isometric */}
        <g transform="translate(30, -5)">
          {/* Main Tower Left Wall */}
          <path d="M80 150 L130 125 V45 L80 70 Z" fill="#1D4ED8" />
          {/* Main Tower Right Wall */}
          <path d="M130 125 L180 150 V70 L130 45 Z" fill="#3B82F6" />
          {/* Main Tower Roof */}
          <path d="M80 70 L130 45 L180 70 L130 95 Z" fill="#93C5FD" />

          {/* Windows Matrix */}
          <path d="M92 82 L118 69" stroke="#60A5FA" strokeWidth="3" />
          <path d="M92 98 L118 85" stroke="#60A5FA" strokeWidth="3" />
          <path d="M92 114 L118 101" stroke="#60A5FA" strokeWidth="3" />

          <path d="M142 69 L168 82" stroke="#DBEAFE" strokeWidth="3" />
          <path d="M142 85 L168 98" stroke="#DBEAFE" strokeWidth="3" />
          <path d="M142 101 L168 114" stroke="#DBEAFE" strokeWidth="3" />
        </g>
      </svg>
    </CardCanvas>
  );
}

// 10. VIRTUAL IT STAFFING
export function StaffingIllustration() {
  return (
    <CardCanvas>
      <svg className="w-56 h-40" viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Isometric Developer Matrix */}
        <g transform="translate(10, 0)">
          {/* Lead Dev Node (Center) */}
          <circle cx="140" cy="80" r="18" fill="#2563EB" />
          <path d="M125 110 C125 95, 155 95, 155 110 V118 H125 Z" fill="#1D4ED8" />

          {/* Dev Node Left */}
          <circle cx="80" cy="100" r="14" fill="#3B82F6" />
          <path d="M68 124 C68 112, 92 112, 92 124 V130 H68 Z" fill="#2563EB" />

          {/* Dev Node Right */}
          <circle cx="200" cy="100" r="14" fill="#8B5CF6" />
          <path d="M188 124 C188 112, 212 112, 212 124 V130 H188 Z" fill="#7C3AED" />

          {/* Connecting Lines */}
          <path d="M94 100 L122 85" stroke="#60A5FA" strokeWidth="2" strokeDasharray="3 3" />
          <path d="M186 100 L158 85" stroke="#A78BFA" strokeWidth="2" strokeDasharray="3 3" />
        </g>
      </svg>
    </CardCanvas>
  );
}

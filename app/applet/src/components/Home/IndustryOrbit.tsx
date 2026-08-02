import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LucideLandmark,
  LucideFactory,
  LucideBuilding,
  LucideHeartPulse,
  LucideGraduationCap,
  LucideCpu,
  LucideHome,
  LucideShoppingCart,
  LucideScale,
  LucideHotel
} from 'lucide-react';

interface IndustryNode {
  id: string;
  name: string;
  icon: React.ElementType;
  xPercent: number; // 0 to 100
  yPercent: number; // 0 to 100
  orbColor: string;
  glowColor: string;
  delay: string;
  description: string;
}

const INDUSTRIES: IndustryNode[] = [
  {
    id: 'retail',
    name: 'Retail & E-Commerce',
    icon: LucideShoppingCart,
    xPercent: 35,
    yPercent: 18,
    orbColor: 'from-indigo-500 to-blue-600',
    glowColor: 'rgba(99, 102, 241, 0.4)',
    delay: '0s',
    description: 'Omnichannel platforms, headless commerce, inventory AI, and seamless payment gateways.'
  },
  {
    id: 'legal',
    name: 'Legal & Consulting',
    icon: LucideScale,
    xPercent: 56,
    yPercent: 12,
    orbColor: 'from-amber-400 to-amber-600',
    glowColor: 'rgba(245, 158, 11, 0.4)',
    delay: '0.6s',
    description: 'Document automation, secure client portals, AI contract analysis, and compliance engines.'
  },
  {
    id: 'fintech',
    name: 'FinTech',
    icon: LucideLandmark,
    xPercent: 78,
    yPercent: 22,
    orbColor: 'from-emerald-400 to-teal-600',
    glowColor: 'rgba(16, 185, 129, 0.4)',
    delay: '1.2s',
    description: 'Neobanking infrastructure, fraud prevention ML, automated trading, and PCI-DSS compliance.'
  },
  {
    id: 'realestate',
    name: 'Real Estate',
    icon: LucideHome,
    xPercent: 22,
    yPercent: 32,
    orbColor: 'from-red-500 to-rose-600',
    glowColor: 'rgba(239, 68, 68, 0.4)',
    delay: '0.4s',
    description: 'PropTech platforms, 3D virtual tours, tenant management portals, and MLS integrations.'
  },
  {
    id: 'saas',
    name: 'SaaS & Tech',
    icon: LucideCpu,
    xPercent: 31,
    yPercent: 52,
    orbColor: 'from-cyan-400 to-blue-600',
    glowColor: 'rgba(6, 182, 212, 0.4)',
    delay: '0.8s',
    description: 'Multi-tenant cloud architecture, subscription engines, API integrations, and developer SDKs.'
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    icon: LucideFactory,
    xPercent: 68,
    yPercent: 44,
    orbColor: 'from-orange-400 to-amber-600',
    glowColor: 'rgba(249, 115, 22, 0.4)',
    delay: '1.4s',
    description: 'IoT telemetry dashboards, predictive maintenance, ERP integrations, and supply chain tracking.'
  },
  {
    id: 'edtech',
    name: 'EdTech',
    icon: LucideGraduationCap,
    xPercent: 22,
    yPercent: 76,
    orbColor: 'from-purple-500 to-indigo-600',
    glowColor: 'rgba(168, 85, 247, 0.4)',
    delay: '1.0s',
    description: 'LMS platforms, virtual classrooms, gamified learning modules, and AI grading assistants.'
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    icon: LucideHeartPulse,
    xPercent: 40,
    yPercent: 72,
    orbColor: 'from-rose-500 to-red-600',
    glowColor: 'rgba(244, 63, 94, 0.4)',
    delay: '0.2s',
    description: 'HIPAA-compliant EHR systems, telemedicine portals, AI diagnostics, and patient monitoring.'
  },
  {
    id: 'government',
    name: 'Government',
    icon: LucideBuilding,
    xPercent: 58,
    yPercent: 72,
    orbColor: 'from-blue-500 to-indigo-700',
    glowColor: 'rgba(59, 130, 246, 0.4)',
    delay: '1.6s',
    description: 'E-governance portals, citizen service apps, high-security data vaults, and accessibility compliance.'
  },
  {
    id: 'travel',
    name: 'Travel & Hospitality',
    icon: LucideHotel,
    xPercent: 77,
    yPercent: 70,
    orbColor: 'from-sky-400 to-blue-600',
    glowColor: 'rgba(56, 189, 248, 0.4)',
    delay: '0.5s',
    description: 'Booking engines, GDS integrations, loyalty reward systems, and personalized itinerary tools.'
  }
];

export default function IndustryOrbit() {
  const [activeIndustry, setActiveIndustry] = useState<IndustryNode | null>(INDUSTRIES[0]);

  return (
    <div className="w-full relative bg-[#F8FAFC] rounded-3xl p-6 sm:p-10 border border-slate-200 overflow-hidden shadow-sm">
      {/* Title Header */}
      <div className="text-center max-w-2xl mx-auto relative z-20 mb-8 sm:mb-12">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          We Know Your Industry
        </h2>
        <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
          We've built products, run campaigns, and delivered technology across 10+ sectors. Click your industry to see exactly what SMANV can do for your business.
        </p>
      </div>

      {/* Main Interactive Orbit Stage */}
      <div className="relative w-full h-[480px] sm:h-[540px] max-w-4xl mx-auto flex items-center justify-center">
        
        {/* CSS KEYFRAMES FOR MOVING LINES & FLOATING ICONS */}
        <style>{`
          @keyframes dashFlowForward {
            from { stroke-dashoffset: 100; }
            to { stroke-dashoffset: 0; }
          }
          @keyframes dashFlowReverse {
            from { stroke-dashoffset: 0; }
            to { stroke-dashoffset: 100; }
          }
          @keyframes floatGentle {
            0%, 100% { transform: translateY(0px) scale(1); }
            50% { transform: translateY(-7px) scale(1.03); }
          }
          @keyframes pulseCoreGlow {
            0%, 100% { transform: scale(1); opacity: 0.8; }
            50% { transform: scale(1.15); opacity: 1; }
          }

          .moving-line-1 {
            stroke-dasharray: 8, 8;
            animation: dashFlowForward 3s linear infinite;
          }
          .moving-line-2 {
            stroke-dasharray: 12, 10;
            animation: dashFlowReverse 4.5s linear infinite;
          }
          .moving-line-3 {
            stroke-dasharray: 6, 6;
            animation: dashFlowForward 2.5s linear infinite;
          }
          .floating-node {
            animation: floatGentle 4.5s ease-in-out infinite;
          }
        `}</style>

        {/* BACKGROUND ANIMATED SVG ARCS AND DATA STREAMS */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none z-0"
          viewBox="0 0 800 500"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="arcGrad1" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.15" />
              <stop offset="50%" stopColor="#60A5FA" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.15" />
            </linearGradient>
            <linearGradient id="arcGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.6" />
              <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.6" />
            </linearGradient>
          </defs>

          {/* Outer Parabolic Arcs radiating from bottom center (400, 450) */}
          <path
            d="M 100,450 C 100,100 700,100 700,450"
            stroke="url(#arcGrad1)"
            strokeWidth="1.5"
            fill="none"
          />
          <path
            d="M 100,450 C 100,100 700,100 700,450"
            stroke="#3B82F6"
            strokeWidth="2.5"
            strokeOpacity="0.7"
            fill="none"
            className="moving-line-1"
          />

          {/* Mid Orbital Arc */}
          <path
            d="M 170,450 C 170,160 630,160 630,450"
            stroke="url(#arcGrad1)"
            strokeWidth="1.5"
            fill="none"
          />
          <path
            d="M 170,450 C 170,160 630,160 630,450"
            stroke="#06B6D4"
            strokeWidth="2"
            strokeOpacity="0.8"
            fill="none"
            className="moving-line-2"
          />

          {/* Inner Orbital Arc */}
          <path
            d="M 250,450 C 250,230 550,230 550,450"
            stroke="url(#arcGrad1)"
            strokeWidth="1.5"
            fill="none"
          />
          <path
            d="M 250,450 C 250,230 550,230 550,450"
            stroke="#8B5CF6"
            strokeWidth="2"
            strokeOpacity="0.75"
            fill="none"
            className="moving-line-3"
          />

          {/* Rays connecting SMANV central core to various nodes */}
          <line x1="400" y1="440" x2="280" y2="90" stroke="#3B82F6" strokeOpacity="0.25" strokeWidth="1" />
          <line x1="400" y1="440" x2="448" y2="60" stroke="#3B82F6" strokeOpacity="0.25" strokeWidth="1" />
          <line x1="400" y1="440" x2="624" y2="110" stroke="#3B82F6" strokeOpacity="0.25" strokeWidth="1" />
          <line x1="400" y1="440" x2="176" y2="160" stroke="#3B82F6" strokeOpacity="0.25" strokeWidth="1" />
          <line x1="400" y1="440" x2="544" y2="220" stroke="#3B82F6" strokeOpacity="0.25" strokeWidth="1" />
        </svg>

        {/* CENTRAL SMANV 3D CORE SPHERE (Bottom Center) */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center">
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-tr from-blue-700 via-blue-600 to-sky-400 p-1 shadow-[0_10px_30px_rgba(37,99,235,0.45)] cursor-pointer group flex items-center justify-center">
            {/* Glowing Ring */}
            <div
              className="absolute -inset-2 rounded-full bg-blue-500/30 blur-md pointer-events-none"
              style={{ animation: 'pulseCoreGlow 3s ease-in-out infinite' }}
            />
            {/* Inner White Logo Orb */}
            <div className="w-full h-full rounded-full bg-white flex flex-col items-center justify-center shadow-inner relative z-10 transition-transform group-hover:scale-105">
              <span className="text-xl sm:text-2xl font-black tracking-tighter text-blue-700 leading-none">
                S
              </span>
              <span className="text-[9px] font-bold tracking-widest text-slate-500 uppercase">
                SMANV
              </span>
            </div>
          </div>
        </div>

        {/* FLOATING INDUSTRY NODES */}
        {INDUSTRIES.map((ind) => {
          const IconComp = ind.icon;
          const isActive = activeIndustry?.id === ind.id;

          return (
            <div
              key={ind.id}
              className="absolute z-20 cursor-pointer transition-all duration-300 floating-node"
              style={{
                left: `${ind.xPercent}%`,
                top: `${ind.yPercent}%`,
                animationDelay: ind.delay,
                transform: 'translate(-50%, -50%)'
              }}
              onClick={() => setActiveIndustry(ind)}
            >
              <div className="flex flex-col items-center group">
                {/* Pill Name Tag (Dark Gray / Charcoal) */}
                <div
                  className={`px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold whitespace-nowrap mb-2 shadow-md border transition-all duration-300 ${
                    isActive
                      ? 'bg-blue-600 text-white border-blue-400 scale-110 shadow-blue-500/30'
                      : 'bg-[#1E293B] text-slate-100 border-slate-700/80 group-hover:bg-slate-800 group-hover:scale-105'
                  }`}
                >
                  {ind.name}
                </div>

                {/* 3D Glass Sphere Icon */}
                <div className="relative">
                  {/* Ambient Glow */}
                  <div
                    className="absolute -inset-1.5 rounded-full blur-md opacity-70 group-hover:opacity-100 transition-opacity pointer-events-none"
                    style={{ backgroundColor: ind.glowColor }}
                  />
                  {/* 3D Orb */}
                  <div
                    className={`w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-gradient-to-tr ${ind.orbColor} p-0.5 shadow-lg flex items-center justify-center transition-transform duration-300 group-hover:scale-115 ${
                      isActive ? 'ring-4 ring-blue-400/50 scale-110' : ''
                    }`}
                  >
                    <div className="w-full h-full rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/40">
                      <IconComp className="w-5 h-5 sm:w-6 sm:h-6 text-white drop-shadow-md" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Active Industry Drawer / Preview Footer */}
      {activeIndustry && (
        <div className="mt-4 p-4 sm:p-5 rounded-2xl bg-white border border-blue-100 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4 relative z-20 animate-fade-in">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${activeIndustry.orbColor} flex items-center justify-center text-white shrink-0 shadow-md`}>
              <activeIndustry.icon className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">{activeIndustry.name} Solutions</h4>
              <p className="text-xs text-slate-600">{activeIndustry.description}</p>
            </div>
          </div>
          <Link
            to="/industries"
            className="px-5 py-2 rounded-full bg-blue-600 text-white font-semibold text-xs hover:bg-blue-700 transition-all shrink-0"
          >
            Explore {activeIndustry.name} →
          </Link>
        </div>
      )}
    </div>
  );
}

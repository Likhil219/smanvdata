import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import CompanyNavbar from '../../components/Navbar/CompanyNavbar';
import SocialSidebar from '../../components/Common/SocialSidebar';
import Logo from '../../components/Common/Logo';
import { FaFacebookF, FaInstagram, FaWhatsapp, FaLinkedinIn } from 'react-icons/fa6';

function MissionIllustration() {
  return (
    <div className="relative w-full max-w-[320px] h-[220px] flex items-center justify-center overflow-hidden">
      <svg className="w-full h-full" viewBox="0 0 320 220" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Background glow circle */}
        <motion.circle
          cx="160" cy="110" r="90"
          fill="#eff6ff"
          animate={{ scale: [0.95, 1.05, 0.95], opacity: [0.6, 0.9, 0.6] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Rotating Gears */}
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "65px 120px" }}
        >
          <circle cx="65" cy="120" r="18" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="3" strokeDasharray="6 4" />
          <circle cx="65" cy="120" r="8" fill="#ffffff" />
        </motion.g>

        <motion.g
          animate={{ rotate: -360 }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "90px 95px" }}
        >
          <circle cx="90" cy="95" r="13" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="2.5" strokeDasharray="5 3" />
          <circle cx="90" cy="95" r="5" fill="#ffffff" />
        </motion.g>

        {/* Growth Bar Chart (Ascending) */}
        <motion.rect
          x="105" y="140" width="22" height="45" rx="4" fill="#3b82f6"
          initial={{ height: 0, y: 185 }}
          animate={{ height: 45, y: 140 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        />
        <motion.rect
          x="133" y="115" width="22" height="70" rx="4" fill="#2563eb"
          initial={{ height: 0, y: 185 }}
          animate={{ height: 70, y: 115 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        />
        <motion.rect
          x="161" y="85" width="22" height="100" rx="4" fill="#1d4ed8"
          initial={{ height: 0, y: 185 }}
          animate={{ height: 100, y: 85 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        />

        {/* Animated Target Bullseye */}
        <motion.g
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "215px 55px" }}
        >
          <circle cx="215" cy="55" r="22" fill="#dbeafe" stroke="#2563eb" strokeWidth="3" />
          <circle cx="215" cy="55" r="14" fill="#2563eb" />
          <circle cx="215" cy="55" r="7" fill="#ffffff" />
          <circle cx="215" cy="55" r="3" fill="#ef4444" />
        </motion.g>

        {/* Rocket Launching */}
        <motion.g
          animate={{ y: [-4, 4, -4], x: [0, 2, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Rocket Body */}
          <path d="M255 105 C255 80 268 65 272 58 C276 65 289 80 289 105 L272 115 Z" fill="#2563eb" />
          <circle cx="272" cy="85" r="5" fill="#ffffff" />
          {/* Wings */}
          <path d="M255 100 L246 112 L255 110 Z" fill="#1d4ed8" />
          <path d="M289 100 L298 112 L289 110 Z" fill="#1d4ed8" />
          {/* Flame */}
          <motion.path
            d="M266 115 Q272 135 272 132 Q272 135 278 115 Z" fill="#f97316"
            animate={{ scaleY: [0.8, 1.3, 0.8], opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 0.4, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "272px 115px" }}
          />
          <motion.path
            d="M269 115 Q272 128 272 126 Q272 128 275 115 Z" fill="#facc15"
            animate={{ scaleY: [0.9, 1.4, 0.9] }}
            transition={{ duration: 0.3, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "272px 115px" }}
          />
        </motion.g>

        {/* Floating Person stepping onto chart / pointing to target */}
        <motion.g
          animate={{ y: [-2, 2, -2] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Person Head & Face */}
          <circle cx="58" cy="98" r="9" fill="#334155" />
          {/* Torso Suit */}
          <path d="M48 112 C48 107 68 107 68 112 L68 152 L48 152 Z" fill="#1e293b" />
          {/* Shirt / Tie */}
          <path d="M55 112 L58 122 L61 112 Z" fill="#ffffff" />
          <path d="M57.5 116 L58.5 116 L59 128 L57 128 Z" fill="#2563eb" />
          {/* Leg 1 stepping forward */}
          <path d="M50 152 L54 185 L60 185 L56 152 Z" fill="#0f172a" />
          {/* Leg 2 on block */}
          <path d="M60 152 L78 170 L85 170 L66 152 Z" fill="#1e293b" />
          {/* Arm pointing forward towards chart & target */}
          <motion.path
            d="M65 118 L92 108 L95 113 L68 124 Z" fill="#1e293b"
            animate={{ rotate: [-3, 3, -3] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "65px 120px" }}
          />
        </motion.g>

        {/* Trophy icon near target */}
        <motion.g
          animate={{ y: [-3, 3, -3] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        >
          <path d="M148 48 H164 V56 C164 61 160 65 156 65 C152 65 148 61 148 56 V48 Z" fill="#eab308" />
          <path d="M156 65 V72 M150 72 H162" stroke="#ca8a04" strokeWidth="2" strokeLinecap="round" />
        </motion.g>
      </svg>
    </div>
  );
}

function VisionIllustration() {
  return (
    <div className="relative w-full max-w-[320px] h-[220px] flex items-center justify-center overflow-hidden">
      <svg className="w-full h-full" viewBox="0 0 320 220" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Soft Sky Background / Sun Glow */}
        <motion.circle
          cx="220" cy="70" r="75"
          fill="#eff6ff"
          animate={{ scale: [0.95, 1.05, 0.95], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Drifting Clouds */}
        <motion.g
          animate={{ x: [-15, 15, -15] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        >
          <path d="M30 45 C30 38 38 32 45 35 C50 28 62 28 68 35 C75 33 82 40 80 47 C85 52 80 60 72 60 H35 C28 60 25 52 30 45 Z" fill="#ffffff" opacity="0.8" />
        </motion.g>

        <motion.g
          animate={{ x: [10, -10, 10] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        >
          <path d="M180 32 C180 26 186 21 192 23 C196 17 206 17 211 23 C217 21 223 27 221 33 C226 37 221 44 214 44 H184 C178 44 175 37 180 32 Z" fill="#ffffff" opacity="0.85" />
        </motion.g>

        {/* Distant Mountains */}
        <polygon points="120,185 175,85 230,185" fill="#94a3b8" />
        <polygon points="170,185 220,95 270,185" fill="#cbd5e1" />

        {/* Snow Peak */}
        <polygon points="175,85 192,116 158,116" fill="#f8fafc" />

        {/* Peak Flag waving */}
        <line x1="175" y1="85" x2="175" y2="52" stroke="#1e293b" strokeWidth="2.5" />
        <motion.path
          d="M175 52 Q190 57 202 52 Q190 68 175 64 Z" fill="#2563eb"
          animate={{ d: [
            "M175 52 Q190 57 202 52 Q190 68 175 64 Z",
            "M175 52 Q188 48 202 55 Q188 62 175 64 Z",
            "M175 52 Q190 57 202 52 Q190 68 175 64 Z"
          ] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Sparkles / Glint around summit */}
        <motion.g
          animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.2, 0.8] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "210px 65px" }}
        >
          <path d="M210 60 L212 63 L215 65 L212 67 L210 70 L208 67 L205 65 L208 63 Z" fill="#3b82f6" />
        </motion.g>

        {/* Rocky Cliff Lookout Platform */}
        <path d="M10 185 L105 185 L92 145 L10 145 Z" fill="#475569" />
        <path d="M10 145 L92 145 L85 132 L10 132 Z" fill="#64748b" />

        {/* Telescope Sight Light Beam connecting Person to Mountain Peak */}
        <motion.line
          x1="88" y1="98" x2="175" y2="60"
          stroke="#60a5fa" strokeWidth="2" strokeDasharray="4 4"
          animate={{ strokeDashoffset: [0, -16], opacity: [0.4, 0.9, 0.4] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        />

        {/* Person (Leader/Visionary with Telescope) */}
        <motion.g
          animate={{ y: [-1.5, 1.5, -1.5] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Head */}
          <circle cx="68" cy="92" r="9" fill="#1e293b" />
          {/* Body / Suit */}
          <path d="M58 105 C58 100 78 100 78 105 L78 145 L58 145 Z" fill="#1d4ed8" />
          {/* Shirt / Tie */}
          <path d="M65 105 L68 115 L71 105 Z" fill="#ffffff" />
          <path d="M67.5 108 L68.5 108 L69 120 L67 120 Z" fill="#ef4444" />
          {/* Legs */}
          <path d="M60 145 L62 185 L69 185 L68 145 Z" fill="#0f172a" />
          <path d="M70 145 L74 185 L81 185 L76 145 Z" fill="#1e293b" />
          {/* Arms holding Telescope raised up */}
          <path d="M72 108 L88 98 L92 103 L75 115 Z" fill="#1d4ed8" />
          {/* Telescope */}
          <polygon points="84,102 104,93 106,98 86,107" fill="#0f172a" />
          <rect x="103" y="91" width="4" height="9" rx="1" fill="#3b82f6" />
        </motion.g>
      </svg>
    </div>
  );
}

function DeliveryIllustration() {
  return (
    <div className="relative w-full max-w-[320px] h-[220px] flex items-center justify-center overflow-hidden">
      <svg className="w-full h-full" viewBox="0 0 320 220" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Soft Background Ambient Glow */}
        <motion.circle
          cx="160" cy="110" r="95"
          fill="#e0f2fe"
          animate={{ scale: [0.95, 1.05, 0.95], opacity: [0.5, 0.85, 0.5] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Central Workspace / Collaborative Dashboard Board */}
        <rect x="80" y="30" width="160" height="95" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
        {/* Header bar */}
        <rect x="80" y="30" width="160" height="20" rx="8" fill="#0f172a" />
        <circle cx="92" cy="40" r="3" fill="#ef4444" />
        <circle cx="102" cy="40" r="3" fill="#f59e0b" />
        <circle cx="112" cy="40" r="3" fill="#10b981" />
        <text x="125" y="44" fill="#94a3b8" fontSize="8" fontWeight="bold">SMANV Delivery Engine</text>

        {/* IT Services Stream (Left Box) */}
        <rect x="90" y="58" width="62" height="58" rx="5" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1.5" />
        <text x="96" y="69" fill="#1e40af" fontSize="7" fontWeight="bold">IT & Systems</text>
        {/* Code line animation */}
        <motion.line x1="96" y1="77" x2="140" y2="77" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2, repeat: Infinity }} />
        <motion.line x1="96" y1="84" x2="128" y2="84" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2, repeat: Infinity, delay: 0.3 }} />
        <motion.line x1="96" y1="91" x2="145" y2="91" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2, repeat: Infinity, delay: 0.6 }} />
        <motion.line x1="96" y1="98" x2="118" y2="98" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2, repeat: Infinity, delay: 0.9 }} />

        {/* Digital Marketing Stream (Right Box with Chart) */}
        <rect x="168" y="58" width="62" height="58" rx="5" fill="#f0fdf4" stroke="#bbf7d0" strokeWidth="1.5" />
        <text x="174" y="69" fill="#166534" fontSize="7" fontWeight="bold">Growth & Marketing</text>
        {/* Animated Line Chart */}
        <path d="M174 105 L186 96 L198 100 L210 82 L222 75" fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <motion.circle cx="222" cy="75" r="3" fill="#15803d" animate={{ scale: [1, 1.5, 1] }} transition={{ duration: 1.5, repeat: Infinity }} />

        {/* Connecting Synapse Line between IT & Growth */}
        <motion.path
          d="M152 87 Q160 80 168 87"
          stroke="#2563eb" strokeWidth="2" strokeDasharray="3 3"
          animate={{ strokeDashoffset: [0, -12] }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />

        {/* Conference / Strategy Table */}
        <ellipse cx="160" cy="160" rx="100" ry="28" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="2" />
        <ellipse cx="160" cy="160" rx="88" ry="20" fill="#f1f5f9" />

        {/* Floating "Unified Team" Badge */}
        <motion.g
          animate={{ y: [-3, 3, -3] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <rect x="125" y="10" width="70" height="18" rx="9" fill="#2563eb" />
          <text x="160" y="22" fill="#ffffff" fontSize="8" fontWeight="bold" textAnchor="middle">✓ Unified Team</text>
        </motion.g>

        {/* PERSON 1 (Engineer / Tech Lead on left) */}
        <motion.g
          animate={{ y: [-2, 2, -2] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Head */}
          <circle cx="50" cy="122" r="9" fill="#1e293b" />
          {/* Body */}
          <path d="M40 135 C40 130 60 130 60 135 L60 175 L40 175 Z" fill="#2563eb" />
          {/* Shirt details */}
          <path d="M47 135 L50 145 L53 135 Z" fill="#ffffff" />
          {/* Arm holding tablet pointing to board */}
          <motion.path
            d="M52 140 L76 128 L80 133 L56 146 Z" fill="#1d4ed8"
            animate={{ rotate: [-2, 2, -2] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "52px 140px" }}
          />
          {/* Laptop/Tablet in hand */}
          <rect x="72" y="118" width="16" height="12" rx="2" fill="#0f172a" stroke="#60a5fa" strokeWidth="1" />
        </motion.g>

        {/* PERSON 2 (Project Director / Presenter in center) */}
        <motion.g
          animate={{ y: [-1.5, 1.5, -1.5] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
        >
          {/* Head */}
          <circle cx="160" cy="115" r="9.5" fill="#334155" />
          {/* Glasses */}
          <rect x="154" y="113" width="5" height="3" rx="1" stroke="#ffffff" strokeWidth="0.8" fill="none" />
          <rect x="161" y="113" width="5" height="3" rx="1" stroke="#ffffff" strokeWidth="0.8" fill="none" />
          {/* Body */}
          <path d="M149 128 C149 123 171 123 171 128 L171 168 L149 168 Z" fill="#0f172a" />
          <path d="M157 128 L160 140 L163 128 Z" fill="#ffffff" />
          <path d="M159.5 132 L160.5 132 L161 145 L159 145 Z" fill="#ef4444" />
          {/* Arm presenting upwards to board */}
          <motion.path
            d="M165 132 L182 110 L187 114 L168 138 Z" fill="#1e293b"
            animate={{ rotate: [-3, 3, -3] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "165px 132px" }}
          />
        </motion.g>

        {/* PERSON 3 (Marketing Strategist on right) */}
        <motion.g
          animate={{ y: [-2, 2, -2] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        >
          {/* Head */}
          <circle cx="270" cy="122" r="9" fill="#1e293b" />
          {/* Hair */}
          <path d="M261 120 C261 112 279 112 279 120 C279 124 261 124 261 120 Z" fill="#0284c7" />
          {/* Body */}
          <path d="M260 135 C260 130 280 130 280 135 L280 175 L260 175 Z" fill="#0284c7" />
          {/* Shirt */}
          <path d="M267 135 L270 143 L273 135 Z" fill="#ffffff" />
          {/* Arm gestures towards chart */}
          <motion.path
            d="M265 140 L240 128 L236 133 L260 146 Z" fill="#0369a1"
            animate={{ rotate: [2, -2, 2] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "265px 140px" }}
          />
        </motion.g>
      </svg>
    </div>
  );
}

function CtaIllustration() {
  return (
    <div className="relative w-full max-w-[340px] h-[230px] flex items-center justify-center overflow-hidden">
      <svg className="w-full h-full" viewBox="0 0 340 230" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Soft Background Ambient Glow */}
        <motion.circle
          cx="170" cy="115" r="95"
          fill="#eff6ff"
          animate={{ scale: [0.95, 1.05, 0.95], opacity: [0.6, 0.95, 0.6] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Floating Communication Waves/Rings */}
        <motion.circle
          cx="170" cy="75" r="45"
          stroke="#bfdbfe" strokeWidth="1.5" fill="none"
          animate={{ scale: [0.8, 1.25, 0.8], opacity: [0.8, 0, 0.8] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeOut" }}
        />

        {/* Central Desk / Consultation Counter */}
        <path d="M70 170 L270 170 L255 180 L85 180 Z" fill="#cbd5e1" />
        <rect x="85" y="180" width="170" height="8" rx="2" fill="#94a3b8" />

        {/* Laptop on desk */}
        <polygon points="145,170 195,170 200,165 140,165" fill="#64748b" />
        <rect x="150" y="142" width="40" height="23" rx="2" fill="#0f172a" stroke="#3b82f6" strokeWidth="1.5" />
        {/* Screen Content - Glowing Chart & Code */}
        <line x1="155" y1="148" x2="175" y2="148" stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="155" y1="153" x2="185" y2="153" stroke="#818cf8" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="155" y1="158" x2="170" y2="158" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round" />

        {/* Coffee Mug on desk */}
        <rect x="215" y="160" width="8" height="10" rx="1" fill="#ef4444" />
        <path d="M223 162 C225 162 225 168 223 168" stroke="#ef4444" strokeWidth="1.5" fill="none" />
        {/* Steam */}
        <motion.path
          d="M217 158 Q219 153 217 148" stroke="#cbd5e1" strokeWidth="1" strokeLinecap="round" fill="none"
          animate={{ y: [-2, -6], opacity: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        />

        {/* LEFT SPEECH BUBBLE (Client Sharing an Idea) */}
        <motion.g
          animate={{ y: [-4, 4, -4] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Bubble Background */}
          <rect x="30" y="35" width="100" height="42" rx="12" fill="#ffffff" stroke="#bfdbfe" strokeWidth="2" />
          <polygon points="75,77 85,77 70,87" fill="#ffffff" stroke="#bfdbfe" strokeWidth="2" />
          <polygon points="74,76 84,76 71,85" fill="#ffffff" />
          {/* Glowing Lightbulb */}
          <circle cx="52" cy="56" r="10" fill="#fef08a" stroke="#eab308" strokeWidth="1.5" />
          <path d="M50 63 H54 M51 65 H53" stroke="#ca8a04" strokeWidth="1.5" strokeLinecap="round" />
          <text x="68" y="54" fill="#1e293b" fontSize="8" fontWeight="bold">New Idea?</text>
          <text x="68" y="63" fill="#2563eb" fontSize="7" fontWeight="semibold">Let's build it!</text>
        </motion.g>

        {/* RIGHT SPEECH BUBBLE (SMANV Consultant Bouncing Back / Chat Active) */}
        <motion.g
          animate={{ y: [4, -4, 4] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
        >
          <rect x="205" y="25" width="105" height="42" rx="12" fill="#2563eb" />
          <polygon points="230,67 240,67 248,77" fill="#2563eb" />
          <text x="218" y="42" fill="#ffffff" fontSize="8" fontWeight="bold">Free Strategy Call</text>
          {/* Bouncing Chat Dots */}
          <g>
            <motion.circle
              cx="235" cy="53" r="2.5" fill="#ffffff"
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 0.8, repeat: Infinity, delay: 0 }}
            />
            <motion.circle
              cx="245" cy="53" r="2.5" fill="#ffffff"
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 0.8, repeat: Infinity, delay: 0.2 }}
            />
            <motion.circle
              cx="255" cy="53" r="2.5" fill="#ffffff"
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 0.8, repeat: Infinity, delay: 0.4 }}
            />
          </g>
          {/* Rocket icon in right bubble */}
          <path d="M282 45 C282 38 288 35 292 32 C294 36 295 42 292 47 Z" fill="#facc15" />
        </motion.g>

        {/* LEFT PERSON (Client / Entrepreneur) */}
        <motion.g
          animate={{ y: [-2, 2, -2] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Head */}
          <circle cx="95" cy="120" r="10" fill="#334155" />
          {/* Hair */}
          <path d="M85 118 C85 110 105 110 105 118 Z" fill="#1e293b" />
          {/* Body / Suit */}
          <path d="M83 133 C83 128 107 128 107 133 L107 170 L83 170 Z" fill="#0f172a" />
          <path d="M92 133 L95 143 L98 133 Z" fill="#ffffff" />
          <path d="M94.5 136 L95.5 136 L96 148 L94 148 Z" fill="#2563eb" />
          {/* Arm pointing up to idea bubble */}
          <motion.path
            d="M98 138 L82 112 L87 108 L103 132 Z" fill="#1e293b"
            animate={{ rotate: [-2, 3, -2] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "98px 138px" }}
          />
        </motion.g>

        {/* RIGHT PERSON (SMANV Consultant with Headset & Friendly Gesture) */}
        <motion.g
          animate={{ y: [-1.8, 1.8, -1.8] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
        >
          {/* Head */}
          <circle cx="240" cy="118" r="10" fill="#d4a373" />
          {/* Hair */}
          <path d="M230 116 C230 106 250 106 250 116 Z" fill="#2d221e" />
          {/* Headset */}
          <path d="M230 118 C230 108 250 108 250 118" stroke="#2563eb" strokeWidth="2" fill="none" />
          <rect x="228" y="115" width="3" height="7" rx="1" fill="#2563eb" />
          <path d="M230 120 L237 123" stroke="#2563eb" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="237" cy="123" r="1.5" fill="#2563eb" />

          {/* Body */}
          <path d="M228 132 C228 127 252 127 252 132 L252 170 L228 170 Z" fill="#2563eb" />
          <path d="M237 132 L240 142 L243 132 Z" fill="#ffffff" />

          {/* Arm waving / offering hand gesture */}
          <motion.path
            d="M232 138 L210 125 L206 130 L228 144 Z" fill="#1d4ed8"
            animate={{ rotate: [3, -3, 3] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "232px 138px" }}
          />
        </motion.g>

        {/* Floating Calendar Checkmark Badge in center-top */}
        <motion.g
          animate={{ y: [-5, 5, -5], scale: [0.98, 1.03, 0.98] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        >
          <rect x="145" y="82" width="50" height="38" rx="8" fill="#ffffff" stroke="#2563eb" strokeWidth="1.5" />
          <rect x="145" y="82" width="50" height="10" rx="8" fill="#2563eb" />
          <circle cx="155" cy="87" r="1.5" fill="#ffffff" />
          <circle cx="185" cy="87" r="1.5" fill="#ffffff" />
          {/* Checkmark */}
          <path d="M162 102 L168 108 L178 96" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </motion.g>

        {/* Floating Sparks/Stars */}
        <motion.path
          d="M130 30 L132 33 L135 35 L132 37 L130 40 L128 37 L125 35 L128 33 Z" fill="#f59e0b"
          animate={{ scale: [0.6, 1.2, 0.6], opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <motion.path
          d="M200 120 L201.5 122 L204 123.5 L201.5 125 L200 127 L198.5 125 L196 123.5 L198.5 122 Z" fill="#3b82f6"
          animate={{ scale: [0.8, 1.3, 0.8], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2.2, repeat: Infinity, delay: 0.6 }}
        />
      </svg>
    </div>
  );
}

export default function About() {
  return (
    <div className="about-page w-full min-h-screen bg-white text-slate-900 font-sans relative overflow-x-hidden">
      {/* Floating Social Sidebar */}
      <SocialSidebar />

      {/* FIXED NAVBAR */}
      <CompanyNavbar variant="light" />

      {/* 2. ABOUT HERO */}
      <section className="about-hero relative pt-32 sm:pt-40 pb-28 px-6 text-center overflow-hidden bg-white border-b border-slate-100">
        {/* Soft Radial Ambient Glow */}
        <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[1200px] h-[380px] bg-gradient-to-tr from-blue-600/40 via-sky-500/50 to-blue-700/35 blur-[120px] rounded-full opacity-90" />
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-blue-600/25 via-sky-400/15 to-transparent blur-2xl" />

        <div className="max-w-4xl mx-auto relative z-10">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.15]">
            Built to Serve <br />
            Engineered to Scale <br />
            Driven to Grow Your Business
          </h1>
          <p className="mt-6 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto font-normal leading-relaxed">
            We are SMANV, a team of engineers, marketers, and strategists united by one goal: your growth
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="px-8 py-3.5 rounded-full bg-white text-blue-600 font-bold text-sm shadow-md hover:shadow-lg border border-blue-200 transition-all hover:bg-slate-50"
            >
              Book a Free Consultation
            </Link>
            <Link
              to="/it-services"
              className="px-8 py-3.5 rounded-full bg-blue-600/80 backdrop-blur-md text-white font-bold text-sm border border-blue-400/50 hover:bg-blue-600 transition-all shadow-sm"
            >
              Explore Our Services
            </Link>
          </div>
        </div>
      </section>

      {/* 3. MEET SMANV */}
      <section className="about-meet max-w-7xl mx-auto px-6 py-16 sm:py-24">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-center text-slate-900 mb-12 sm:mb-16">
          Meet SMANV
        </h2>

        <div className="flex flex-col gap-8 relative">
          {/* Blue Information Block */}
          <div className="about-info-blue w-full lg:w-[68%] mr-auto rounded-3xl bg-[#e3f2fd] p-8 sm:p-10 shadow-sm border border-blue-100 text-slate-800 text-sm sm:text-base leading-relaxed font-normal">
            SMANV Info Tech is a Hyderabad-based technology and digital marketing company with a global delivery mindset. We work with startups, growing businesses, and enterprises across India, the UAE, the US, and Europe, helping them build reliable digital systems, launch effective marketing campaigns, and scale with confidence.
          </div>

          {/* Pink Information Block */}
          <div className="about-info-pink w-full lg:w-[68%] ml-auto rounded-3xl bg-[#ffebee] p-8 sm:p-10 shadow-sm border border-pink-100 text-slate-800 text-sm sm:text-base leading-relaxed font-normal">
            We combine the depth of a specialist engineering firm with the agility of a growth-focused partner. Our team covers web and app development, AI and automation, cloud infrastructure, cybersecurity, digital marketing, BPO operations, and GCC setup, all under one roof, delivered as one unified team
          </div>
        </div>

        {/* 4. MISSION & VISION */}
        <div className="about-mission-vision grid grid-cols-1 md:grid-cols-2 gap-8 mt-16 sm:mt-24">
          {/* Mission Card */}
          <div className="about-mission-card rounded-3xl bg-slate-50 p-8 sm:p-10 border border-slate-200/60 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Our Mission</h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-8">
                To be the most trusted technology and growth partner for businesses worldwide, delivering solutions that are secure, scalable, and built to last.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex items-center justify-center min-h-[220px]">
              <MissionIllustration />
            </div>
          </div>

          {/* Vision Card */}
          <div className="about-vision-card rounded-3xl bg-slate-50 p-8 sm:p-10 border border-slate-200/60 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Our Vision</h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-8">
                A world where every business, regardless of size or location, has access to world-class technology, marketing intelligence, and operational support through a single, reliable partner.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex items-center justify-center min-h-[220px]">
              <VisionIllustration />
            </div>
          </div>
        </div>
      </section>

      {/* 5. LEADERSHIP SECTION */}
      <section className="about-leadership max-w-7xl mx-auto px-6 py-12 sm:py-16">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-center text-slate-900 mb-12">
          The Leadership Behind SMANV
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Leader 1 */}
          <div className="about-leader-card flex flex-col">
            <div className="rounded-2xl overflow-hidden aspect-[4/4.5] bg-slate-200 mb-4 border border-slate-100 shadow-sm relative group">
              {/* Leader Avatar */}
              <div className="w-full h-full bg-[#526a88] flex items-center justify-center relative overflow-hidden">
                <svg className="w-full h-full" viewBox="0 0 300 340" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="300" height="340" fill="#5b718e" />
                  {/* Suit & Face graphic representation */}
                  <circle cx="150" cy="120" r="50" fill="#d4a373" />
                  <path d="M120 110 Q150 90 180 110 Q180 80 150 80 Q120 80 120 110 Z" fill="#2d221e" />
                  <path d="M80 340 C80 210 220 210 220 340 Z" fill="#2b3a55" />
                  <path d="M125 210 L150 260 L175 210 Z" fill="#f8fafc" />
                  <path d="M145 220 L155 220 L152 300 L148 300 Z" fill="#94a3b8" />
                  <path d="M70 340 L125 210 L145 340 Z" fill="#3b4d6b" />
                  <path d="M230 340 L175 210 L155 340 Z" fill="#3b4d6b" />
                </svg>
              </div>
            </div>
            <h3 className="text-lg font-bold text-slate-900">Dr. Sam K Kolli</h3>
            <p className="text-xs text-slate-500 font-medium mt-0.5 leading-snug">
              Founder & Group Chairman & Managing Director
            </p>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              Former co-founder of Opendoor. Early staff at Spotify and Clearbit.
            </p>
          </div>

          {/* Leader 2 */}
          <div className="about-leader-card flex flex-col">
            <div className="rounded-2xl overflow-hidden aspect-[4/4.5] bg-slate-200 mb-4 border border-slate-100 shadow-sm relative group">
              <div className="w-full h-full bg-[#526a88] flex items-center justify-center relative overflow-hidden">
                <svg className="w-full h-full" viewBox="0 0 300 340" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="300" height="340" fill="#5b718e" />
                  <circle cx="150" cy="120" r="50" fill="#d4a373" />
                  <path d="M120 110 Q150 90 180 110 Q180 80 150 80 Q120 80 120 110 Z" fill="#2d221e" />
                  <path d="M80 340 C80 210 220 210 220 340 Z" fill="#2b3a55" />
                  <path d="M125 210 L150 260 L175 210 Z" fill="#f8fafc" />
                  <path d="M145 220 L155 220 L152 300 L148 300 Z" fill="#94a3b8" />
                  <path d="M70 340 L125 210 L145 340 Z" fill="#3b4d6b" />
                  <path d="M230 340 L175 210 L155 340 Z" fill="#3b4d6b" />
                </svg>
              </div>
            </div>
            <h3 className="text-lg font-bold text-slate-900">Mr. Manohar Dandu</h3>
            <p className="text-xs text-slate-500 font-medium mt-0.5 leading-snug">
              Founder | CEO & CFO
            </p>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              Driving operational excellence and financial strategy across all SMANV business units
            </p>
          </div>

          {/* Leader 3 */}
          <div className="about-leader-card flex flex-col">
            <div className="rounded-2xl overflow-hidden aspect-[4/4.5] bg-slate-200 mb-4 border border-slate-100 shadow-sm relative group">
              <div className="w-full h-full bg-[#526a88] flex items-center justify-center relative overflow-hidden">
                <svg className="w-full h-full" viewBox="0 0 300 340" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="300" height="340" fill="#5b718e" />
                  <circle cx="150" cy="120" r="50" fill="#d4a373" />
                  <path d="M120 110 Q150 90 180 110 Q180 80 150 80 Q120 80 120 110 Z" fill="#2d221e" />
                  <path d="M80 340 C80 210 220 210 220 340 Z" fill="#2b3a55" />
                  <path d="M125 210 L150 260 L175 210 Z" fill="#f8fafc" />
                  <path d="M145 220 L155 220 L152 300 L148 300 Z" fill="#94a3b8" />
                  <path d="M70 340 L125 210 L145 340 Z" fill="#3b4d6b" />
                  <path d="M230 340 L175 210 L155 340 Z" fill="#3b4d6b" />
                </svg>
              </div>
            </div>
            <h3 className="text-lg font-bold text-slate-900">Mr. Raj Kumar Battina</h3>
            <p className="text-xs text-slate-500 font-medium mt-0.5 leading-snug">
              Executive Director
            </p>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              Leading project execution and delivery, ensuring every client commitment is met, on time
            </p>
          </div>

          {/* Leader 4 */}
          <div className="about-leader-card flex flex-col">
            <div className="rounded-2xl overflow-hidden aspect-[4/4.5] bg-slate-200 mb-4 border border-slate-100 shadow-sm relative group">
              <div className="w-full h-full bg-[#526a88] flex items-center justify-center relative overflow-hidden">
                <svg className="w-full h-full" viewBox="0 0 300 340" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="300" height="340" fill="#5b718e" />
                  <circle cx="150" cy="120" r="50" fill="#d4a373" />
                  <path d="M120 110 Q150 90 180 110 Q180 80 150 80 Q120 80 120 110 Z" fill="#2d221e" />
                  <path d="M80 340 C80 210 220 210 220 340 Z" fill="#2b3a55" />
                  <path d="M125 210 L150 260 L175 210 Z" fill="#f8fafc" />
                  <path d="M145 220 L155 220 L152 300 L148 300 Z" fill="#94a3b8" />
                  <path d="M70 340 L125 210 L145 340 Z" fill="#3b4d6b" />
                  <path d="M230 340 L175 210 L155 340 Z" fill="#3b4d6b" />
                </svg>
              </div>
            </div>
            <h3 className="text-lg font-bold text-slate-900">Delivery Team</h3>
            <p className="text-xs text-slate-500 font-medium mt-0.5 leading-snug">
              Engineering | Operations | Support
            </p>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              Cross-functional engineers, designers, and specialists delivering quality at every stage of every project
            </p>
          </div>
        </div>
      </section>

      {/* 6. DELIVERY ADVANTAGE */}
      <section className="about-delivery max-w-7xl mx-auto px-6 py-12 sm:py-16">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-center text-slate-900 mb-12">
          Delivery Advantage
        </h2>

        <div className="rounded-3xl bg-[#e3f2fd] p-8 sm:p-12 border border-blue-100 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-xl">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
              One Team. Two Powerful Service Lines. Zero Compromise.
            </h3>
            <p className="text-slate-700 text-sm sm:text-base mt-4 leading-relaxed">
              SMANV, you get one accountable team that covers it all. From the first strategy call to post-launch support, we show up fully, with the engineering depth, marketing expertise, and compliance knowledge to grow your business right.
            </p>
          </div>

          <div className="w-full lg:w-auto flex-shrink-0 bg-white/80 backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-white flex items-center justify-center shadow-sm">
            <DeliveryIllustration />
          </div>
        </div>
      </section>

      {/* 7. CTA SECTION */}
      <section className="about-cta max-w-7xl mx-auto px-6 py-12 sm:py-16">
        <div className="rounded-3xl bg-slate-50 border border-slate-200 p-8 sm:p-14 relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-xl relative z-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
              Ready to Start? Let's Talk.
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-4 leading-relaxed">
              Whether you have a project ready to go or just an idea, our team will help you figure out the right next step. Free, fast, and no strings attached.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
              <Link
                to="/contact"
                className="px-7 py-3 rounded-full bg-blue-600 text-white font-semibold text-sm hover:bg-blue-700 transition-all shadow-md w-full sm:w-auto text-center"
              >
                Book a Free Consultation
              </Link>
              <Link
                to="/contact"
                className="px-7 py-3 rounded-full bg-white text-blue-600 font-semibold text-sm border border-blue-500 hover:bg-blue-50 transition-all w-full sm:w-auto text-center"
              >
                Talk To Us
              </Link>
            </div>
          </div>

          <div className="w-full lg:w-auto flex-shrink-0 bg-white/90 backdrop-blur-md rounded-2xl p-4 sm:p-6 border border-slate-200/80 flex items-center justify-center shadow-lg relative z-10">
            <CtaIllustration />
          </div>

          {/* CTA Blue Blur Element */}
          <div className="bg-gradient-to-br from-[#0f3995] via-[#1d4ed8] to-[#60a5fa] rounded-full filter blur-3xl opacity-80 w-72 h-72 absolute -right-10 -top-10 pointer-events-none z-0" />
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer className="max-w-7xl mx-auto px-6 mb-12">
        <div className="rounded-[2.5rem] bg-[#050505] p-8 sm:p-14 text-white relative overflow-hidden">
          {/* SMANV Watermark */}
          <div className="text-white/[0.04] font-black text-[110px] sm:text-[180px] tracking-widest absolute bottom-12 left-1/2 -translate-x-1/2 pointer-events-none select-none z-0">
            SMANV
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 relative z-10">
            {/* Col 1: Logo & Tagline */}
            <div className="lg:col-span-1 flex flex-col gap-4">
              <div className="footer-logo flex items-center">
                <Logo height={40} dark={true} />
              </div>
              <p className="text-gray-400 text-xs leading-relaxed">
                Technology + <br />
                Marketing, All Under <br />
                One Roof.
              </p>
            </div>

            {/* Col 2: COMPANY */}
            <div>
              <h4 className="text-xs font-extrabold tracking-wider text-white uppercase mb-4">COMPANY</h4>
              <ul className="flex flex-col gap-2.5 text-xs text-gray-400">
                <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
                <li><Link to="/it-services" className="hover:text-white transition-colors">IT Services</Link></li>
                <li><Link to="/capabilities" className="hover:text-white transition-colors">Capabilities</Link></li>
                <li><Link to="/industries" className="hover:text-white transition-colors">Industries</Link></li>
                <li><Link to="/capabilities" className="hover:text-white transition-colors">Our Work</Link></li>
                <li><Link to="/about" className="hover:text-white transition-colors">Insights</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
              </ul>
            </div>

            {/* Col 3: SERVICES */}
            <div>
              <h4 className="text-xs font-extrabold tracking-wider text-white uppercase mb-4">SERVICES</h4>
              <ul className="flex flex-col gap-2.5 text-xs text-gray-400">
                <li><Link to="/it-services" className="hover:text-white transition-colors">Web & App Development</Link></li>
                <li><Link to="/it-services" className="hover:text-white transition-colors">AI / ML Solutions</Link></li>
                <li><Link to="/it-services" className="hover:text-white transition-colors">Digital Marketing</Link></li>
                <li><Link to="/it-services" className="hover:text-white transition-colors">Cybersecurity</Link></li>
                <li><Link to="/it-services" className="hover:text-white transition-colors">BPO / KPO</Link></li>
                <li><Link to="/it-services" className="hover:text-white transition-colors">GCC Setup</Link></li>
              </ul>
            </div>

            {/* Col 4: RESOURCES */}
            <div>
              <h4 className="text-xs font-extrabold tracking-wider text-white uppercase mb-4">RESOURCES</h4>
              <ul className="flex flex-col gap-2.5 text-xs text-gray-400">
                <li><Link to="/about" className="hover:text-white transition-colors">Insights / Blog</Link></li>
                <li><Link to="/it-services" className="hover:text-white transition-colors">Case Studies</Link></li>
                <li><Link to="/company" className="hover:text-white transition-colors">FAQs</Link></li>
                <li><Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link to="/privacy-policy" className="hover:text-white transition-colors">Terms of Service</Link></li>
              </ul>
            </div>

            {/* Col 5: CONNECT */}
            <div>
              <h4 className="text-xs font-extrabold tracking-wider text-white uppercase mb-4">CONNECT</h4>
              <p className="text-xs text-gray-400 mb-2">Admin@smanvit.com</p>
              <p className="text-xs text-gray-400 mb-6">79896 92202</p>
              <div className="flex items-center gap-3">
                <a href="https://www.facebook.com/smanvgroups" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-gray-700 flex items-center justify-center text-gray-300 hover:text-white hover:border-gray-400 transition-colors">
                  <FaFacebookF className="w-3.5 h-3.5" />
                </a>
                <a href="https://www.instagram.com/smanv_groups/" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-gray-700 flex items-center justify-center text-gray-300 hover:text-white hover:border-gray-400 transition-colors">
                  <FaInstagram className="w-3.5 h-3.5" />
                </a>
                <a href="https://wa.me/917989692202" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-gray-700 flex items-center justify-center text-gray-300 hover:text-white hover:border-gray-400 transition-colors">
                  <FaWhatsapp className="w-3.5 h-3.5" />
                </a>
                <a href="https://www.linkedin.com/company/smanv-groups/?viewAsMember=true" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-gray-700 flex items-center justify-center text-gray-300 hover:text-white hover:border-gray-400 transition-colors">
                  <FaLinkedinIn className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Footer Divider & Copyright */}
          <div className="border-t border-gray-800/80 mt-12 pt-6 text-center text-xs text-gray-500 relative z-10">
            © 2026 SMANV Info Tech Pvt. Ltd. All rights reserved. | <Link to="/privacy-policy" className="hover:text-gray-300">Privacy Policy</Link> | <Link to="/privacy-policy" className="hover:text-gray-300">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

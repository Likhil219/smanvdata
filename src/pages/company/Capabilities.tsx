import { Link } from 'react-router-dom';
import CompanyNavbar from '../../components/Navbar/CompanyNavbar';
import SocialSidebar from '../../components/Common/SocialSidebar';
import Footer from '../../components/Footer/Footer';

// Capability Custom SVG Icons matching the reference design
function ConsultingIcon() {
  return (
    <svg className="w-14 h-14" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="20" cy="20" r="5" fill="#1E293B" stroke="#1E293B" strokeWidth="2" />
      <circle cx="44" cy="20" r="5" fill="#2563EB" stroke="#2563EB" strokeWidth="2" />
      <circle cx="20" cy="44" r="5" fill="#2563EB" stroke="#2563EB" strokeWidth="2" />
      <circle cx="44" cy="44" r="5" fill="#1E293B" stroke="#1E293B" strokeWidth="2" />
      <path d="M20 25 C20 38, 44 26, 44 39" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <path d="M44 25 C44 38, 20 26, 20 39" stroke="#2563EB" strokeWidth="3.5" strokeLinecap="round" fill="none" />
    </svg>
  );
}

function SoftwareIcon() {
  return (
    <svg className="w-14 h-14" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="12" width="44" height="40" rx="10" fill="#E0E7FF" stroke="#1E293B" strokeWidth="3.5" />
      <path d="M22 28 L15 32 L22 36" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M42 28 L49 32 L42 36" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M35 25 L29 39" stroke="#2563EB" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

function AIIcon() {
  return (
    <svg className="w-14 h-14" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 10 C32 22, 42 32, 54 32 C42 32, 32 42, 32 54 C32 42, 22 32, 10 32 C22 32, 32 22, 32 10 Z" fill="#E0E7FF" stroke="#1E293B" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M48 12 C48 18, 52 22, 58 22 C52 22, 48 26, 48 32 C48 26, 44 22, 38 22 C44 22, 48 18, 48 12 Z" fill="#2563EB" />
    </svg>
  );
}

function CloudIcon() {
  return (
    <svg className="w-14 h-14" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 40 C14 40, 10 35, 10 29 C10 23, 15 19, 21 19 C23 13, 29 9, 36 9 C44 9, 50 14, 52 21 C57 21, 60 25, 60 30 C60 36, 55 40, 48 40 Z" fill="#E0E7FF" stroke="#1E293B" strokeWidth="3.5" strokeLinejoin="round" />
      <circle cx="22" cy="48" r="3" fill="#2563EB" />
      <circle cx="36" cy="52" r="3" fill="#1E293B" />
      <circle cx="50" cy="48" r="3" fill="#2563EB" />
      <path d="M22 40 V45 M36 40 V49 M50 40 V45" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function SecurityIcon() {
  return (
    <svg className="w-14 h-14" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 10 L52 18 V34 C52 46, 42 54, 32 58 C22 54, 12 46, 12 34 V18 L32 10 Z" fill="#E0E7FF" stroke="#1E293B" strokeWidth="3.5" strokeLinejoin="round" />
      <circle cx="32" cy="30" r="5" fill="#2563EB" />
      <path d="M32 35 V43" stroke="#2563EB" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M25 30 L18 25 M39 30 L46 25 M32 25 V18" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function MarketingIcon() {
  return (
    <svg className="w-14 h-14" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="12" width="48" height="38" rx="8" fill="#E0E7FF" stroke="#1E293B" strokeWidth="3.5" />
      <rect x="14" y="18" width="36" height="16" rx="4" fill="#2563EB" />
      <text x="32" y="30" fill="white" fontSize="11" fontWeight="900" textAnchor="middle" fontFamily="sans-serif" letterSpacing="1">ADS</text>
      <path d="M16 42 H28 M34 42 H48" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

function GCCIcon() {
  return (
    <svg className="w-14 h-14" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="22" r="9" fill="#E0E7FF" stroke="#1E293B" strokeWidth="3.5" />
      <path d="M16 52 C16 40, 23 35, 32 35 C41 35, 48 40, 48 52" fill="#E0E7FF" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="32" cy="22" r="4" fill="#2563EB" />
    </svg>
  );
}

function BPOIcon() {
  return (
    <svg className="w-14 h-14" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 36 C18 24, 24 16, 32 16 C40 16, 46 24, 46 36" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" fill="none" />
      <rect x="12" y="32" width="10" height="18" rx="4" fill="#2563EB" stroke="#1E293B" strokeWidth="2.5" />
      <rect x="42" y="32" width="10" height="18" rx="4" fill="#2563EB" stroke="#1E293B" strokeWidth="2.5" />
      <path d="M48 42 C48 50, 40 52, 34 52 H32" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <circle cx="30" cy="52" r="3" fill="#2563EB" />
    </svg>
  );
}

export default function Capabilities() {
  const capabilitiesList = [
    {
      icon: ConsultingIcon,
      title: 'Strategic Technology Consulting',
      tagline: 'WE THINK BEFORE WE BUILD',
      desc: 'You make smarter technology decisions, faster, with less wasted spend.',
      bullets: [
        'Technology audit of your current systems',
        'Digital transformation roadmap',
        'Build vs. buy analysis',
        'Stack recommendations aligned to your budget and scale',
        'Risk and compliance gap assessment',
      ],
    },
    {
      icon: SoftwareIcon,
      title: 'Full-Stack Software Engineering',
      tagline: 'CLEAN CODE. SCALABLE SYSTEMS. ZERO SHORTCUTS',
      desc: 'Software that works on Day 1 and scales without breaking on Day 1,000.',
      bullets: [
        'Web apps, mobile apps, and enterprise platforms',
        'React, Angular, Node.js, Python, Java, Laravel',
        'Cloud-native and API-first architecture',
        'Agile delivery with weekly demos and progress updates',
        'Agile delivery with weekly demos and progress updates',
      ],
    },
    {
      icon: AIIcon,
      title: 'AI & Intelligent Automation',
      tagline: "WE DON'T JUST TALK ABOUT AI. WE BUILD WITH IT",
      desc: 'Repetitive tasks automated. Smart decisions made faster. Real business value delivered.',
      bullets: [
        'Custom AI applications and language model integrations',
        'Machine learning models for prediction and classification',
        'AI agents that automate complex business workflows',
        'Chatbots and virtual assistants for customer service',
        'Data pipelines, analytics dashboards, and BI tools',
      ],
    },
    {
      icon: CloudIcon,
      title: 'Cloud & Infrastructure Engineering',
      tagline: 'YOUR INFRASTRUCTURE, BUILT TO LAST',
      desc: 'Infrastructure that stays fast, secure, and online, even when traffic spikes.',
      bullets: [
        'Cloud migrations to AWS, Azure, and Google Cloud',
        'Web hosting, DNS, and domain management',
        'DevOps, CI/CD, and automated deployment pipelines',
        'Auto-scaling, cost optimisation, and disaster recovery 99.9% Enterprise Uptime SLA',
        'Server setup, monitoring, and 24/7 uptime management',
      ],
    },
    {
      icon: SecurityIcon,
      title: 'Cybersecurity & Compliance',
      tagline: 'PROTECT YOUR BUSINESS BEFORE IT\'S TOO LATE',
      desc: 'Fewer vulnerabilities. Audit-ready systems. Clients and partners who trust you.',
      bullets: [
        'Vulnerability assessment and penetration testing',
        'ISO 27001, GDPR, and regulatory compliance readiness',
        'Security monitoring and threat detection',
        'Access control, endpoint protection, and network security',
        'Audit support, documentation, and incident response',
      ],
    },
    {
      icon: MarketingIcon,
      title: 'Performance Digital Marketing',
      tagline: 'MARKETING THAT EARNS ITS BUDGET EVERY MONTH',
      desc: 'More website visitors. Better leads. Lower cost per acquisition.',
      bullets: [
        'SEO that ranks your website for the searches that matter',
        'Google Ads, Meta Ads, and LinkedIn campaigns with clear ROI',
        'Social media that builds community and drives action',
        'Content that educates your audience and converts them',
        'Monthly reporting, you always know what you\'re getting',
      ],
    },
    {
      icon: GCCIcon,
      title: 'GCC Setup & Global Operations',
      tagline: 'YOUR INDIA OFFICE — BUILT RIGHT, FROM DAY ONE',
      desc: 'A fully operational India presence, without the setup headache.',
      bullets: [
        'Entity setup, legal structure, and regulatory compliance',
        'Office infrastructure and IT systems',
        'Talent acquisition, onboarding, and HR operations support',
        'Governance frameworks and reporting structures',
        'Ongoing operational management as your team scales',
      ],
    },
    {
      icon: BPOIcon,
      title: 'BPO, KPO & Managed Services',
      tagline: 'YOUR OPERATIONS HANDLED. YOUR TEAM FOCUSED ON WHAT MATTERS',
      desc: 'Operations run smoothly. Overhead stays low. Your core team stays focused.',
      bullets: [
        'Customer support across voice, email, and chat',
        'Technical helpdesk and Level 1/2 IT support',
        'Data entry, processing, and management',
        'Business intelligence, research, and reporting',
        'Virtual IT staffing, hire the exact talent you need',
      ],
    },
  ];

  return (
    <div className="w-full min-h-screen bg-slate-50 text-slate-900 font-sans relative overflow-x-hidden">
      <SocialSidebar />
      <CompanyNavbar variant="light" />

      {/* Hero Section */}
      <section className="relative pt-32 sm:pt-40 pb-28 px-6 text-center bg-white overflow-hidden border-b border-slate-100">
        {/* Soft Radial Ambient Blue Glow Background */}
        <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[1200px] h-[380px] bg-gradient-to-tr from-blue-600/40 via-sky-500/50 to-blue-700/35 blur-[120px] rounded-full opacity-90" />
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-blue-600/25 via-sky-400/15 to-transparent blur-2xl" />

        <div className="max-w-4xl mx-auto relative z-10">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.15]">
            Transforming Ideas Into <br />
            Intelligent Solutions
          </h1>
          <p className="mt-6 text-slate-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Eight core capabilities. Two service lines. One team that delivers all of it, with the experience, tools, and track record to back it up.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="px-8 py-3.5 rounded-full bg-white text-blue-600 font-bold text-sm shadow-md hover:shadow-lg border border-blue-200 transition-all hover:bg-slate-50"
            >
              Book a Free Consultation
            </Link>
            <a
              href="#capabilities-grid"
              className="px-8 py-3.5 rounded-full bg-blue-600/80 backdrop-blur-md text-white font-bold text-sm border border-blue-400/50 hover:bg-blue-600 transition-all shadow-sm"
            >
              Explore Our Services
            </a>
          </div>
        </div>
      </section>

      {/* Capabilities Cards Section */}
      <section id="capabilities-grid" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            This Is What We're Built For
          </h2>
        </div>

        {/* Top & Middle 6 Cards (3 Columns) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {capabilitiesList.slice(0, 6).map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-[28px] p-8 border border-slate-200/80 shadow-lg shadow-slate-100 hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="mb-6">
                    <Icon />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2 leading-snug">{item.title}</h3>
                  <p className="text-xs font-bold text-blue-600 tracking-wide uppercase mb-4 leading-normal">
                    {item.tagline}
                  </p>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6 font-normal">
                    {item.desc}
                  </p>
                </div>

                <ul className="space-y-3 pt-4 border-t border-slate-100">
                  {item.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5 text-xs text-slate-600 leading-relaxed">
                      <span className="text-slate-800 font-bold text-base leading-none shrink-0">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Bottom 2 Cards Centered */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {capabilitiesList.slice(6, 8).map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-[28px] p-8 border border-slate-200/80 shadow-lg shadow-slate-100 hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="mb-6">
                    <Icon />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2 leading-snug">{item.title}</h3>
                  <p className="text-xs font-bold text-blue-600 tracking-wide uppercase mb-4 leading-normal">
                    {item.tagline}
                  </p>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6 font-normal">
                    {item.desc}
                  </p>
                </div>

                <ul className="space-y-3 pt-4 border-t border-slate-100">
                  {item.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5 text-xs text-slate-600 leading-relaxed">
                      <span className="text-slate-800 font-bold text-base leading-none shrink-0">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* Callout Banner 1: "Not Sure Which Capability You Need?" */}
      <section className="py-8 px-6 max-w-7xl mx-auto">
        <div className="bg-white rounded-[32px] p-8 sm:p-12 border border-slate-200/80 shadow-xl relative overflow-hidden text-center">
          {/* Ambient soft glow on sides */}
          <div className="pointer-events-none absolute -left-20 top-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-blue-500/15 blur-[80px] rounded-full" />
          <div className="pointer-events-none absolute -right-20 top-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-blue-500/15 blur-[80px] rounded-full" />

          <div className="max-w-2xl mx-auto relative z-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
              Not Sure Which Capability You Need?
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-8">
              Tell us about your business challenge, our team will come back with the right capability match and a free initial recommendation.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/contact"
                className="px-7 py-3 rounded-full bg-blue-600 text-white font-bold text-sm hover:bg-blue-700 transition-all shadow-md"
              >
                Book a Free Consultation
              </Link>
              <a
                href="#capabilities-grid"
                className="px-7 py-3 rounded-full bg-white border border-blue-200 text-blue-600 font-bold text-sm hover:bg-blue-50 transition-all shadow-sm"
              >
                Explore Our Services
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Callout Banner 2: "Ready to Start? Let's Talk." */}
      <section className="py-8 px-6 max-w-7xl mx-auto mb-16">
        <div className="bg-white rounded-[32px] p-8 sm:p-12 border border-slate-200/80 shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Ambient blue glow right side */}
          <div className="pointer-events-none absolute -right-16 top-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-blue-600/25 blur-[90px] rounded-full" />

          <div className="max-w-xl relative z-10 text-left">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
              Ready to Start? Let's Talk.
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Whether you have a project ready to go or just an idea, our team will help you figure out the right next step. Free, fast, and no strings attached.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 relative z-10 shrink-0">
            <Link
              to="/contact"
              className="px-7 py-3 rounded-full bg-blue-600 text-white font-bold text-sm hover:bg-blue-700 transition-all shadow-md"
            >
              Book a Free Consultation
            </Link>
            <Link
              to="/contact"
              className="px-7 py-3 rounded-full bg-white border border-blue-500 text-blue-600 font-bold text-sm hover:bg-blue-50 transition-all shadow-sm"
            >
              Talk To Us
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}



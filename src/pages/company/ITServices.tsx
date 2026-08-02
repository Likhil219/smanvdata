import { Link } from 'react-router-dom';
import CompanyNavbar from '../../components/Navbar/CompanyNavbar';
import SocialSidebar from '../../components/Common/SocialSidebar';
import Footer from '../../components/Footer/Footer';
import {
  WebDevIllustration,
  MobileDevIllustration,
  AIMLIllustration,
  HostingIllustration,
  CloudIllustration,
  SecurityIllustration,
  QAIllustration,
  BPOIllustration,
  GCCIllustration,
  StaffingIllustration
} from '../../components/Common/CardIllustrations';

export default function ITServices() {
  const servicesList = [
    {
      id: 'web-dev',
      illustration: WebDevIllustration,
      title: 'Web Development',
      tagline: 'YOUR DIGITAL PRESENCE, BUILT TO PERFORM.',
      desc: 'We build websites and web applications that look great and work harder, ensuring high performance and accessibility.',
      bullets: [
        'Custom architecture & Design',
        'React / Node / WordPress / Laravel',
        'Responsive SEO-first approach',
        'Enterprise Portals & E-commerce'
      ]
    },
    {
      id: 'mobile-dev',
      illustration: MobileDevIllustration,
      title: 'Mobile Development',
      tagline: 'APPS YOUR USERS WILL ACTUALLY LOVE.',
      desc: 'From consumer apps to enterprise mobile solutions, we design and build mobile experiences that are intuitive and scale.',
      bullets: [
        'Native iOS & Android',
        'Flutter & React Native',
        'Store Submission & Optimization',
        'Long-term Maintenance'
      ]
    },
    {
      id: 'ai-ml',
      illustration: AIMLIllustration,
      title: 'AI & ML Solutions',
      tagline: 'INTELLIGENCE BUILT INTO YOUR BUSINESS.',
      desc: 'We build practical AI and machine learning solutions for real business problems, from automation to prediction.',
      bullets: [
        'Custom Generative AI Apps',
        'ML Model Training & Deployment',
        'Advanced Predictive Analytics',
        'Intelligent Workflow Automation'
      ]
    },
    {
      id: 'hosting-domains',
      illustration: HostingIllustration,
      title: 'Hosting & Domains',
      tagline: 'YOUR DIGITAL FOUNDATION, ROCK-SOLID.',
      desc: 'Reliable hosting is the foundation of everything digital. We manage your infrastructure so you don\'t have to.',
      bullets: [
        'Cloud & VPS Managed Hosting',
        'Global DNS Configuration',
        'SSL & Security Hardening',
        '99.9% Enterprise Uptime SLA'
      ]
    },
    {
      id: 'cloud-solutions',
      illustration: CloudIllustration,
      title: 'Cloud Solutions',
      tagline: 'SCALE WITHOUT LIMITS.',
      desc: 'We move businesses to the cloud and manage them there with secure, cost-effective technical architectures.',
      bullets: [
        'AWS / Azure / GCP Migration',
        'DevOps & CI/CD Pipelines',
        'Serverless & Auto-scaling',
        'Automated Backup Strategy'
      ]
    },
    {
      id: 'cybersecurity',
      illustration: SecurityIllustration,
      title: 'Cybersecurity',
      tagline: 'PROTECT WHAT YOU\'VE BUILT.',
      desc: 'Our cybersecurity team proactively identifies and closes vulnerabilities before they become critical breaches.',
      bullets: [
        'Penetration Testing (Ethical)',
        'ISO 27001 & GDPR Compliance',
        'Real-time Threat Detection',
        'Endpoint & Cloud Protection'
      ]
    },
    {
      id: 'software-qa',
      illustration: QAIllustration,
      title: 'Software QA',
      tagline: 'QUALITY AT EVERY STAGE.',
      desc: 'We embed quality into your delivery process, finding bugs early and making sure every release is perfect.',
      bullets: [
        'Selenium & Cypress Automation',
        'Regression & UAT Testing',
        'Secure API Testing',
        'Strategic Test Consulting'
      ]
    },
    {
      id: 'bpo-kpo',
      illustration: BPOIllustration,
      title: 'BPO / KPO',
      tagline: 'YOUR OPERATIONS, HANDLED.',
      desc: 'Our operations teams work as an extension of your business — handling high-volume tasks with total accuracy.',
      bullets: [
        '24/7 Multi-channel Support',
        'Data Processing & Intelligence',
        'Technical Helpdesk Operations',
        'Back-office Managed Services'
      ]
    },
    {
      id: 'gcc-setup',
      illustration: GCCIllustration,
      title: 'GCC Setup',
      tagline: 'BUILD YOUR INDIA OFFICE WITH CONFIDENCE.',
      desc: 'We help global companies establish their India Global Capability Center from scratch, from legal to office setup.',
      bullets: [
        'Entity Setup & Legal Governance',
        'Strategic Talent Acquisition',
        'Tier-1 IT Infrastructure',
        'Full Operational Management'
      ]
    },
    {
      id: 'virtual-staffing',
      illustration: StaffingIllustration,
      title: 'Virtual IT Staffing',
      tagline: 'THE RIGHT TALENT, WHEN YOU NEED IT.',
      desc: 'Scale your team fast with pre-vetted IT professionals who integrate seamlessly with your existing workflows.',
      bullets: [
        'All-Stack Vetted Developers',
        'Architects & Project Managers',
        'Scrum Masters & DevOps Pros',
        'Flexible, On-demand Hiring'
      ]
    }
  ];

  return (
    <div className="w-full min-h-screen bg-slate-50 text-slate-900 font-sans relative overflow-x-hidden">
      <SocialSidebar />
      <CompanyNavbar variant="light" />

      {/* HERO SECTION WITH AMBIENT BLUE GLOW */}
      <section className="relative pt-32 sm:pt-40 pb-28 px-6 text-center bg-white overflow-hidden border-b border-slate-100">
        {/* Soft Radial Ambient Glow */}
        <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[1200px] h-[380px] bg-gradient-to-tr from-blue-600/40 via-sky-500/50 to-blue-700/35 blur-[120px] rounded-full opacity-90" />
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-blue-600/25 via-sky-400/15 to-transparent blur-2xl" />

        <div className="max-w-4xl mx-auto relative z-10">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.15]">
            From the First Line of Code to <br />
            Full-Scale Enterprise Infrastructure
          </h1>
          <p className="mt-6 text-slate-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed font-normal">
            Our team of engineers and specialists brings deep technical expertise to every project, with a delivery model built for speed, quality, and long-term reliability
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="px-8 py-3.5 rounded-full bg-white text-blue-600 font-bold text-sm shadow-md hover:shadow-lg border border-blue-200 transition-all hover:bg-slate-50"
            >
              Book a Free Consultation
            </Link>
            <a
              href="#purpose-section"
              className="px-8 py-3.5 rounded-full bg-blue-600/80 backdrop-blur-md text-white font-bold text-sm border border-blue-400/50 hover:bg-blue-600 transition-all shadow-sm"
            >
              Explore Our Services
            </a>
          </div>
        </div>
      </section>

      {/* TECHNOLOGY WITH PURPOSE SECTION */}
      <section id="purpose-section" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Technology with Purpose
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesList.map((service) => {
            const Illustration = service.illustration;
            return (
              <div
                key={service.id}
                className="bg-white rounded-3xl p-8 border border-slate-200/90 shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <Illustration />

                  <h3 className="text-2xl font-bold text-slate-900 mt-6 mb-1">
                    {service.title}
                  </h3>
                  <div className="text-[11px] font-extrabold text-blue-600 tracking-wider uppercase mb-4">
                    {service.tagline}
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {service.desc}
                  </p>
                </div>

                <ul className="space-y-2.5 pt-4 border-t border-slate-100">
                  {service.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5 text-xs text-slate-700 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-900 mt-1.5 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* READY TO START? LET'S TALK BANNER */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="bg-white rounded-[32px] p-8 sm:p-12 border border-slate-200 shadow-xl relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Ambient Blue Blur on Right */}
          <div className="pointer-events-none absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-tr from-blue-600/30 via-sky-400/40 to-blue-700/30 blur-[90px] rounded-full" />

          <div className="max-w-xl relative z-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">
              Ready to Start? Let's Talk.
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Whether you have a project ready to go or just an idea, our team will help you figure out the right next step. Free, fast, and no strings attached.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 relative z-10 shrink-0">
            <Link
              to="/contact"
              className="px-8 py-3.5 rounded-full bg-blue-600 text-white font-bold text-sm hover:bg-blue-700 transition-all shadow-md hover:shadow-lg"
            >
              Book a Free Consultation
            </Link>
            <Link
              to="/contact"
              className="px-8 py-3.5 rounded-full bg-white border border-blue-500 text-blue-600 font-bold text-sm hover:bg-blue-50 transition-all shadow-sm"
            >
              Talk To Us
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}

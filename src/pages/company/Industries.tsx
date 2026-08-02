import { Link } from 'react-router-dom';
import CompanyNavbar from '../../components/Navbar/CompanyNavbar';
import SocialSidebar from '../../components/Common/SocialSidebar';
import Footer from '../../components/Footer/Footer';
import OrbitalIndustryGroup3D from '../../components/Home/OrbitalIndustryGroup3D';
import { LucideShield } from 'lucide-react';

export default function Industries() {
  const industries = [
    {
      title: 'Financial Services & FinTech',
      tagline: 'SECURE, COMPLIANT, AND BUILT FOR SPEED',
      challenge: 'Banks, NBFCs, and FinTech startups need technology that is secure by default, audit-ready, and able to scale fast as regulations change.',
      solution: 'We build compliant web and mobile banking platforms, automate compliance workflows, run targeted digital marketing for lead acquisition, and help global FinTech firms set up their India GCC.',
      prompt: 'Is Your Tech Stack Audit-Ready?',
      cta: 'Book a Free Consultation'
    },
    {
      title: 'Healthcare & MedTech',
      tagline: 'TECHNOLOGY THAT IMPROVES CARE AND OPERATIONS',
      challenge: 'Healthcare providers and MedTech startups need reliable software, secure patient data management, and digital marketing that navigates regulatory constraints.',
      solution: 'We build patient portals, appointment systems, and health-data platforms. We run compliant digital campaigns and help healthcare brands build trust online.',
      prompt: 'Build Better Healthcare Technology With Us',
      cta: 'Get Started'
    },
    {
      title: 'Retail & E-Commerce',
      tagline: 'SELL MORE. EVERYWHERE. ALWAYS',
      challenge: 'Retail and D2C brands struggle with fragmented digital presence, poor website conversion, and inconsistent marketing performance across channels.',
      solution: 'We build high-converting e-commerce stores, run performance marketing campaigns across Google and Meta, and optimise for conversion at every step.',
      prompt: 'Ready To Grow Your Online Revenue?',
      cta: "Let's Build Your Store"
    },
    {
      title: 'Real Estate & Construction',
      tagline: 'MORE ENQUIRIES. BETTER QUALIFIED LEADS',
      challenge: 'Real estate developers and agencies need digital presence that generates property enquiries, not just impressions.',
      solution: 'We build property listing websites, run high-ROI Google and Meta lead campaigns, manage social presence, and automate lead follow-up with CRM integrations.',
      prompt: 'Generate More Property Leads This Month',
      cta: 'Book a Call'
    },
    {
      title: 'Education & EdTech',
      tagline: 'TECHNOLOGY THAT SCALES LEARNING',
      challenge: 'EdTech startups and educational institutions need robust learning platforms, strong online enrolment funnels, and content marketing that reaches the right students.',
      solution: 'build LMS platforms, student portals, and mobile learning apps. We run enrolment-focused campaigns and create content that ranks for course-related queries.',
      prompt: 'More Learners With Smarter Technology',
      cta: 'Talk to Us'
    },
    {
      title: 'Manufacturing & Industry',
      tagline: 'DIGITISE OPERATIONS. COMPETE GLOBALLY',
      challenge: "Manufacturers are under pressure to digitise, from supply chain visibility to B2B lead generation. Most don't know where to start.",
      solution: 'We build custom ERP integrations, B2B websites with product catalogues, and run digital marketing that positions manufacturers in front of global procurement teams.',
      prompt: 'Start Your Digital Transformation Today',
      cta: 'Get a Free Assessment'
    },
    {
      title: 'Travel, Hospitality & Tourism',
      tagline: 'FILL ROOMS. DRIVE BOOKINGS. BUILD LOYALTY',
      challenge: 'Hotels, travel agencies, and tourism businesses need beautiful digital experiences, strong SEO, and campaigns that drive direct bookings.',
      solution: 'We build booking engines, hospitality websites, and travel apps. We run Google Travel Ads, social campaigns, and manage online reputation across review platforms.',
      prompt: 'More Direct Bookings Start Here',
      cta: "Let's Talk"
    },
    {
      title: 'Legal, Consulting & Professional Services',
      tagline: 'BUILD CREDIBILITY. WIN HIGH-VALUE CLIENTS',
      challenge: 'Law firms, consultancies, and professional service providers win business through trust and visibility. A weak digital presence directly loses deals.',
      solution: 'We build authority-positioning websites, run LinkedIn and Google Ads for professional lead gen, and produce long-form content that establishes thought leadership.',
      prompt: 'Build Your Digital Authority',
      cta: 'Book a Discovery Call'
    },
    {
      title: 'Technology & SaaS Startups',
      tagline: 'GO TO MARKET FASTER. GROW SMARTER',
      challenge: 'Tech startups need to move fast, from MVP to market to their first 100 customers. Most need engineering support and marketing acceleration at the same time.',
      solution: 'We are the rare partner who delivers both: full-stack development AND full-service digital marketing. Product builds, growth campaigns, SEO, and investor-ready web presence.',
      prompt: "Let's Accelerate Your Go-To-Market",
      cta: 'Start the Conversation'
    },
    {
      title: 'Government & Public Sector',
      tagline: 'RELIABLE, SECURE, AND POLICY-COMPLIANT',
      challenge: 'Government bodies and public institutions need technology partners who understand compliance, data security, and the importance of reliability at scale.',
      solution: 'We build secure government portals, citizen-facing apps, and data management systems, with full compliance documentation and audit-cycle support.',
      prompt: 'Compliant Technology, Delivered On Time',
      cta: 'Request Information'
    }
  ];

  return (
    <div className="w-full min-h-screen bg-slate-50 text-slate-900 font-sans relative overflow-x-hidden">
      <SocialSidebar />
      <CompanyNavbar variant="light" />

      {/* Hero Section */}
      <section className="relative pt-32 sm:pt-40 pb-28 px-6 text-center bg-white overflow-hidden border-b border-slate-100">
        {/* Soft Radial Ambient Glow */}
        <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[1200px] h-[380px] bg-gradient-to-tr from-blue-600/40 via-sky-500/50 to-blue-700/35 blur-[120px] rounded-full opacity-90" />
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-blue-600/25 via-sky-400/15 to-transparent blur-2xl" />

        <div className="max-w-4xl mx-auto relative z-10">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.15]">
            Whatever Your Industry <br />
            We Know Your World
          </h1>
          <p className="mt-6 text-slate-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            We've built products, run campaigns, and solved technology problems across 10+ sectors. Browse your industry and see exactly what SMANV can do for your business
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="px-8 py-3.5 rounded-full bg-white text-blue-600 font-bold text-sm shadow-md hover:shadow-lg border border-blue-200 transition-all hover:bg-slate-50"
            >
              Book a Free Consultation
            </Link>
            <a
              href="#industries-grid"
              className="px-8 py-3.5 rounded-full bg-blue-600/80 backdrop-blur-md text-white font-bold text-sm border border-blue-400/50 hover:bg-blue-600 transition-all shadow-sm"
            >
              Explore Our Services
            </a>
          </div>
        </div>
      </section>

      {/* 3D Interactive Orbital Group Section */}
      <section className="py-12 px-6 max-w-7xl mx-auto">
        <OrbitalIndustryGroup3D />
      </section>

      {/* Main Section Header */}
      <section id="industries-grid" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Powering Innovation Across Industries
          </h2>
        </div>

        {/* 3 Columns Grid for First 9 Industries */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.slice(0, 9).map((ind, idx) => (
            <div
              key={idx}
              className="bg-white rounded-[28px] p-8 border border-slate-200/80 shadow-lg shadow-slate-100 hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 leading-snug">{ind.title}</h3>
                <p className="text-xs font-bold text-blue-600 tracking-wide uppercase mb-6 leading-normal">
                  {ind.tagline}
                </p>

                {/* The Challenge */}
                <div className="mb-6">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-50 text-slate-900 text-xs font-bold mb-3">
                    <LucideShield className="w-3.5 h-3.5 text-blue-600 fill-blue-600/20" />
                    <span>The Challenge</span>
                  </div>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {ind.challenge}
                  </p>
                </div>

                {/* Our Solution */}
                <div className="mb-8">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-50 text-slate-900 text-xs font-bold mb-3">
                    <LucideShield className="w-3.5 h-3.5 text-blue-600 fill-blue-600/20" />
                    <span>Our Solution</span>
                  </div>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {ind.solution}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-700 mb-4">
                  {ind.prompt}
                </p>
                <Link
                  to="/contact"
                  className="w-full block text-center py-2.5 px-4 rounded-full border border-blue-500 text-blue-600 text-xs font-bold hover:bg-blue-50 transition-all"
                >
                  {ind.cta}
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* 10th Card Centered Below */}
        <div className="mt-8 max-w-md mx-auto">
          {industries.slice(9, 10).map((ind, idx) => (
            <div
              key={idx}
              className="bg-white rounded-[28px] p-8 border border-slate-200/80 shadow-lg shadow-slate-100 hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 leading-snug">{ind.title}</h3>
                <p className="text-xs font-bold text-blue-600 tracking-wide uppercase mb-6 leading-normal">
                  {ind.tagline}
                </p>

                {/* The Challenge */}
                <div className="mb-6">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-50 text-slate-900 text-xs font-bold mb-3">
                    <LucideShield className="w-3.5 h-3.5 text-blue-600 fill-blue-600/20" />
                    <span>The Challenge</span>
                  </div>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {ind.challenge}
                  </p>
                </div>

                {/* Our Solution */}
                <div className="mb-8">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-50 text-slate-900 text-xs font-bold mb-3">
                    <LucideShield className="w-3.5 h-3.5 text-blue-600 fill-blue-600/20" />
                    <span>Our Solution</span>
                  </div>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {ind.solution}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-700 mb-4">
                  {ind.prompt}
                </p>
                <Link
                  to="/contact"
                  className="w-full block text-center py-2.5 px-4 rounded-full border border-blue-500 text-blue-600 text-xs font-bold hover:bg-blue-50 transition-all"
                >
                  {ind.cta}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Callout Banner: "Ready to Start? Let's Talk." */}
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



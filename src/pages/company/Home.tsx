import { useState } from "react";
import { Link } from "react-router-dom";
import heroArtwork from "../../components/assets/heroArtwork.png";
import digitalMarketingArtwork from "../../components/assets/digitalMarketing.png";
import itServicesArtwork from "../../components/assets/itServices.png";
import questionsArtwork from "../../components/assets/questions.png";
import navbarLogo from "../../components/assets/logo.jpg";
import {
  ArrowUpRight,
  CalendarCheck,
  Check,
  Clock,
  Code2,
  Cpu,
  Globe,
  Handshake,
  Layers,
  Linkedin,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  Rocket,
  ShieldCheck,
  Star,
  Target,
  TrendingUp,
  Users,
  Workflow,
  X,
} from "lucide-react";
import OrbitalIndustryGroup3D from "../../components/Home/OrbitalIndustryGroup3D";
import Logo from "../../components/Common/Logo";
import type { LucideIcon } from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";


/* ---------------------------------- data --------------------------------- */

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "IT Services", href: "#services" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Industries", href: "#industries" },
  { label: "Contact Us", href: "#contact" },
];

const STATS = [
  { value: "50+", label: "Clients Worldwide" },
  { value: "12+", label: "Service Areas" },
  { value: "100+", label: "Compliance Ready" },
];

const ASSURANCES = [
  "No obligation",
  "Response within 24 hours",
  "Trusted by businesses in India, UAE, US & Europe",
];

const INFO_CARDS = [
  {
    title: "Who We Are?",
    body: "SMANV Info Tech is a Hyderabad-based technology and digital marketing company helping businesses across India, the UAE, the US, and Europe build, scale, and grow with smart digital solutions. Founded with a mission to combine engineering excellence with marketing intelligence, we are the single partner businesses trust for both their technology backbone and their digital presence.",
    tone: "blue" as const,
  },
  {
    title: "What We Do?",
    body: "We deliver two integrated service lines, IT Services and Digital Marketing Services, giving our clients both the technology foundation and the growth engine they need, all from one team.",
    tone: "pink" as const,
  },
];

interface Step {
  number: string;
  title: string;
  body: string;
  icon: LucideIcon;
  x: number;
  y: number;
}

const STEPS: Step[] = [
  {
    number: "1",
    title: "Discovery Call",
    body: "A free 30-minute call to understand your business, your goals, and the challenges you want to solve. No pressure, no commitments.",
    icon: Target,
    x: 161,
    y: 57,
  },
  {
    number: "2",
    title: "Engineering & Scope",
    body: "Our technical team goes deeper, mapping architecture, tech stack, integrations, and a realistic timeline for your project.",
    icon: Layers,
    x: 552,
    y: 190,
  },
  {
    number: "3",
    title: "Proposal & Agreement",
    body: "A detailed proposal with deliverables, milestones, team structure, timeline, and transparent pricing. You review and confirm.",
    icon: Handshake,
    x: 221,
    y: 354,
  },
  {
    number: "4",
    title: "Kickoff & Planning",
    body: "Your dedicated project lead sets up all tools, aligns the team, and runs the first sprint planning session. Work begins.",
    icon: CalendarCheck,
    x: 561,
    y: 514,
  },
  {
    number: "5",
    title: "Build & Deliver",
    body: "Agile sprints with weekly updates and live demos. Your feedback is woven into every stage. You stay in control throughout",
    icon: Code2,
    x: 144,
    y: 696,
  },
  {
    number: "6",
    title: "Launch & Ongoing Support",
    body: "We go live together, then stay alongside you with monitoring, documentation, training, and continued support as you grow.",
    icon: Rocket,
    x: 561,
    y: 832,
  },
];

const CONNECTORS = [
  "M425 132 H690 V190",
  "M690 330 V435 H500",
  "M352 520 V583 H556",
  "M690 658 V775 H415",
  "M275 858 V905 H556",
];

interface Reason {
  title: string;
  body: string;
  icon: LucideIcon;
  tone: "navy" | "light";
}

const REASONS = [
  {
    title: "Compliance-Ready by Default",
    body: "Every solution we build is designed with security and regulatory standards in mind.",
    icon: ShieldCheck,
    tone: "navy",
  },
  {
    title: "Scalable as You Grow",
    body: "Our model is built to scale, from a 2-person startup to a 500-person enterprise.",
    icon: TrendingUp,
    tone: "light",
  },
  {
    title: "Global Expertise, Local Presence",
    body: "Hyderabad-based team serving clients in UAE, US, UK, and Europe.",
    icon: Globe,
    tone: "navy",
  },
  {
    title: "End-to-End Delivery",
    body: "From first strategy call to final launch, one team, zero handover chaos.",
    icon: Workflow,
    tone: "light",
  },
  {
    title: "Transparent & On-Time",
    body: "Clear timelines, weekly updates, and honest communication. Always.",
    icon: Clock,
    tone: "navy",
  },
] as const satisfies readonly Reason[];

/* -------------------------------- partials -------------------------------- */

function ServiceCta({ label }: { label: string }) {
  return (
    <a
      href="#contact"
      className="service-cta inline-flex items-center gap-3 rounded-full border border-border bg-background py-1.5 pr-1.5 pl-5 text-[13px] font-medium text-ink transition-colors hover:bg-soft-grey"
    >
      {label}
      <span className="grid size-7 place-items-center rounded-full bg-brand text-brand-foreground">
        <ArrowUpRight className="size-3.5" aria-hidden />
      </span>
    </a>
  );
}

function Tag({ children }: { children: string }) {
  return (
    <span className="service-tag inline-flex w-fit justify-self-start rounded-md bg-soft-blue px-2.5 py-1 text-[10px] font-semibold tracking-wide text-navy uppercase">
      {children}
    </span>
  );
}

function StepCard({ step }: { step: Step }) {
  const Icon = step.icon;
  return (
    <article className="step-card flex w-full max-w-[330px] overflow-hidden rounded-2xl bg-soft-grey shadow-[0_1px_3px_rgba(15,23,42,0.06)]">
      <div className="step-number flex w-12 shrink-0 items-center justify-center rounded-2xl bg-brand text-lg font-bold text-brand-foreground">
        {step.number}
      </div>
      <div className="p-5 text-left">
        <h3 className="step-title flex items-center gap-2 text-[13px] font-bold text-ink">
          <Icon className="size-3.5 shrink-0 text-ink" aria-hidden />
          {step.title}
        </h3>
        <p className="step-body mt-2 text-[11.5px] leading-[1.65] text-muted-foreground">{step.body}</p>
      </div>
    </article>
  );
}

function Connectors() {
  return (
    <svg
      viewBox="0 0 986 1010"
      className="pointer-events-none absolute inset-0 h-full w-full"
      fill="none"
      aria-hidden
    >
      <defs>
        <marker
          id="process-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M0 0 L10 5 L0 10 z" fill="var(--brand)" />
        </marker>
      </defs>
      {CONNECTORS.map((d) => (
        <path
          key={d}
          d={d}
          stroke="var(--brand)"
          strokeWidth="1.5"
          strokeDasharray="7 7"
          markerEnd="url(#process-arrow)"
        />
      ))}
    </svg>
  );
}

function ReasonCard({ reason }: { reason: Reason }) {
  const Icon = reason.icon;
  const isNavy = reason.tone === "navy";
  return (
    <article
      className={`reason-card flex h-full flex-col justify-end rounded-2xl p-6 ${
        isNavy ? "bg-navy text-navy-foreground" : "bg-soft-grey text-ink"
      }`}
    >
      <Icon
        className={`mb-8 size-9 ${isNavy ? "text-navy-foreground" : "text-brand"}`}
        aria-hidden
      />
      <h3 className="text-[14px] leading-snug font-bold">{reason.title}</h3>
      <p
        className={`mt-3 text-[12px] leading-[1.65] ${isNavy ? "text-navy-foreground/80" : "text-muted-foreground"}`}
      >
        {reason.body}
      </p>
    </article>
  );
}

/* ---------------------------------- page ---------------------------------- */

export function Home() {
  const [open, setOpen] = useState(false);

  return (
    <main className="min-h-screen bg-background">
      {/* Navbar */}
      <header className="absolute inset-x-0 top-0 z-30">
        <nav
          aria-label="Main"
          className="mx-auto grid max-w-[1400px] grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-6 py-6 lg:px-10"
        >
          <a href="#home" className="flex min-w-0 items-center gap-2">
            <img
              src={navbarLogo}
              alt="SMANV IT logo"
              className="h-10 w-auto rounded-md object-contain"
            />
          </a>

          <ul className="hidden items-center gap-9 lg:flex">
            {NAV_LINKS.map((link, i) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className={
                    i === 0
                      ? "relative pb-1.5 text-sm font-medium text-brand-light after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-brand-light"
                      : "pb-1.5 text-sm font-medium text-hero-foreground/80 transition-colors hover:text-hero-foreground"
                  }
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3 lg:col-start-3">
            <a
              href="#contact"
              className="hidden rounded-full bg-white px-7 py-3 text-sm font-medium text-slate-900 shadow-sm transition-colors hover:bg-slate-100 sm:inline-flex"
            >
              Talk To Us
            </a>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="inline-flex size-10 items-center justify-center rounded-full border border-hero-foreground/20 text-hero-foreground lg:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>

        {open && (
          <ul className="mx-6 mb-4 space-y-1 rounded-2xl bg-hero/95 p-4 ring-1 ring-hero-foreground/10 lg:hidden">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-hero-foreground/85 hover:bg-hero-foreground/10"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </header>

      {/* Hero */}
      <section id="home" className="hero-surface relative overflow-hidden text-hero-foreground">
        <div className="mx-auto max-w-[1400px] px-6 pt-32 pb-10 lg:px-10 lg:pt-36">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="hero-rise">
              <span className="hero-pill inline-flex rounded-full border border-hero-foreground/25 px-4 py-1.5 text-[11px] font-medium text-hero-foreground/85">
                Technology + Marketing - All Under One Roof
              </span>

              <h1 className="hero-title mt-8 text-5xl leading-[1.12] font-bold tracking-tight sm:text-6xl lg:text-[3.65rem]">
                Your End-to-End
                <br />
                <span className="text-brand-light">IT Partner</span> for
                <br />
                Global Business
                <br />
                Growth
              </h1>

              <p className="hero-copy mt-7 max-w-md text-[15px] leading-relaxed text-hero-foreground/75">
                From Web &amp; App Development to AI Solutions, Digital Marketing and Compliance. We
                Deliver It All.
              </p>

              <div className="hero-actions mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  className="rounded-full bg-white px-7 py-3.5 text-sm font-medium text-slate-900 transition-colors hover:bg-slate-100"
                >
                  Book a Free Consultation
                </a>
                <a
                  href="#services"
                  className="rounded-full border border-brand-light px-7 py-3.5 text-sm font-medium text-brand-light transition-colors hover:bg-brand-light/10"
                >
                  Explore Our Services
                </a>
              </div>
            </div>

            <div className="relative flex justify-center lg:justify-end">
              <div
                aria-hidden
                className="hero-art-glow absolute top-1/2 left-1/2 size-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,oklch(0.55_0.22_300/0.55)_0%,transparent_70%)] blur-2xl"
              />
              <img
                src={heroArtwork}
                alt="Abstract translucent 3D loop artwork"
                className="hero-art-float relative w-[85%] max-w-[540px] drop-shadow-[0_25px_60px_rgba(120,90,255,0.35)]"
              />
            </div>
          </div>

          <dl className="hero-stats mt-14 grid gap-10 sm:grid-cols-3">
            {STATS.map((stat) => (
              <div key={stat.label} className="hero-stat">
                <dt className="stat-gradient text-5xl font-extrabold tracking-tight lg:text-6xl">
                  {stat.value}
                </dt>
                <dd className="mt-2 text-sm text-hero-foreground/85">{stat.label}</dd>
              </div>
            ))}
          </dl>

          <ul className="hero-assurances mt-12 grid gap-4 border-t border-hero-foreground/10 pt-6 sm:grid-cols-3">
            {ASSURANCES.map((item) => (
              <li key={item} className="hero-assurance flex items-center gap-2 text-xs text-hero-foreground/70">
                <Check className="size-3.5 shrink-0 text-emerald-400" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="fixed top-1/2 right-4 z-20 hidden -translate-y-1/2 flex-col gap-3 lg:flex">
          <a
            href="#contact"
            aria-label="Chat on WhatsApp"
            className="grid size-9 place-items-center rounded-full bg-emerald-500 text-white"
          >
            <MessageCircle className="size-4" />
          </a>
          <a
            href="#contact"
            aria-label="LinkedIn"
            className="grid size-9 place-items-center rounded-full bg-brand text-white"
          >
            <Linkedin className="size-4" />
          </a>
        </div>
      </section>

      {/* Know Us Better */}
      <section id="about" className="bg-background py-20">
        <div className="mx-auto max-w-[1180px] px-6">
          <h2 className="about-title text-center text-3xl font-bold tracking-tight text-ink">Know Us Better</h2>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {INFO_CARDS.map((card) => (
              <article
                key={card.title}
                className={`about-card rounded-[26px] p-8 ${card.tone === "blue" ? "bg-soft-blue" : "bg-soft-pink"}`}
              >
                <h3 className="text-lg font-bold text-ink">{card.title}</h3>
                <p className="mt-4 text-[13.5px] leading-[1.75] text-ink/80">{card.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-background py-16">
        <div className="mx-auto max-w-[1180px] px-6">
          <h2 className="services-title text-center text-3xl font-bold tracking-tight text-ink">Our Services</h2>

          <div className="mt-10 grid gap-10 md:grid-cols-2">
            <h3 className="services-intro-title text-[22px] leading-snug font-semibold text-ink">
              Two Powerful Service Lines.
              <br />
              One Trusted Partner.
            </h3>
            <p className="services-intro-copy text-[15px] leading-relaxed text-muted-foreground">
              Whether you need a website built, an AI product developed, or a full digital marketing
              campaign run, we have the team and the track record to deliver it.
            </p>
          </div>

          <div className="mt-8 grid items-start gap-6 md:grid-cols-2">
            <div className="grid gap-6">
              <article className="service-card service-card--info rounded-2xl bg-soft-grey p-8">
                <h4 className="text-[15px] leading-snug font-bold text-ink">
                  From Code to Cloud.
                  <br />
                  We Build What Your Business Needs.
                </h4>
                <p className="mt-4 text-[13px] leading-relaxed text-muted-foreground">
                  Web &amp; app development, AI/ML, cloud hosting, cybersecurity, BPO, GCC setup and
                  more.
                </p>
                <div className="mt-6">
                  <ServiceCta label="Explore IT Services" />
                </div>
              </article>

              <article className="service-card service-card--media grid rounded-2xl bg-soft-grey p-8">
                <Tag>IT Services</Tag>
                <img
                  src={itServicesArtwork}
                  alt="Isometric illustration of firmware development on a laptop"
                  className="mx-auto mt-8 w-full max-w-[320px] self-center"
                  loading="lazy"
                />
              </article>
            </div>

            <div className="grid gap-6">
              <article className="service-card service-card--media grid rounded-2xl bg-soft-grey p-8">
                <Tag>Digital Marketing Services</Tag>
                <img
                  src={digitalMarketingArtwork}
                  alt="Isometric illustration of digital marketing channels"
                  className="mx-auto mt-8 w-full max-w-[320px] self-center"
                  loading="lazy"
                />
              </article>

              <article className="service-card service-card--info rounded-2xl bg-soft-grey p-8">
                <h4 className="text-[15px] leading-snug font-bold text-ink">
                  Grow Your Brand. Reach More Customers.
                  <br />
                  Drive Real Results
                </h4>
                <p className="mt-4 text-[13px] leading-relaxed text-muted-foreground">
                  SEO, paid ads, social media, content marketing, email, branding and performance
                  campaigns.
                </p>
                <div className="mt-6">
                  <ServiceCta label="Explore Marketing Services" />
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="capabilities" className="bg-background py-20">
        <div className="mx-auto max-w-[1000px] px-6 text-center">
          <h2 className="process-title text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            How We Work With You
          </h2>
          <p className="process-subtitle mx-auto mt-4 max-w-lg text-[13.5px] leading-relaxed text-muted-foreground">
            From the first call to final delivery, here is exactly what happens when you partner
            with SMANV.
          </p>

          <ol className="mt-12 flex flex-col items-center gap-6 lg:hidden">
            {STEPS.map((step) => (
              <li key={step.number} className="w-full max-w-[330px]">
                <StepCard step={step} />
              </li>
            ))}
          </ol>

          <div className="relative mx-auto mt-10 hidden h-[1010px] w-[986px] lg:block">
            <Connectors />
            {STEPS.map((step) => (
              <div
                key={step.number}
                className="absolute w-[272px]"
                style={{ left: `${step.x}px`, top: `${step.y}px` }}
              >
                <StepCard step={step} />
              </div>
            ))}
          </div>

          <div className="mt-12">
            <a
              href="#contact"
              className="inline-flex rounded-full bg-brand px-6 py-2.5 text-[13px] font-medium text-brand-foreground transition-opacity hover:opacity-90"
            >
              Start Your Project
            </a>
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section id="industries" className="bg-background py-20">
        <div className="mx-auto max-w-[1180px] px-6">
          <h2 className="reasons-title text-center text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Why Businesses Choose SMANV
          </h2>
          <p className="reasons-subtitle mt-4 text-center text-[13.5px] leading-relaxed text-muted-foreground">
            We&apos;re more than a vendor
            <br />
            We&apos;re the team that grows with you.
          </p>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <ReasonCard reason={REASONS[0]} />
            <ReasonCard reason={REASONS[1]} />
            <ReasonCard reason={REASONS[2]} />
            <div className="reason-illustration row-span-2 grid place-items-center rounded-2xl bg-soft-grey p-6">
              <img
                src={questionsArtwork}
                alt="Illustration of a person leaning on a large question mark"
                className="w-full max-w-[160px]"
                loading="lazy"
              />
            </div>
            <ReasonCard reason={REASONS[3]} />
            <ReasonCard reason={REASONS[4]} />
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1180px] px-6">
          <div className="rounded-[2rem] border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-8 shadow-sm sm:p-10">
            <div className="flex flex-col items-center text-center">
              <span className="inline-flex items-center rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-blue-600">
                Industries We Serve
              </span>
              <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                We Know Your Industry
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                From healthcare to logistics, retail to finance, we build tailored digital experiences that fit how your business actually operates.
              </p>
            </div>

            <div className="mt-10">
              <OrbitalIndustryGroup3D />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-[1180px] px-6">
          <div className="flex flex-col items-center text-center">
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
              Insights
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              What's New at SMANV
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Recent projects, partnerships, and updates from the team.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              {
                title: "We Built an AI-Powered Platform for a UAE-Based Client",
                text: "A full-stack solution with automation and intelligent recommendations delivered in 10 weeks.",
                icon: Cpu,
              },
              {
                title: "SMANV Partners with Macaw for Integrated Tech + Interior Solutions",
                text: "A strategic partnership to support premium clients with both technology and design.",
                icon: Users,
              },
              {
                title: "SMANV Strengthens Its Marketing Team with New Growth Lead Hire",
                text: "Expanding capabilities in growth strategy, brand marketing, and client success.",
                icon: Rocket,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex flex-col rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-[1180px] gap-10 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <span className="inline-flex items-center rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-blue-600">
              Testimonials
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Trusted by industry experts worldwide!
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Our clients' stories highlight the passion and expertise in every project.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {[
              {
                quote: "SMANV handled our GCC setup in Hyderabad end-to-end and delivered in under 90 days.",
                name: "Arjun Mehta",
                title: "CTO, FinTech Startup | UAE",
              },
              {
                quote: "Their cybersecurity audit caught critical gaps our previous vendor missed.",
                name: "Sarah Okonkwo",
                title: "CISO, Logistics Firm | UK",
              },
            ].map((item) => (
              <div key={item.name} className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
                <div className="flex items-center gap-1 text-sm font-semibold text-amber-500">
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">“{item.quote}”</p>
                <div className="mt-5">
                  <p className="text-sm font-semibold text-slate-900">{item.name}</p>
                  <p className="text-xs text-slate-500">{item.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-[1180px] px-6">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-sm sm:p-14">
            <div className="flex flex-col items-center text-center lg:flex-row lg:items-center lg:justify-between lg:text-left">
              <div className="max-w-2xl">
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  Ready to Start? Let's Talk.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                  Whether you have a project ready to go or just an idea, our team will help you figure out the right next step. Free, fast, and no strings attached.
                </p>
              </div>
              <a
                href="#contact"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 lg:mt-0"
              >
                Book a Free Consultation
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="mx-auto mb-8 max-w-[1180px] px-6">
        <div className="relative overflow-hidden rounded-3xl bg-[#0A0D14] p-10 text-white sm:p-14">
          <div className="relative z-10 mb-16 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
            <div className="flex flex-col gap-4 lg:col-span-1">
              <div className="flex items-center">
                <Logo height={40} />
              </div>
              <p className="text-xs leading-relaxed text-gray-400">
                Technology + Marketing. <br />
                All Under One Roof.
              </p>
            </div>

            <div>
              <h4 className="mb-4 text-xs font-extrabold uppercase tracking-wider text-white">COMPANY</h4>
              <ul className="flex flex-col gap-2.5 text-xs text-gray-400">
                <li><Link to="/about" className="transition-colors hover:text-white">About Us</Link></li>
                <li><Link to="/it-services" className="transition-colors hover:text-white">IT Services</Link></li>
                <li><Link to="/capabilities" className="transition-colors hover:text-white">Capabilities</Link></li>
                <li><Link to="/industries" className="transition-colors hover:text-white">Industries</Link></li>
                <li><Link to="/capabilities" className="transition-colors hover:text-white">Our Work</Link></li>
                <li><Link to="/about" className="transition-colors hover:text-white">Insights</Link></li>
                <li><Link to="/contact" className="transition-colors hover:text-white">Contact Us</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-xs font-extrabold uppercase tracking-wider text-white">SERVICES</h4>
              <ul className="flex flex-col gap-2.5 text-xs text-gray-400">
                <li><Link to="/it-services" className="transition-colors hover:text-white">Web & App Development</Link></li>
                <li><Link to="/it-services" className="transition-colors hover:text-white">AI / ML Solutions</Link></li>
                <li><Link to="/it-services" className="transition-colors hover:text-white">Digital Marketing</Link></li>
                <li><Link to="/it-services" className="transition-colors hover:text-white">Cybersecurity</Link></li>
                <li><Link to="/it-services" className="transition-colors hover:text-white">BPO / KPO</Link></li>
                <li><Link to="/it-services" className="transition-colors hover:text-white">GCC Setup</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-xs font-extrabold uppercase tracking-wider text-white">RESOURCES</h4>
              <ul className="flex flex-col gap-2.5 text-xs text-gray-400">
                <li><Link to="/about" className="transition-colors hover:text-white">Insights / Blog</Link></li>
                <li><Link to="/it-services" className="transition-colors hover:text-white">Case Studies</Link></li>
                <li><Link to="/company" className="transition-colors hover:text-white">FAQs</Link></li>
                <li><Link to="/privacy-policy" className="transition-colors hover:text-white">Privacy Policy</Link></li>
                <li><Link to="/privacy-policy" className="transition-colors hover:text-white">Terms of Service</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-xs font-extrabold uppercase tracking-wider text-white">CONNECT</h4>
              <div className="mb-6 flex flex-col gap-3 text-xs text-gray-400">
                <a href="mailto:Admin@smanvit.com" className="flex items-center gap-2 transition-colors hover:text-white">
                  <Mail className="h-4 w-4 text-blue-400" />
                  <span>Admin@smanvit.com</span>
                </a>
                <a href="tel:7989629202" className="flex items-center gap-2 transition-colors hover:text-white">
                  <Phone className="h-4 w-4 text-blue-400" />
                  <span>79896 29202</span>
                </a>
              </div>

              <div className="flex items-center gap-3">
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition-all hover:bg-blue-600">
                  <FaFacebookF className="h-3.5 w-3.5" />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition-all hover:bg-pink-600">
                  <FaInstagram className="h-3.5 w-3.5" />
                </a>
                <a href="https://wa.me/917989692202" target="_blank" rel="noreferrer" className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition-all hover:bg-emerald-500">
                  <FaWhatsapp className="h-3.5 w-3.5" />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition-all hover:bg-blue-700">
                  <FaLinkedinIn className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="pointer-events-none absolute bottom-10 left-1/2 -translate-x-1/2 text-[120px] font-black tracking-widest text-white/5 select-none sm:text-[180px]">
            SMANV
          </div>

          <div className="relative z-10 border-t border-white/10 pt-8 text-center text-xs text-gray-500">
            © 2026 SMANV Info Tech Pvt. Ltd. All rights reserved. | <Link to="/privacy-policy" className="hover:text-gray-300">Privacy Policy</Link> | <Link to="/privacy-policy" className="hover:text-gray-300">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default Home;

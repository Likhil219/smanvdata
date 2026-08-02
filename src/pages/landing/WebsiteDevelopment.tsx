import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { useForm } from 'react-hook-form';
import emailjs from '@emailjs/browser';
import Logo from '../../components/Common/Logo';
import Hero3DAnimation from '../../components/ui/Hero3DAnimation';

// Data imports
import { services } from '../../data/services';
import { features } from '../../data/features';
import { projects, projectCategories } from '../../data/projects';
import { faqs } from '../../data/faqs';
import { navLinks } from '../../data/site';

// Icons
import {
  HiStar,
  HiPhone,
  HiChatBubbleLeftRight,
  HiDevicePhoneMobile,
  HiMagnifyingGlass,
  HiClock,
  HiShieldCheck,
  HiArrowRight,
  HiCheckCircle,
  HiChevronDown,
  HiSparkles,
  HiEnvelope,
  HiMapPin,
  HiBars3,
  HiXMark,
} from 'react-icons/hi2';
import { FaWhatsapp, FaLinkedinIn, FaInstagram, FaFacebookF } from 'react-icons/fa6';

// Industry assets
import heroImg from '../../components/assets/industries-hero.png';
import frame1 from '../../components/assets/healthcare.jpg';
import frame2 from '../../components/assets/hospitality.jpg';
import frame3 from '../../components/assets/finance.jpg';
import frame4 from '../../components/assets/education.jpg';
import frame5 from '../../components/assets/manufacturing.jpg';
import frame6 from '../../components/assets/ecommerce.jpg';
import frame7 from '../../components/assets/corporate.jpg';
import frame8 from '../../components/assets/realestate.jpg';
import frame9 from '../../components/assets/logistics.jpg';

// Helper trigger for contact popup
export const triggerContactPopup = () => {
  window.dispatchEvent(new CustomEvent('trigger-contact-popup'));
};

// Reusable Section Wrappers
function Section({ id, children, className = '', containerClassName = '' }: { id?: string; children: React.ReactNode; className?: string; containerClassName?: string }) {
  return (
    <section id={id} className={`relative py-12 sm:py-16 lg:py-20 ${className}`}>
      <div className={`container-px ${containerClassName}`}>{children}</div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, description, align = 'center', className = '' }: { eyebrow?: string; title: React.ReactNode; description?: React.ReactNode; align?: 'left' | 'center'; className?: string }) {
  const alignClass = align === 'center' ? 'mx-auto text-center items-center' : 'items-start text-left';
  return (
    <div className={`flex w-full max-w-2xl flex-col ${alignClass} ${className}`}>
      {eyebrow && (
        <motion.span
          className="eyebrow"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          {eyebrow}
        </motion.span>
      )}
      <motion.h2
        className="mt-4 text-2xl font-bold leading-tight sm:text-3xl lg:text-[2.75rem]"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.55, delay: 0.05 }}
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          className="mt-4 text-base leading-relaxed text-ink-500 sm:text-lg"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, delay: 0.12 }}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}

// Reusable Button
function Button({ variant = 'primary', size = 'md', leftIcon, rightIcon, children, className = '', to, href, onClick, type = 'button', disabled }: {
  variant?: 'primary' | 'secondary' | 'white' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  to?: string;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}) {
  const variants = {
    primary: 'bg-primary-600 text-white shadow-soft hover:bg-primary-700 hover:shadow-lift active:scale-[0.98]',
    secondary: 'bg-ink-900 text-white shadow-soft hover:bg-ink-800 hover:shadow-lift active:scale-[0.98]',
    white: 'bg-white text-primary-700 shadow-soft hover:bg-primary-50 hover:shadow-lift active:scale-[0.98]',
    outline: 'border border-ink-200 bg-white text-ink-800 hover:border-primary-300 hover:text-primary-700 hover:bg-primary-50/50 active:scale-[0.98]',
    ghost: 'text-ink-700 hover:text-primary-700 hover:bg-primary-50 active:scale-[0.98]',
  };
  const sizes = {
    sm: 'h-9 min-h-[44px] px-4 text-sm gap-1.5',
    md: 'h-11 min-h-[44px] px-5 text-sm gap-2',
    lg: 'h-13 min-h-[44px] px-7 text-base gap-2.5 py-3.5',
  };
  const base = 'group relative inline-flex items-center justify-center rounded-full font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none overflow-hidden';
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  const content = (
    <>
      {leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>}
      <span>{children}</span>
      {rightIcon && <span className="inline-flex shrink-0 transition-transform duration-300 group-hover:translate-x-0.5">{rightIcon}</span>}
    </>
  );

  if (to) return <Link to={to} className={classes}>{content}</Link>;
  if (href) return <a href={href} className={classes}>{content}</a>;
  return <button type={type} onClick={onClick} disabled={disabled} className={classes}>{content}</button>;
}

// ---------------- NAVBAR ----------------
function LandingNavbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/website-development-services';

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <motion.header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-white/15 via-white/10 to-white/15 backdrop-blur-3xl backdrop-saturate-200 border-b border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.08)]">
        <nav className="container-px flex h-16 items-center justify-between lg:h-20" aria-label="Primary">
          <Logo />

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={isHome ? link.href : `/website-development-services${link.href}`}
                  className="relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 text-ink-600 hover:text-primary-700 hover:bg-primary-50"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden lg:block">
            <Button href="tel:+917989692202" size="md" leftIcon={<HiPhone className="h-4 w-4" />}>
              Call Us +917989692202
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid h-11 w-11 min-h-[44px] min-w-[44px] place-items-center rounded-xl border border-ink-200 bg-white/80 text-ink-800 backdrop-blur transition hover:bg-primary-50 lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            <AnimatePresence mode="wait" initial={false}>
              {open ? (
                <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <HiXMark className="h-5 w-5" />
                </motion.span>
              ) : (
                <motion.span key="bars" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <HiBars3 className="h-5 w-5" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-40 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-ink-900/40 backdrop-blur-sm" onClick={() => setOpen(false)} />
            <motion.div
              className="absolute inset-x-0 top-0 origin-top bg-white pt-20 pb-8 shadow-lift overflow-y-auto max-h-screen"
              initial={{ y: '-100%' }}
              animate={{ y: 0 }}
              exit={{ y: '-100%' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="container-px">
                <ul className="flex flex-col gap-1">
                  {navLinks.map((link, i) => (
                    <motion.li key={link.href} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 + i * 0.06 }}>
                      <a
                        href={isHome ? link.href : `/website-development-services${link.href}`}
                        onClick={() => setOpen(false)}
                        className="flex items-center justify-between rounded-2xl px-4 py-3.5 text-lg font-semibold text-ink-800 transition hover:bg-primary-50 hover:text-primary-700"
                      >
                        {link.label}
                        <HiArrowRight className="h-4 w-4 text-ink-300" />
                      </a>
                    </motion.li>
                  ))}
                </ul>
                <div className="mt-6">
                  <Button href="tel:+917989692202" size="lg" className="w-full" leftIcon={<HiPhone className="h-5 w-5" />} onClick={() => setOpen(false)}>
                    Call Us
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ---------------- HERO ----------------
const highlightBadges = [
  { title: 'Free Consultation', desc: 'Expert strategic blueprint & planning session.', icon: HiChatBubbleLeftRight, gradient: 'from-[#6C63FF]/10 to-indigo-500/10 border-[#6C63FF]/30 text-[#00E5FF]', dotColor: 'bg-[#6C63FF]' },
  { title: 'Mobile-Friendly', desc: '100% pixel-perfect responsive layout on all devices.', icon: HiDevicePhoneMobile, gradient: 'from-purple-500/10 to-pink-500/10 border-purple-500/30 text-purple-400', dotColor: 'bg-purple-500' },
  { title: 'SEO Ready', desc: 'Optimized standard structure to rank fast on Google.', icon: HiMagnifyingGlass, gradient: 'from-amber-500/10 to-orange-500/10 border-amber-500/30 text-amber-400', dotColor: 'bg-amber-500' },
  { title: 'Fast 7-Day Delivery', desc: 'Rapid development and launch in just one week.', icon: HiClock, gradient: 'from-emerald-500/10 to-teal-500/10 border-emerald-500/30 text-emerald-400', dotColor: 'bg-emerald-500' },
  { title: '30 Days Free Support', desc: 'Post-launch maintenance, security, and content updates.', icon: HiShieldCheck, gradient: 'from-rose-500/10 to-red-500/10 border-rose-500/30 text-rose-400', dotColor: 'bg-rose-500' },
];

function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yRight = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const yLeft = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  return (
    <section id="home" ref={ref} className="relative overflow-hidden pt-20 pb-12 sm:pt-24 sm:pb-16 lg:pt-32 lg:pb-24 bg-[#050816]">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid opacity-30 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
        <div className="absolute -top-24 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-[#6C63FF]/20 blur-3xl" />
        <div className="absolute top-40 -right-20 h-72 w-72 rounded-full bg-[#00E5FF]/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-purple-500/10 blur-3xl" />
      </div>

      <div className="container-px grid items-start gap-12 lg:items-start lg:grid-cols-12">
        <motion.div style={isMobile ? {} : { y: yLeft, opacity }} className="relative z-10 w-full min-w-0 lg:col-span-6 flex flex-col items-start">
          <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="inline-flex items-center gap-1.5 rounded-full border border-[#6C63FF]/30 bg-[#6C63FF]/10 backdrop-blur-sm px-3 py-1 text-xs font-semibold text-white shadow-lg shadow-[#6C63FF]/20">
            <span className="flex items-center gap-0.5 text-[#00E5FF]">
              {[...Array(5)].map((_, i) => <HiStar key={i} className="h-4 w-4 fill-current" />)}
            </span>
            <span className="text-gray-200">4.9/5 Google Rating (150+ Websites Delivered)</span>
          </motion.div>

          <motion.h1 className="mt-4 font-extrabold tracking-tight text-white leading-tight" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.08 }}>
            Get a Professional Business Website in <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6C63FF] to-[#00E5FF]">7 Days</span> – Starting at <span className="line-through text-gray-500 font-normal text-[0.7em] mr-2">₹22,000</span><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6C63FF] to-[#00E5FF]">₹9,999</span>
          </motion.h1>

          <div className="mt-5 grid grid-cols-2 gap-2 max-w-lg w-full">
            {highlightBadges.map((badge, idx) => {
              const Icon = badge.icon;
              const isLast = idx === highlightBadges.length - 1;
              return (
                <motion.div key={badge.title} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 + idx * 0.05 }} className={`flex items-center gap-2 px-2.5 py-1.5 rounded-xl border bg-gradient-to-r ${badge.gradient} backdrop-blur-sm shadow-sm transition-all duration-300 hover:shadow-md hover:scale-[1.02] ${isLast ? 'col-span-2' : ''}`}>
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#050816]/80 backdrop-blur-sm shadow-lg border border-[#6C63FF]/20 text-current">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-[11px] sm:text-xs font-extrabold text-white tracking-tight truncate">{badge.title}</h4>
                  </div>
                  <span className={`inline-block h-1 w-1 rounded-full ${badge.dotColor} animate-pulse shrink-0`} />
                </motion.div>
              );
            })}
          </div>

          <motion.div className="mt-6 flex flex-col gap-3 w-full sm:w-auto sm:flex-row sm:items-center" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.24 }}>
            <button onClick={() => triggerContactPopup()} className="inline-flex h-14 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#6C63FF] to-[#00E5FF] px-8 text-base font-bold text-white shadow-lg shadow-[#6C63FF]/30 hover:shadow-[#6C63FF]/50 transition duration-200 text-center cursor-pointer">
              Get Free Quote
            </button>
            <a href="tel:+917989692202" className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-[#6C63FF]/30 bg-[#050816]/80 backdrop-blur-sm px-4 text-xs font-bold text-white shadow-lg hover:bg-[#6C63FF]/20 transition duration-200 text-center">
              <HiPhone className="h-4 w-4 text-[#00E5FF]" /> Call Now
            </a>
            <a href="https://wa.me/917989692202?text=Hi%20SMANV%20IT,%20I'm%20interested%20in%20a%20professional%20business%20website%20starting%20at%20%E2%82%B99,999." target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 px-4 text-xs font-bold text-white shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 transition duration-200 text-center">
              <FaWhatsapp className="h-4 w-4 text-white" /> WhatsApp Now
            </a>
          </motion.div>
        </motion.div>

        <motion.div style={isMobile ? {} : { y: yRight }} className="relative z-10 w-full min-w-0 lg:col-span-6 lg:ml-auto lg:mt-0 lg:pt-0" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.2 }}>
          <Hero3DAnimation />
        </motion.div>
      </div>
    </section>
  );
}

// ---------------- SERVICES ----------------
function ServicesSection() {
  return (
    <Section id="services" className="bg-ink-50/60">
      <SectionHeading eyebrow="What we do" title={<>Services built to <span className="text-gradient">grow your business</span></>} description="Four focused offerings that cover the full lifecycle of a modern website — from first sketch to ongoing care." />
      <div className="mt-12 flex flex-col gap-12 sm:mt-16 sm:gap-16 lg:gap-24">
        {services.map((service, i) => {
          const reversed = i % 2 === 1;
          const Icon = service.icon;
          return (
            <div key={service.id} className="grid items-center gap-6 lg:gap-8 lg:grid-cols-2 lg:gap-16">
              <motion.div initial={{ opacity: 0, x: reversed ? 40 : -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6 }} className={reversed ? 'lg:order-2' : ''}>
                <div className="flex items-center gap-3">
                  <span className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${service.accent} text-white shadow-soft`}>
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="text-sm font-semibold uppercase tracking-wider text-primary-600">Service {String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="mt-4 text-xl font-bold sm:text-2xl lg:text-3xl">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-500 sm:text-base lg:text-lg">{service.description}</p>
                <ul className="mt-5 grid grid-cols-1 gap-2 sm:mt-6 sm:grid-cols-2">
                  {service.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-sm font-medium text-ink-700">
                      <HiCheckCircle className="h-5 w-5 shrink-0 text-primary-600" />
                      {h}
                    </li>
                  ))}
                </ul>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: reversed ? -40 : 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6, delay: 0.1 }} className={reversed ? 'lg:order-1' : ''}>
                <div className="relative aspect-video w-full overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-card sm:aspect-[4/3] group hover:shadow-xl transition-shadow duration-300">
                  <img src={service.image} alt={service.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.accent} opacity-10 group-hover:opacity-15 transition-opacity duration-300`} />
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
      <div className="mt-16 text-center">
        <Button href="#contact" size="lg" rightIcon={<HiArrowRight className="h-5 w-5" />}>Start your project</Button>
      </div>
    </Section>
  );
}

// ---------------- FEATURES ----------------
function FeaturesSection() {
  return (
    <Section id="features">
      <SectionHeading eyebrow="Everything included" title={<>What every website <span className="text-gradient">includes</span></>} description="No hidden add-ons. Every project ships with these essentials baked in — so your site is fast, secure, and ready to grow from day one." />
      <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {features.map((feature, i) => {
          const Icon = feature.icon;
          return (
            <motion.article key={feature.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.5, delay: (i % 4) * 0.08 }} whileHover={{ y: -6 }} className="group relative overflow-hidden rounded-2xl border border-primary-100 bg-white p-6 shadow-soft transition-all duration-300 hover:border-primary-300 hover:shadow-glow">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-600 transition-all duration-300 group-hover:scale-110 group-hover:bg-primary-600 group-hover:text-white">
                <Icon className="h-6 w-6 transition-transform duration-300 group-hover:rotate-6" />
              </span>
              <h3 className="mt-4 text-base font-semibold text-ink-900">{feature.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-500">{feature.description}</p>
            </motion.article>
          );
        })}
      </div>
    </Section>
  );
}

// ---------------- INDUSTRIES ----------------
type IndustryItem = { label: string; image: string; };
const industryItems: IndustryItem[] = [
  { label: "Healthcare", image: frame1 },
  { label: "Hospitality", image: frame2 },
  { label: "Finance", image: frame3 },
  { label: "Education", image: frame4 },
  { label: "Manufacturing", image: frame5 },
  { label: "E-Commerce", image: frame6 },
  { label: "Corporate", image: frame7 },
  { label: "Real Estate", image: frame8 },
  { label: "Logistics", image: frame9 },
];

function IndustriesSection() {
  const positions: Record<string, { top: string; left: string }> = {
    Hospitality: { top: "6%", left: "48%" },
    Healthcare: { top: "15%", left: "26%" },
    Finance: { top: "16%", left: "70%" },
    Education: { top: "40%", left: "17%" },
    Manufacturing: { top: "42%", left: "80%" },
    "E-Commerce": { top: "60%", left: "19%" },
    Corporate: { top: "62%", left: "76%" },
    "Real Estate": { top: "82%", left: "32%" },
    Logistics: { top: "84%", left: "55%" },
  };

  return (
    <section id="industries" className="min-h-screen bg-slate-50 px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">Industries We Serve</h2>
          <p className="mx-auto mt-3 max-w-xl text-[13px] md:text-sm text-slate-600 leading-relaxed">
            We create websites tailored to the specific needs of your business across key industries.
          </p>
        </div>

        <div className="relative mx-auto mt-10 hidden lg:block" style={{ height: 620 }}>
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 animate-illustration-float">
            <img src={heroImg} alt="Business collaboration" className="h-[360px] w-[360px] object-contain" />
          </div>
          {industryItems.map((item) => (
            <div key={item.label} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ top: positions[item.label].top, left: positions[item.label].left }}>
              <div className="group inline-flex items-center gap-3 rounded-full border border-blue-300 bg-white pl-1.5 pr-6 py-1.5 shadow-sm hover:border-blue-500 hover:shadow-md transition-all cursor-pointer">
                <span className="h-10 w-10 overflow-hidden rounded-full border border-blue-200 flex-shrink-0">
                  <img src={item.image} alt={item.label} className="h-full w-full object-cover" />
                </span>
                <span className="text-[13px] font-medium text-slate-800">{item.label}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 lg:hidden">
          <img src={heroImg} alt="Business collaboration" className="mx-auto h-56 w-56 object-contain" />
          <div className="mt-6 flex flex-col items-stretch gap-3 max-w-xs mx-auto">
            {industryItems.map((item) => (
              <div key={item.label} className="group inline-flex items-center gap-3 rounded-full border border-blue-300 bg-white pl-1.5 pr-6 py-1.5 shadow-sm">
                <span className="h-10 w-10 overflow-hidden rounded-full border border-blue-200 flex-shrink-0">
                  <img src={item.image} alt={item.label} className="h-full w-full object-cover" />
                </span>
                <span className="text-[13px] font-medium text-slate-800">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mt-12 text-center">
          <button onClick={() => triggerContactPopup()} className="inline-flex h-14 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#6C63FF] to-[#00E5FF] px-8 text-base font-bold text-white shadow-lg hover:shadow-xl transition cursor-pointer">
            Request a Proposal
          </button>
        </motion.div>
      </div>
    </section>
  );
}

// ---------------- PROCESS ----------------
const processStepsList = [
  { n: "1", title: "Requirement Discussion", desc: "We understand your business goals, audience, and website requirements." },
  { n: "2", title: "Planning & Design", desc: "Our designers create a modern layout based on your brand and project goals." },
  { n: "3", title: "Development", desc: "Our developers build a responsive, fast, and SEO-ready website." },
  { n: "4", title: "Testing & Launch", desc: "We thoroughly test your website across key devices before making it live." },
];

function ProcessSection() {
  return (
    <section id="process" className="min-h-screen bg-slate-50 px-6 py-14">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <h2 className="text-[22px] md:text-[26px] font-extrabold tracking-tight text-slate-900">Our Website Development Process</h2>
          <p className="mx-auto mt-2 max-w-md text-[13px] text-slate-600 leading-relaxed">A clear four-step process keeps your project focused from discussion to launch.</p>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {processStepsList.map((step) => (
            <div key={step.n} className="group rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-100 hover:ring-indigo-300 hover:shadow-md transition-all">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-xs font-semibold text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                {step.n}
              </span>
              <h3 className="mt-4 text-[15px] font-bold text-slate-900">{step.title}</h3>
              <p className="mt-1.5 text-[12px] leading-relaxed text-slate-600">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------------- PORTFOLIO ----------------
function PortfolioSection() {
  const [active, setActive] = useState<(typeof projectCategories)[number]>('All');
  const filtered = active === 'All' ? projects : projects.filter((p) => p.category === active);

  return (
    <Section id="portfolio">
      <SectionHeading eyebrow="Recent work" title={<>Projects we are <span className="text-gradient">proud of</span></>} description="A selection of recent websites and platforms we have designed and built." />
      <div className="mt-10 flex overflow-x-auto no-scrollbar gap-2 pb-2 justify-start sm:flex-wrap sm:justify-center">
        {projectCategories.map((cat) => (
          <button key={cat} type="button" onClick={() => setActive(cat)} className={`shrink-0 rounded-full px-4 py-2 min-h-[44px] text-sm font-semibold transition-all ${active === cat ? 'bg-primary-600 text-white shadow-soft' : 'border border-ink-200 bg-white text-ink-600 hover:border-primary-300 hover:text-primary-700'}`}>
            {cat}
          </button>
        ))}
      </div>
      <motion.div layout className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <motion.article key={project.id} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.4 }} className="group relative overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-soft hover:-translate-y-1.5 transition-transform">
              <div className="relative aspect-[3/2] overflow-hidden">
                <img src={project.image} alt={project.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-primary-700 backdrop-blur">{project.category}</span>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold text-ink-900">{project.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-500">{project.description}</p>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
}

// ---------------- CTA ----------------
function CTASection() {
  return (
    <section className="container-px py-8 sm:py-10">
      <div className="relative overflow-hidden rounded-[2rem] bg-blue-100 px-6 py-8 text-center text-blue-900 shadow-glow sm:rounded-[2.5rem] sm:px-12 sm:py-10">
        <div className="relative z-10 mx-auto max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-200/50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-blue-800">
            <HiSparkles className="h-4 w-4" /> Let's build together
          </span>
          <h2 className="mt-4 text-2xl font-extrabold leading-tight text-blue-900 sm:text-3xl lg:text-4xl">Ready To Grow Your Business Online?</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-blue-700 sm:text-base">Book a free 30-minute consultation. We will audit your current site and show you what is possible.</p>
          <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Button href="#contact" size="lg" variant="primary" rightIcon={<HiArrowRight className="h-5 w-5" />}>Get Free Consultation</Button>
            <span className="text-sm font-medium text-blue-700">No commitment · Reply within 1 business hour</span>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------------- FAQ ----------------
function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Section id="faq" className="bg-ink-50/60">
      <SectionHeading eyebrow="FAQ" title={<>Questions, <span className="text-gradient">answered</span></>} description="Everything you need to know about working with us." />
      <div className="mx-auto mt-12 max-w-3xl space-y-3">
        {faqs.map((faq, i) => {
          const isOpen = open === i;
          return (
            <div key={faq.question} className={`overflow-hidden rounded-2xl border bg-white transition-all ${isOpen ? 'border-primary-200 shadow-card' : 'border-ink-100 shadow-soft'}`}>
              <button type="button" onClick={() => setOpen(isOpen ? null : i)} className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6">
                <span className="text-base font-semibold text-ink-900 sm:text-lg">{faq.question}</span>
                <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-colors ${isOpen ? 'bg-primary-600 text-white' : 'bg-primary-50 text-primary-600'}`}>
                  <HiChevronDown className={`h-5 w-5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35 }}>
                    <p className="px-5 pb-5 text-sm leading-relaxed text-ink-500 sm:px-6 sm:text-base">{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

// ---------------- CONTACT ----------------
type ContactFormValues = { name: string; phone: string; email: string; businessType: string; message: string; };
const businessTypes = ['Startup', 'Small Business', 'Mid-size Company', 'Enterprise', 'Agency', 'Other'];

function ContactSection() {
  const navigate = useNavigate();
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<ContactFormValues>();

  useEffect(() => {
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "Lucsdrq5WEBSOhQWF";
    if (publicKey) emailjs.init(publicKey);
  }, []);

  const onSubmit = async (data: ContactFormValues) => {
    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_8rn1x2f";
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_uy1crui";

      const templateParams = {
        to_email: "smanvgroupsdigital@gmail.com",
        from_name: data.name,
        from_email: data.email,
        phone: data.phone,
        business_type: data.businessType,
        company: "N/A",
        website: "N/A",
        requirement: "Website Development Inquiry",
        message: `Business Type: ${data.businessType}\n\nMessage:\n${data.message}`,
      };

      await emailjs.send(serviceId, templateId, templateParams);
      reset();
      navigate('/thank-you');
    } catch (error) {
      console.error("Failed to send email:", error);
      alert("Failed to send message. Please contact us directly at smanvgroupsdigital@gmail.com");
    }
  };

  return (
    <Section id="contact">
      <SectionHeading eyebrow="Contact" title={<>Let's talk about <span className="text-gradient">your project</span></>} description="Tell us what you are building. We will get back within one business hour." />
      <div className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-2">
        <div className="relative flex flex-col overflow-hidden rounded-3xl bg-blue-100 p-8 text-blue-900 shadow-glow">
          <h3 className="text-2xl font-bold">Why reach out?</h3>
          <p className="mt-2 text-sm text-blue-800">A senior website consultant reviews every message. No automated bots.</p>
          <div className="mt-6 space-y-4 border-t border-blue-400/30 pt-6">
            <div className="flex items-center gap-3"><HiPhone className="h-5 w-5 text-blue-700" /><span className="text-sm font-semibold">+91 79896 92202</span></div>
            <div className="flex items-center gap-3"><HiEnvelope className="h-5 w-5 text-blue-700" /><span className="text-sm font-semibold">admin@smanv.com</span></div>
            <div className="flex items-center gap-3"><HiMapPin className="h-5 w-5 text-blue-700" /><span className="text-sm font-semibold">Nacharam, Uppal, Hyderabad, Telangana, India</span></div>
          </div>
        </div>

        <div className="rounded-3xl border border-ink-100 bg-white p-6 shadow-card">
          <h3 className="text-lg font-bold text-ink-900 mb-3">Quick Lead Form</h3>
          <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-3">
            <input type="text" className="w-full rounded-xl border border-ink-200 p-3 text-sm" placeholder="Your Full Name" {...register('name', { required: true })} />
            <input type="tel" className="w-full rounded-xl border border-ink-200 p-3 text-sm" placeholder="WhatsApp / Phone Number" {...register('phone', { required: true })} />
            <input type="email" className="w-full rounded-xl border border-ink-200 p-3 text-sm" placeholder="Email Address" {...register('email', { required: true })} />
            <select className="w-full rounded-xl border border-ink-200 p-3 text-sm" {...register('businessType', { required: true })}>
              <option value="">Select Business Type</option>
              {businessTypes.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
            <textarea rows={3} className="w-full rounded-xl border border-ink-200 p-3 text-sm resize-none" placeholder="Your Message" {...register('message', { required: true })} />
            <Button type="submit" size="lg" disabled={isSubmitting} rightIcon={<HiArrowRight className="h-5 w-5" />}>
              {isSubmitting ? 'Submitting...' : 'Get Free Quote'}
            </Button>
          </form>
        </div>
      </div>
    </Section>
  );
}

// ---------------- FOOTER ----------------
const socialsList = [
  { icon: FaLinkedinIn, label: "LinkedIn", href: "https://www.linkedin.com/company/smanv-groups/?viewAsMember=true" },
  { icon: FaFacebookF, label: "Facebook", href: "https://www.facebook.com/smanvgroups" },
  { icon: FaInstagram, label: "Instagram", href: "https://www.instagram.com/smanv_groups/" },
];

function LandingFooter() {
  return (
    <footer className="relative border-t border-ink-100 bg-white py-12">
      <div className="container-px grid gap-8 sm:grid-cols-2 lg:grid-cols-12">
        <div className="sm:col-span-2 lg:col-span-4">
          <Logo />
          <p className="mt-4 text-sm text-ink-500">Premium website development, redesign, and maintenance for growing businesses.</p>
        </div>
        <div className="lg:col-span-2">
          <h4 className="text-sm font-semibold text-ink-900">Quick Links</h4>
          <ul className="mt-4 space-y-2 text-sm text-ink-500">
            {navLinks.map((l) => (
              <li key={l.href}><a href={l.href} className="hover:text-primary-700">{l.label}</a></li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-3">
          <h4 className="text-sm font-semibold text-ink-900">Services</h4>
          <ul className="mt-4 space-y-2 text-sm text-ink-500">
            {services.map((s) => (
              <li key={s.id}><a href="#services" className="hover:text-primary-700">{s.title}</a></li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-3">
          <h4 className="text-sm font-semibold text-ink-900">Follow Us</h4>
          <div className="mt-4 flex gap-3">
            {socialsList.map((s) => {
              const Icon = s.icon;
              return (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 text-gray-700 hover:bg-blue-600 hover:text-white transition">
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
      <div className="container-px mt-8 pt-6 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-500 gap-4">
        <p>© {new Date().getFullYear()} SMANV Info Tech Pvt. Ltd. • All Rights Reserved.</p>
        <Link to="/privacy-policy" className="hover:text-blue-600">Privacy Policy</Link>
      </div>
    </footer>
  );
}

// ---------------- MAIN COMPONENT ----------------
export default function WebsiteDevelopment() {
  return (
    <div className="w-full min-h-screen bg-white">
      <LandingNavbar />
      <main>
        <HeroSection />
        <ServicesSection />
        <FeaturesSection />
        <IndustriesSection />
        <ProcessSection />
        <PortfolioSection />
        <CTASection />
        <FAQSection />
        <ContactSection />
      </main>
      <LandingFooter />
    </div>
  );
}

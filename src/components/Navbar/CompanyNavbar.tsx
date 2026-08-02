import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiBars3, HiXMark } from 'react-icons/hi2';
import Logo from '../Common/Logo';

interface CompanyNavbarProps {
  variant?: 'dark' | 'light';
}

export default function CompanyNavbar({ variant = 'light' }: CompanyNavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { label: 'Home', href: '/company' },
    { label: 'About Us', href: '/about' },
    { label: 'IT Services', href: '/it-services' },
    { label: 'Capabilities', href: '/capabilities' },
    { label: 'Industries', href: '/industries' },
    { label: 'Contact Us', href: '/contact' },
  ];

  const isDark = variant === 'dark';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isDark
          ? scrolled
            ? 'bg-[#0A0D14]/95 backdrop-blur-xl border-b border-white/10 shadow-xl py-3.5'
            : 'bg-[#0A0D14]/80 backdrop-blur-md border-b border-white/10 py-5'
          : scrolled
            ? 'bg-white/95 backdrop-blur-xl border-b border-slate-200/80 shadow-md py-3.5'
            : 'bg-white/90 backdrop-blur-md border-b border-slate-200/60 py-4 sm:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* LOGO */}
        <div className="flex items-center transition-transform hover:scale-[1.02]">
          <Logo height={40} />
        </div>

        {/* Center Nav Links */}
        <nav
          className={`hidden lg:flex items-center gap-1.5 px-4 py-1.5 rounded-full border transition-all ${
            isDark
              ? 'bg-white/5 border-white/10 backdrop-blur-md'
              : 'bg-slate-100/80 border-slate-200/80'
          }`}
        >
          {links.map((link) => {
            const isActive = location.pathname === link.href;
            return (
              <Link
                key={link.label}
                to={link.href}
                className={`relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 ${
                  isActive
                    ? isDark
                      ? 'text-white bg-blue-600/90 shadow-sm'
                      : 'text-blue-600 bg-white shadow-sm font-semibold'
                    : isDark
                      ? 'text-gray-300 hover:text-white hover:bg-white/10'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Action Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            to="/website-development-services"
            className="inline-block px-4 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition-all shadow-md hover:shadow-lg"
          >
            Landing Page
          </Link>
          <Link
            to="/contact"
            className={`inline-block px-5 py-2 rounded-full font-semibold text-sm border-2 transition-all shadow-sm ${
              isDark
                ? 'border-blue-500 text-white bg-blue-600/20 hover:bg-blue-600'
                : 'border-blue-600 text-blue-600 bg-white hover:bg-blue-50'
            }`}
          >
            Talk To Us
          </Link>
        </div>

        {/* Mobile Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`lg:hidden p-2 rounded-xl transition-colors ${
            isDark ? 'text-white hover:bg-white/10' : 'text-slate-800 hover:bg-slate-100'
          }`}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <HiXMark className="w-7 h-7" /> : <HiBars3 className="w-7 h-7" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className={`lg:hidden border-t overflow-hidden ${
              isDark
                ? 'bg-[#0A0D14] border-white/10 text-white'
                : 'bg-white border-slate-200 text-slate-800 shadow-xl'
            }`}
          >
            <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col gap-2">
              {links.map((link) => {
                const isActive = location.pathname === link.href;
                return (
                  <Link
                    key={link.label}
                    to={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-4 py-3 rounded-xl font-medium text-base transition-colors ${
                      isActive
                        ? isDark
                          ? 'bg-blue-600 text-white font-semibold'
                          : 'bg-blue-50 text-blue-600 font-semibold'
                        : isDark
                          ? 'text-gray-300 hover:bg-white/5 hover:text-white'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <div className="flex flex-col gap-2.5 pt-4 border-t border-slate-200/20 mt-2">
                <Link
                  to="/website-development-services"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-3 rounded-xl bg-blue-600 text-white font-semibold text-sm shadow-md"
                >
                  Landing Page
                </Link>
                <Link
                  to="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`w-full text-center py-3 rounded-xl font-semibold text-sm border-2 ${
                    isDark
                      ? 'border-blue-500 text-white bg-blue-600/20'
                      : 'border-blue-600 text-blue-600 bg-white'
                  }`}
                >
                  Talk To Us
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

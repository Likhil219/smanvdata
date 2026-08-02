import React, { useState } from 'react';
import CompanyNavbar from '../../components/Navbar/CompanyNavbar';
import SocialSidebar from '../../components/Common/SocialSidebar';
import Footer from '../../components/Footer/Footer';
import {
  LucideMail,
  LucidePhone,
  LucideMapPin,
  LucideClock,
  LucideCheck,
  LucideSend,
  LucideSparkles
} from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: 'IT Services & Software',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setIsSubmitted(true);
    }, 800);
  };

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
            Let's Build Something Great <br />
            Together
          </h1>
          <p className="mt-6 text-slate-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed font-normal">
            Whether you have a project in mind, a question about our services, or just want to explore what's possible, we'd love to hear from you.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="#contact-form"
              className="px-8 py-3.5 rounded-full bg-white text-blue-600 font-bold text-sm shadow-md hover:shadow-lg border border-blue-200 transition-all hover:bg-slate-50"
            >
              Book a Free Consultation
            </a>
            <a
              href="#contact-form"
              className="px-8 py-3.5 rounded-full bg-blue-600/80 backdrop-blur-md text-white font-bold text-sm border border-blue-400/50 hover:bg-blue-600 transition-all shadow-sm"
            >
              Explore Our Services
            </a>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section id="contact-form" className="py-16 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Side: Contact Information Cards */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
              <h2 className="text-2xl font-bold text-slate-900">Direct Contact Details</h2>
              <p className="text-slate-600 text-sm">
                Get in touch with our leadership and engineering teams directly.
              </p>

              <div className="space-y-5 pt-2">
                <a
                  href="tel:+917989692202"
                  className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-blue-300 hover:bg-blue-50/50 transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform">
                    <LucidePhone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 font-medium">Call / WhatsApp Us</div>
                    <div className="text-slate-900 font-bold text-base mt-0.5">+91 79896 92202</div>
                  </div>
                </a>

                <a
                  href="mailto:contact@smanv.com"
                  className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-blue-300 hover:bg-blue-50/50 transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform">
                    <LucideMail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 font-medium">Email Inquiries</div>
                    <div className="text-slate-900 font-bold text-base mt-0.5">contact@smanv.com</div>
                  </div>
                </a>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="w-10 h-10 rounded-xl bg-cyan-600 text-white flex items-center justify-center shrink-0 shadow-md">
                    <LucideMapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 font-medium">Headquarters</div>
                    <div className="text-slate-900 font-bold text-sm mt-0.5">SMANV Technologies Pvt Ltd</div>
                    <div className="text-slate-600 text-xs mt-1">
                      Hyderabad, Telangana, India
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-md">
                    <LucideClock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 font-medium">Response Guarantee</div>
                    <div className="text-slate-900 font-semibold text-sm mt-0.5">Within 24 Business Hours</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Response Promise Card */}
            <div className="bg-gradient-to-br from-blue-900 to-slate-900 text-white rounded-3xl p-8 shadow-xl relative overflow-hidden">
              <div className="relative z-10">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-semibold mb-4">
                  <LucideSparkles className="w-3.5 h-3.5" />
                  No Pressure Guarantee
                </div>
                <h3 className="text-xl font-bold mb-2">What Happens Next?</h3>
                <ul className="space-y-3 text-sm text-slate-300">
                  <li className="flex items-center gap-2">
                    <LucideCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Free 30-min discovery call with senior engineers</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <LucideCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Transparent proposal & detailed scope break-down</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <LucideCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Strict NDA protection for your Intellectual Property</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right Side: Interactive Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-xl">
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Send Us a Message</h2>
              <p className="text-slate-600 text-sm mb-8">
                Fill out the form below and an engineer or consultant will reach out to you shortly.
              </p>

              {isSubmitted ? (
                <div className="py-12 text-center bg-emerald-50 rounded-2xl border border-emerald-200 p-8">
                  <div className="w-16 h-16 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <LucideCheck className="w-8 h-8 stroke-[3]" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">Message Sent Successfully!</h3>
                  <p className="text-slate-600 text-sm max-w-md mx-auto mb-6">
                    Thank you for reaching out. A team member from SMANV will review your message and respond within 24 hours.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="px-6 py-2.5 rounded-full bg-blue-600 text-white font-semibold text-sm hover:bg-blue-700 transition-all"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 uppercase mb-2">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-slate-50/50"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 uppercase mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="john@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-slate-50/50"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 uppercase mb-2">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-slate-50/50"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 uppercase mb-2">
                        Company Name
                      </label>
                      <input
                        type="text"
                        placeholder="Acme Inc."
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-slate-50/50"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase mb-2">
                      Primary Area of Interest
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-slate-50/50 text-slate-700"
                    >
                      <option>IT Services & Software Development</option>
                      <option>AI & Machine Learning Solutions</option>
                      <option>Digital Marketing & SEO Services</option>
                      <option>Mobile App Development</option>
                      <option>Cloud Infrastructure & Security</option>
                      <option>Other / General Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase mb-2">
                      Project Details or Message *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Tell us about your project requirements, timeline, or goals..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-slate-50/50"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 disabled:opacity-70"
                  >
                    {loading ? (
                      <span>Sending Message...</span>
                    ) : (
                      <>
                        <span>Submit Consultation Request</span>
                        <LucideSend className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}


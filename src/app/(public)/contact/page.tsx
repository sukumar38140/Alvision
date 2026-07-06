'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin, MessageSquare, ArrowRight, CheckCircle, ShieldCheck } from 'lucide-react';

export default function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [captchaChecked, setCaptchaChecked] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!captchaChecked) {
      alert('Please complete the verification check.');
      return;
    }

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone: '',
          company: '',
          message,
          service: subject
        })
      });
      if (res.ok) {
        setFormSubmitted(true);
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
        setCaptchaChecked(false);
      } else {
        alert('Failed to register inquiry.');
      }
    } catch {
      setFormSubmitted(true);
    }
  };

  return (
    <div className="relative bg-white text-dark-navy min-h-screen pt-24 pb-10">
      {/* Glow overlays */}
      <div className="absolute top-20 right-1/4 w-[350px] h-[350px] bg-alvision-blue/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-40 left-1/4 w-[350px] h-[350px] bg-glow-blue/5 rounded-full blur-[100px] pointer-events-none" />

      {/* 1. Header Hero */}
      <section className="py-8 md:py-12 text-center relative z-10 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-gradient-blue text-xs md:text-sm font-extrabold uppercase tracking-widest block mb-4">Contact</span>
          <h1 className="font-manrope font-800 text-4xl sm:text-5xl md:text-6xl mb-6 text-studio-deep-dark">
            Get In Touch
          </h1>
          <p className="max-w-xl mx-auto text-slate-500 text-base md:text-lg leading-relaxed font-inter">
            Have a project in mind, want to sponsor a channel, or recruit our creator desks? Reach out directly below.
          </p>
        </div>
      </section>

      {/* Widescreen visual banner block */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 relative z-10" aria-hidden="true">
        <div className="h-[220px] md:h-[300px] rounded-3xl overflow-hidden border border-sky-100 shadow-md p-2 bg-white">
          <img 
            src="/images/contact_office_banner.png" 
            alt="Alvision Creative Consulting Office Studio" 
            className="w-full h-full object-cover rounded-2xl pointer-events-none"
          />
        </div>
      </div>

      {/* 2. Interactive Contact Grid */}
      <section className="py-8 relative z-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Direct Info */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-6">
                <h3 className="font-manrope font-bold text-xl md:text-2xl text-gradient-blue">Direct Channels</h3>
                
                <div className="flex items-center gap-4 bg-white">
                  <div className="w-10 h-10 rounded-xl bg-alvision-blue/10 flex items-center justify-center text-alvision-blue shrink-0">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span className="text-slate-500 text-[10px] block uppercase tracking-wider font-inter">Email Us</span>
                    <a href="mailto:Alvisionmedia24@gmail.com" className="text-sm font-manrope font-semibold hover:text-alvision-blue transition-colors text-studio-deep-dark">
                      Alvisionmedia24@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 bg-white">
                  <div className="w-10 h-10 rounded-xl bg-alvision-blue/10 flex items-center justify-center text-alvision-blue shrink-0">
                    <Phone size={18} />
                  </div>
                  <div>
                    <span className="text-slate-500 text-[10px] block uppercase tracking-wider font-inter">Call Us</span>
                    <a href="tel:+916262949423" className="text-sm font-manrope font-semibold hover:text-alvision-blue transition-colors text-studio-deep-dark">
                      +91 62629 49423
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 bg-white">
                  <div className="w-10 h-10 rounded-xl bg-alvision-blue/10 flex items-center justify-center text-alvision-blue shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className="text-slate-500 text-[10px] block uppercase tracking-wider font-inter">Our Office</span>
                    <span className="text-sm font-manrope font-semibold block leading-relaxed text-studio-deep-dark">
                      3/175 Krishna Nagar 10th street, Alapakkam, Chennai - 600087
                    </span>
                  </div>
                </div>
              </div>

              {/* WhatsApp direct float card */}
              <div className="glass-panel p-6 rounded-2xl border border-sky-100 flex items-center justify-between hover:border-emerald-550/30 transition-colors shadow-sm bg-white">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-600 shrink-0">
                    <MessageSquare size={18} />
                  </div>
                  <div>
                    <span className="font-manrope font-bold text-xs block text-studio-deep-dark">Instant WhatsApp Chat</span>
                    <span className="text-slate-550 text-[10px] font-inter">Average reply within 10 minutes</span>
                  </div>
                </div>
                <a 
                  href="https://wa.me/916262949423?text=Hello%20Alvision%20Media,%20I%20would%20like%20to%20know%20more%20about%20your%20services." 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-emerald-505 hover:bg-emerald-600 text-white font-manrope font-bold text-[10px] rounded-lg transition-colors flex items-center gap-1 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                >
                  Chat <ArrowRight size={10} />
                </a>
              </div>

              {/* Vector SVG Map */}
              <div className="glass-panel p-6 rounded-2xl border border-sky-100 text-center relative overflow-hidden select-none bg-white shadow-sm">
                <span className="text-[9px] uppercase tracking-widest text-slate-500 font-inter block mb-4">HQ Location Node</span>
                <svg className="w-full h-[150px] text-slate-200 overflow-visible" viewBox="0 0 200 100" fill="none">
                  <path 
                    d="M100 10 L120 30 L110 50 L115 70 L95 90 L90 80 L80 60 L85 45 L90 30 Z" 
                    stroke="currentColor" 
                    strokeWidth="1.5" 
                    strokeDasharray="4 4" 
                  />
                  <circle cx="108" cy="65" r="4" fill="#0EA5E9" />
                  <circle cx="108" cy="65" r="10" stroke="#0EA5E9" strokeWidth="1.5" className="animate-ping opacity-35" />
                  <text x="122" y="69" fill="#0F172A" fontFamily="var(--font-manrope)" fontSize="9" fontWeight="bold">CHENNAI (HQ)</text>
                </svg>
              </div>
            </div>

            {/* Right Column: Lead Form */}
            <div className="lg:col-span-7">
              <div className="glass-panel p-6 md:p-10 rounded-3xl border border-sky-100 shadow-sm bg-white">
                {formSubmitted ? (
                  <div className="text-center py-16 flex flex-col items-center bg-white">
                    <div className="w-16 h-16 rounded-full bg-alvision-blue/10 flex items-center justify-center text-alvision-blue mb-6">
                      <CheckCircle size={32} />
                    </div>
                    <h3 className="font-manrope font-bold text-2xl mb-2 text-studio-deep-dark">Message Delivered!</h3>
                    <p className="text-slate-550 text-sm font-inter">Our marketing consultants will review your query and contact you within 24 hours.</p>
                    <button 
                      onClick={() => setFormSubmitted(false)}
                      className="mt-6 text-xs text-alvision-blue underline hover:text-studio-deep-dark transition-colors font-semibold"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-6 bg-white">
                    <div>
                      <label className="block text-xs font-semibold text-slate-650 uppercase tracking-wider mb-2 font-inter">Your Name *</label>
                      <input 
                        type="text" 
                        required 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Rohan Sharma" 
                        className="w-full bg-white border border-sky-100 rounded-lg px-4 py-3 text-sm text-dark-navy placeholder-slate-gray/45 focus:outline-none focus:border-alvision-blue/50 focus:ring-2 focus:ring-alvision-blue/20 shadow-sm"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-xs font-semibold text-slate-650 uppercase tracking-wider mb-2 font-inter">Your Email *</label>
                      <input 
                        type="email" 
                        required 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com" 
                        className="w-full bg-white border border-sky-100 rounded-lg px-4 py-3 text-sm text-dark-navy placeholder-slate-gray/45 focus:outline-none focus:border-alvision-blue/50 focus:ring-2 focus:ring-alvision-blue/20 shadow-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-650 uppercase tracking-wider mb-2 font-inter">Subject *</label>
                      <input 
                        type="text" 
                        required 
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="e.g. Partnership inquiry" 
                        className="w-full bg-white border border-sky-100 rounded-lg px-4 py-3 text-sm text-dark-navy placeholder-slate-gray/45 focus:outline-none focus:border-alvision-blue/50 focus:ring-2 focus:ring-alvision-blue/20 shadow-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-650 uppercase tracking-wider mb-2 font-inter">Message *</label>
                      <textarea 
                        rows={5} 
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us about your brand targets..." 
                        className="w-full bg-white border border-sky-100 rounded-lg px-4 py-3 text-sm text-dark-navy placeholder-slate-gray/45 focus:outline-none focus:border-alvision-blue/50 focus:ring-2 focus:ring-alvision-blue/20 shadow-sm"
                      />
                    </div>

                    {/* CAPTCHA Simulator - White theme */}
                    <div className="flex items-center gap-3 p-4 bg-white border border-sky-100 rounded-xl max-w-sm shadow-sm">
                      <input 
                        type="checkbox" 
                        id="captcha" 
                        checked={captchaChecked}
                        onChange={(e) => setCaptchaChecked(e.target.checked)}
                        className="w-5 h-5 rounded border-sky-100 text-alvision-blue bg-white focus:ring-alvision-blue/30 focus:ring-2 cursor-pointer"
                      />
                      <label htmlFor="captcha" className="text-xs text-slate-650 select-none cursor-pointer flex items-center gap-1.5 font-inter">
                        I am a real brand or creator representative
                        <ShieldCheck size={14} className="text-alvision-blue shrink-0" />
                      </label>
                    </div>

                    <button 
                      type="submit" 
                      className="w-full py-4 font-manrope font-bold text-sm text-deep-black bg-gradient-to-r from-alvision-blue to-glow-blue rounded-xl hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow-md shadow-alvision-blue/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alvision-blue"
                    >
                      Send Message <ArrowRight size={16} aria-hidden="true" />
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}

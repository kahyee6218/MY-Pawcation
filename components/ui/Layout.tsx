import * as React from 'react';
import { useState, useEffect } from 'react';
import { Menu, X, Instagram, Facebook, Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { NAV_ITEMS, CONTACT_INFO } from '../../constants';
import { Button } from './Elements';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center">
            <a href="#home" className="flex items-center gap-3 group">
              <img
                src="/assets/logo.png"
                alt="My Pawcation Logo"
                className="h-12 w-auto transform group-hover:scale-105 transition-transform"
              />
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-xl leading-tight text-brand-brown">
                  My Pawcation
                </span>
                <span className="text-[10px] font-bold text-brand-green tracking-widest uppercase">
                  Home-Style Boarding
                </span>
              </div>
            </a>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="font-medium text-brand-dark hover:text-brand-green transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a href={CONTACT_INFO.bookingWhatsapp} target="_blank" rel="noopener noreferrer">
              <Button size="sm" variant="primary">Check Availability</Button>
            </a>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-brand-dark hover:text-brand-green p-2"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="block px-3 py-3 rounded-xl text-base font-medium text-brand-dark hover:bg-brand-cream hover:text-brand-green"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <div className="pt-4">
              <a href={CONTACT_INFO.bookingWhatsapp} target="_blank" rel="noopener noreferrer" onClick={() => setIsOpen(false)}>
                <Button fullWidth>Check Availability on WhatsApp</Button>
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark text-white pt-8 pb-4 rounded-t-3xl mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img src="/assets/logo.png" alt="My Pawcation" className="h-8 w-auto bg-white rounded-lg p-1" />
              <span className="font-display font-bold text-lg">My Pawcation</span>
            </div>
            <p className="text-gray-300 mb-4 leading-relaxed text-xs">
              Home-style boarding and daycare in Sri Petaling, with scheduled pet transport across Klang Valley and Selangor.
            </p>
            <div className="flex space-x-3">
              {CONTACT_INFO.instagram && (
                <a href={CONTACT_INFO.instagram} target="_blank" rel="noopener noreferrer" className="bg-white/10 p-1.5 rounded-full hover:bg-brand-green transition-colors">
                  <Instagram size={16} />
                </a>
              )}
              {CONTACT_INFO.facebook && (
                <a href={CONTACT_INFO.facebook} target="_blank" rel="noopener noreferrer" className="bg-white/10 p-1.5 rounded-full hover:bg-brand-green transition-colors">
                  <Facebook size={16} />
                </a>
              )}
              <a href="https://tiktok.com/@mypawcation" target="_blank" rel="noopener noreferrer" className="bg-white/10 p-1.5 rounded-full hover:bg-brand-green transition-colors">
                <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path></svg>
              </a>
              {CONTACT_INFO.xiaohongshu && (
                <a href={CONTACT_INFO.xiaohongshu} target="_blank" rel="noopener noreferrer" className="bg-white/10 p-1.5 rounded-full hover:bg-[#FE2C55] transition-colors" title="Xiaohongshu / RedNote">
                  <svg viewBox="0 0 24 24" width="18" height="18">
                    <rect x="2" y="2" width="20" height="20" rx="4.5" fill="#FE2C55"/>
                    <text x="12" y="16.5" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill="white" fontFamily="-apple-system, Arial, sans-serif">红</text>
                  </svg>
                </a>
              )}
            </div>
          </div>

          <div>
            <h3 className="font-display font-bold text-base mb-4 text-brand-sand">Quick Links</h3>
            <ul className="space-y-2">
              {NAV_ITEMS.map(item => (
                <li key={item.label}>
                  <a href={item.href} className="text-gray-300 hover:text-brand-sand transition-colors text-xs">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold text-base mb-4 text-brand-sand">Visit Us</h3>
            <ul className="space-y-3 text-xs mb-4">
              <li className="flex items-start gap-2 text-gray-300">
                <MapPin className="shrink-0 text-brand-green" size={16} />
                <a href={CONTACT_INFO.googleMaps} target="_blank" rel="noopener noreferrer" className="hover:text-brand-sand transition-colors">
                  {CONTACT_INFO.address.split(',').map((part, i) => (
                  <span key={i} className="block">{part.trim()}{i < CONTACT_INFO.address.split(',').length - 1 ? ',' : ''}</span>
                  ))}
                </a>
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <Phone className="shrink-0 text-brand-green" size={16} />
                <a href="tel:+60173840723" className="hover:text-brand-sand transition-colors">{CONTACT_INFO.whatsapp}</a>
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <Mail className="shrink-0 text-brand-green" size={16} />
                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-brand-sand transition-colors">{CONTACT_INFO.email}</a>
              </li>
              <li>
                <a href={CONTACT_INFO.googleMaps} target="_blank" rel="noopener noreferrer" className="text-brand-sand hover:text-white transition-colors font-bold">
                  Google Business Profile & Reviews
                </a>
              </li>
            </ul>
            {/* Small Google Map */}
            <div className="w-full h-32 rounded-lg overflow-hidden border border-white/20">
              <iframe
                src="https://maps.google.com/maps?q=Endah+Regal+Condominium+Sri+Petaling&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Location Map"
              ></iframe>
            </div>
          </div>

          <div>
            <h3 className="font-display font-bold text-base mb-4 text-brand-sand">Opening Hours</h3>
            <ul className="space-y-2 text-gray-300 text-xs">
              <li className="flex justify-between">
                <span>Mon - Fri</span>
                <span>7:00 AM - 7:30 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Weekends</span>
                <span>9:00 AM - 6:00 PM</span>
              </li>
              <li className="flex justify-between text-brand-sand">
                <span>Public Holidays</span>
                <span>By Appt. Only</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-6 text-center text-gray-400 text-[10px]">
          <p>&copy; {new Date().getFullYear()} My Pawcation. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export const MobileBookingBar: React.FC = () => (
  <div className="md:hidden fixed inset-x-0 bottom-0 z-[9998] border-t border-brand-dark/10 bg-white/95 backdrop-blur-md p-3 shadow-[0_-8px_30px_rgba(62,39,35,0.12)]">
    <a
      href={CONTACT_INFO.bookingWhatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center gap-2 rounded-full bg-brand-green px-5 py-3 font-display font-extrabold text-white shadow-lg"
    >
      <MessageCircle size={20} />
      Check Availability on WhatsApp
    </a>
  </div>
);

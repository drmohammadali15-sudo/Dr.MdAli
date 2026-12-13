import React, { useState, useRef, useEffect } from 'react';
import { Language } from '../types';
import { DOCTOR_DATA } from '../data/translations';
import {
  ArrowRight,
  Menu,
  X,
  ChevronDown,
  Home,
  UserRound,
  Stethoscope,
  HelpCircle,
  CalendarCheck,
  MapPin,
  Phone,
  PlayCircle,
} from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
  onOpenBooking: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, onToggleLang, onOpenBooking }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const cleanPhone = DOCTOR_DATA.phone.replace(/\s+/g, '');

  // Close dropdown on outside click or Escape key
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };

    if (isMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

  const navItems = [
    { href: '#home', labelEn: 'Home', labelBn: 'হোম', icon: Home },
    { href: '#videos', labelEn: 'Videos', labelBn: 'ভিডিও', icon: PlayCircle },
    { href: '#about', labelEn: 'About Doctor', labelBn: 'ডাক্তারের পরিচিতি', icon: UserRound },
    { href: '#services', labelEn: 'Clinical Services', labelBn: 'চিকিৎসা পরিষেবা', icon: Stethoscope },
    { href: '#faq', labelEn: 'FAQs', labelBn: 'সাধারণ প্রশ্নোত্তর', icon: HelpCircle },
    { href: '#appointment', labelEn: 'Online Booking', labelBn: 'অনলাইন বুকিং', icon: CalendarCheck },
    { href: '#contact', labelEn: 'Chamber & Map', labelBn: 'চেম্বার ও ম্যাপ', icon: MapPin },
  ];

  const handleBookFromMenu = () => {
    setIsMenuOpen(false);
    onOpenBooking();
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-2xl border-b border-[#e4eef1] shadow-[0_2px_20px_rgba(10,45,64,0.04)]">
      {/* Whisper-thin Champagne Gold Top Accent Line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-[#0a2d40] via-[#c9973b] to-[#0c6674]" />

      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 h-[68px] sm:h-[76px] flex items-center justify-between gap-4">
        {/* Left Side: Bespoke Editorial Brand Wordmark (No plus icon, just Dr. Md Ali) */}
        <a href="#home" className="flex flex-col justify-center min-w-0 group shrink-0">
          <span className="font-display text-[21px] sm:text-[24px] font-bold block leading-none tracking-[-0.01em] text-[#0a2d40] group-hover:text-[#0c6674] transition-colors whitespace-nowrap">
            {lang === 'bn' ? 'ডা. মহম্মদ আলি' : 'Dr. Md Ali'}
          </span>
          <small className="text-[9px] sm:text-[9.5px] tracking-[2px] text-[#0c6674] font-bold uppercase mt-1.5 whitespace-nowrap">
            {lang === 'bn' ? 'শিশু রোগ বিশেষজ্ঞ · ডিএম (PICU)' : 'PEDIATRICIAN · DM PICU'}
          </small>
        </a>

        {/* Center: Editorial Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6 text-[13.5px] font-semibold text-[#45606d]">
          <a
            href="#home"
            className="hover:text-[#0d7180] transition-colors py-1 whitespace-nowrap relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-gradient-to-r after:from-[#0d7180] after:to-[#d9a94b] after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
          >
            {lang === 'bn' ? 'হোম' : 'Home'}
          </a>
          <a
            href="#about"
            className="hover:text-[#0d7180] transition-colors py-1 whitespace-nowrap relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-gradient-to-r after:from-[#0d7180] after:to-[#d9a94b] after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
          >
            {lang === 'bn' ? 'পরিচিতি' : 'About'}
          </a>
          <a
            href="#services"
            className="hover:text-[#0d7180] transition-colors py-1 whitespace-nowrap relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-gradient-to-r after:from-[#0d7180] after:to-[#d9a94b] after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
          >
            {lang === 'bn' ? 'পরিষেবা' : 'Services'}
          </a>
          <a
            href="#faq"
            className="hover:text-[#0d7180] transition-colors py-1 whitespace-nowrap relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-gradient-to-r after:from-[#0d7180] after:to-[#d9a94b] after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
          >
            {lang === 'bn' ? 'প্রশ্নোত্তর' : 'FAQ'}
          </a>
          <a
            href="#contact"
            className="hover:text-[#0d7180] transition-colors py-1 whitespace-nowrap relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-gradient-to-r after:from-[#0d7180] after:to-[#d9a94b] after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
          >
            {lang === 'bn' ? 'যোগাযোগ' : 'Contact'}
          </a>
        </nav>

        {/* Right Side: Language Toggle + Book CTA (md+) + Right-Side Dropdown */}
        <div className="flex items-center gap-2 shrink-0">

          {/* Language Switcher */}
          <button
            onClick={onToggleLang}
            type="button"
            className="h-9 sm:h-10 px-2.5 sm:px-3.5 rounded-full border border-[#d6e4e8] bg-[#f9fcfd] hover:bg-[#edf6f8] hover:border-[#0d7180]/40 text-[#0e3447] font-bold text-xs whitespace-nowrap active:scale-95 transition-all cursor-pointer"
          >
            {lang === 'en' ? 'বাংলা' : 'EN'}
          </button>

          {/* Single-Line Luxury Booking CTA (visible on md/desktop) */}
          <button
            onClick={onOpenBooking}
            type="button"
            className="group hidden md:inline-flex items-center justify-center gap-1.5 h-10 px-5 rounded-full bg-[#0a2d40] hover:bg-[#0c6674] text-white font-semibold text-xs tracking-wide whitespace-nowrap ring-1 ring-[#c9973b]/35 shadow-[0_6px_18px_rgba(10,45,64,0.16)] hover:shadow-[0_10px_24px_rgba(10,45,64,0.24)] active:scale-95 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
          >
            <span>{lang === 'bn' ? 'সিরিয়াল বুকিং' : 'Book Serial'}</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#f0cf85] group-hover:translate-x-0.5 transition-transform" />
          </button>

          {/* Right-Side Luxury Dropdown Menu Button */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setIsMenuOpen(prev => !prev)}
              aria-expanded={isMenuOpen}
              aria-haspopup="menu"
              aria-label={lang === 'bn' ? 'মেনু খুলুন' : 'Open navigation menu'}
              className={`inline-flex items-center justify-center gap-1.5 h-[38px] sm:h-[40px] px-3 sm:px-3.5 rounded-full border font-bold text-xs whitespace-nowrap transition-all duration-200 cursor-pointer active:scale-95 ${
                isMenuOpen
                  ? 'bg-gradient-to-r from-[#0e4359] to-[#0d7180] text-white border-[#0e4359] ring-2 ring-[#d9a94b]/40 shadow-md'
                  : 'bg-white text-[#0e3447] border-[#d2e2e6] hover:bg-[#f2f9fa] hover:border-[#0d7180]/45 shadow-2xs'
              }`}
            >
              {isMenuOpen ? (
                <X className="w-4 h-4 shrink-0" />
              ) : (
                <Menu className="w-4 h-4 shrink-0 text-[#0d7180]" />
              )}
              <span className="hidden md:inline">
                {lang === 'bn' ? 'মেনু' : 'Menu'}
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  isMenuOpen ? 'rotate-180 text-[#f3cf7a]' : 'text-[#607b87]'
                }`}
              />
            </button>

            {/* Right-Aligned Luxury Dropdown Panel */}
            {isMenuOpen && (
              <div
                role="menu"
                className="absolute right-0 top-[calc(100%+12px)] w-[280px] rounded-[22px] bg-white border border-[#d9e7ea] shadow-[0_24px_60px_rgba(14,52,71,0.20)] overflow-hidden z-50"
              >
                {/* Luxury Dark Navy Header */}
                <div className="px-4 py-3.5 bg-gradient-to-br from-[#0c3547] via-[#104258] to-[#0d6272] text-white border-b border-[#d9a94b]/30">
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-extrabold tracking-tight">
                      {lang === 'bn' ? 'ডা. মহম্মদ আলি' : 'Dr. Mohammad Ali'}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/15 text-[#f3cf7a]">
                      {lang === 'bn' ? 'রবি–শনি' : 'Sun–Sat'}
                    </span>
                  </div>
                  <div className="text-[11px] text-teal-100/90 font-medium mt-0.5">
                    MBBS (Cal) · MD · DM (PICU)
                  </div>
                </div>

                {/* Clean Navigation Items */}
                <div className="p-2 space-y-0.5">
                  {navItems.map(item => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.href}
                        href={item.href}
                        role="menuitem"
                        onClick={() => setIsMenuOpen(false)}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-semibold text-[#163646] hover:bg-gradient-to-r hover:from-[#eef7f9] hover:to-transparent hover:text-[#0d7180] active:bg-[#e1f1f3] transition-all group"
                      >
                        <span className="w-8 h-8 rounded-lg bg-[#f2f8fa] text-[#0d7180] grid place-items-center shrink-0 group-hover:bg-gradient-to-br group-hover:from-[#0e4359] group-hover:to-[#0d7180] group-hover:text-white transition-all">
                          <Icon className="w-4 h-4" />
                        </span>
                        <span>{lang === 'bn' ? item.labelBn : item.labelEn}</span>
                      </a>
                    );
                  })}
                </div>

                {/* Bottom Action Block */}
                <div className="p-3 bg-[#f7fbfc] border-t border-[#e4eff2] space-y-2">
                  <button
                    type="button"
                    onClick={handleBookFromMenu}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#0e4359] via-[#0d7180] to-[#128999] hover:from-[#0a3142] hover:to-[#0d7180] active:scale-95 text-white font-bold text-xs shadow-sm transition-all cursor-pointer"
                  >
                    <span>{lang === 'bn' ? 'অনলাইন সিরিয়াল বুক করুন' : 'Book Appointment Serial'}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#f3cf7a]" />
                  </button>

                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={`tel:${cleanPhone}`}
                      onClick={() => setIsMenuOpen(false)}
                      className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#0284c7] to-[#0369a1] hover:from-[#0369a1] hover:to-[#0c4a6e] active:scale-95 text-white font-bold text-xs shadow-xs transition-all"
                    >
                      <Phone className="w-3.5 h-3.5 fill-current" />
                      <span>{lang === 'bn' ? 'কল করুন' : 'Call'}</span>
                    </a>
                    <a
                      href="https://wa.me/919093964188"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setIsMenuOpen(false)}
                      className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#16a34a] to-[#15803d] hover:from-[#15803d] hover:to-[#166534] active:scale-95 text-white font-bold text-xs shadow-xs transition-all"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

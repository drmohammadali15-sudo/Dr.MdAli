import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CallWhatsAppCards } from './components/CallWhatsAppCards';
import { VideoSection } from './components/VideoSection';
import { StatsSection } from './components/StatsSection';
import { AboutDoctor } from './components/AboutDoctor';
import { ServicesSection } from './components/ServicesSection';
import { ParentGuidancePosters } from './components/ParentGuidancePosters';
import { FAQSection } from './components/FAQSection';
import { BookingSection } from './components/BookingSection';
import { ChamberLocation } from './components/ChamberLocation';
import { Footer } from './components/Footer';
import { DoctorPhotoModal } from './components/DoctorPhotoModal';
import { Language } from './types';
import { Phone } from 'lucide-react';
import { WhatsAppIcon } from './components/WhatsAppIcon';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);
  const [customPhotoUrl, setCustomPhotoUrl] = useState<string | null>(null);

  const toggleLang = () => {
    setLang(prev => (prev === 'en' ? 'bn' : 'en'));
  };

  const scrollToBooking = () => {
    const el = document.getElementById('appointment');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      className={`min-h-screen bg-[#fcfdfe] text-[#143040] flex flex-col font-sans antialiased selection:bg-[#dff1f0] selection:text-[#0b4b59] ${
        lang === 'bn' ? 'font-bengali' : ''
      }`}
    >
      {/* Topbar & Sticky Navigation */}
      <Navbar
        lang={lang}
        onToggleLang={toggleLang}
        onOpenBooking={scrollToBooking}
      />

      <main className="flex-1">
        {/* Hero Section with Short Bilingual Text & Direct Action Buttons */}
        <Hero
          lang={lang}
          onOpenBooking={scrollToBooking}
          customPhotoUrl={customPhotoUrl}
          onOpenPhotoModal={() => setIsPhotoModalOpen(true)}
        />

        {/* Dedicated Call & WhatsApp Gradient Sections */}
        <CallWhatsAppCards lang={lang} />

        {/* Third Section: YouTube Shorts Video Showcase */}
        <VideoSection lang={lang} />

        {/* Clinical Qualifications & Metric Stats */}
        <StatsSection lang={lang} />

        {/* About Doctor Profile */}
        <AboutDoctor
          lang={lang}
          onOpenBooking={scrollToBooking}
        />

        {/* Clinical Services Section */}
        <ServicesSection
          lang={lang}
          onOpenBooking={scrollToBooking}
        />

        {/* Official Pediatric Care & Parent Awareness Posters */}
        <ParentGuidancePosters
          lang={lang}
          onOpenBooking={scrollToBooking}
        />

        {/* FAQ Section */}
        <FAQSection
          lang={lang}
          onOpenBooking={scrollToBooking}
        />

        {/* Highlighted, Simple Booking Form with Dropdown Options */}
        <BookingSection
          lang={lang}
        />

        {/* Chamber Contact & Google Maps */}
        <ChamberLocation
          lang={lang}
        />
      </main>

      {/* Footer */}
      <Footer lang={lang} />

      {/* Doctor Photo Modal */}
      <DoctorPhotoModal
        isOpen={isPhotoModalOpen}
        onClose={() => setIsPhotoModalOpen(false)}
        lang={lang}
        customPhotoUrl={customPhotoUrl}
        onSetPhotoUrl={setCustomPhotoUrl}
      />

      {/* Frosted-Glass Luxury Concierge Call & WhatsApp Dock */}
      <div className="fixed right-3.5 sm:right-5 bottom-4 sm:bottom-5 z-40 p-1.5 rounded-full bg-white/88 backdrop-blur-xl border border-[#dbe7ec] shadow-[0_14px_40px_rgba(10,45,64,0.18)] flex flex-col items-center gap-1.5">
        {/* Luxury Direct Call Icon Button */}
        <a
          href="tel:+919093964188"
          aria-label={lang === 'bn' ? 'সরাসরি কল করুন' : 'Call +91 9093964188'}
          title="Call +91 9093964188"
          className="group flex items-center justify-center rounded-full bg-gradient-to-br from-[#0b3d5c] via-[#0369a1] to-[#0284c7] hover:from-[#082c44] hover:to-[#0369a1] text-white h-11 w-11 shadow-[0_6px_16px_rgba(3,105,161,0.32)] transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
        >
          <Phone className="w-[18px] h-[18px] text-white shrink-0" />
        </a>

        {/* Luxury WhatsApp Icon Button */}
        <a
          href="https://wa.me/919093964188"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp +91 9093964188"
          title="WhatsApp +91 9093964188"
          className="group flex items-center justify-center rounded-full bg-gradient-to-br from-[#0e6b3f] via-[#15803d] to-[#16a34a] hover:from-[#0a5230] hover:to-[#15803d] text-white h-11 w-11 shadow-[0_6px_16px_rgba(22,163,74,0.34)] transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
        >
          <WhatsAppIcon className="w-[19px] h-[19px] text-white shrink-0" />
        </a>
      </div>
    </div>
  );
}

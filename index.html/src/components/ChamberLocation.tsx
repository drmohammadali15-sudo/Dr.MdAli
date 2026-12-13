import React from 'react';
import { DOCTOR_DATA } from '../data/translations';
import { Language } from '../types';
import { MapPin, Phone, Clock, ExternalLink, Navigation, Building } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ChamberLocationProps {
  lang: Language;
}

export const ChamberLocation: React.FC<ChamberLocationProps> = ({ lang }) => {
  return (
    <section id="contact" className="py-16 sm:py-22 bg-white border-b border-[#e4eef1] scroll-mt-16">
      <div className="max-w-[1160px] mx-auto px-5">
        {/* Section Head */}
        <div className="text-center max-w-[680px] mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center justify-center gap-2.5 text-[#0c6674] font-bold text-[10.5px] tracking-[2.2px] uppercase mb-2.5">
            <span className="w-6 h-px bg-gradient-to-r from-transparent to-[#c9973b]" />
            <span>{lang === 'bn' ? 'চেম্বারের অবস্থান ও ম্যাপ' : 'Chamber Location & Directions'}</span>
            <span className="w-6 h-px bg-gradient-to-l from-transparent to-[#c9973b]" />
          </div>

          <h2 className="font-display text-[28px] sm:text-[40px] font-bold leading-[1.14] text-[#0a2d40] tracking-[-0.015em] my-2 text-balance">
            {lang === 'bn' ? 'মিশন মেডিকেল সেন্টার, লালদিঘি' : 'Mission Medical Centre, Laldighi'}
          </h2>

          <p className="text-[14.5px] sm:text-[15px] text-[#5e7784] mt-2 mb-0">
            {lang === 'bn'
              ? 'ডা. মহম্মদ আলির বহরমপুর চেম্বার। আসার আগে ফোনে বা হোয়াটসঅ্যাপে সিরিয়াল নিশ্চিত করুন।'
              : 'Dr. Mohammad Ali’s Berhampore chamber. Confirm your token via phone or WhatsApp before visiting.'}
          </p>
        </div>

        {/* 4 Cohesive Luxury Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-9">
          {/* Card 1: Address */}
          <div className="group p-5 rounded-[20px] border border-[#e2ecef] bg-white hover:border-[#0c6674]/35 hover:shadow-[0_14px_32px_rgba(10,45,64,0.08)] transition-all duration-200 hover:-translate-y-0.5">
            <div className="w-10 h-10 rounded-xl bg-[#f1f7f9] ring-1 ring-[#0c6674]/15 grid place-items-center text-[#0c6674] group-hover:bg-[#0a2d40] group-hover:text-[#f0cf85] mb-3.5 transition-all duration-200">
              <MapPin className="w-4.5 h-4.5" />
            </div>
            <b className="block text-[#0a2d40] text-sm mb-1 font-extrabold">
              {lang === 'bn' ? 'চেম্বারের ঠিকানা' : 'Chamber Address'}
            </b>
            <span className="text-[12.5px] text-[#55707d] leading-relaxed block">
              Mission Medical Centre, Laldighi, Berhampore, Murshidabad – 742101
            </span>
          </div>

          {/* Card 2: Schedule */}
          <div className="group p-5 rounded-[20px] border border-[#e2ecef] bg-white hover:border-[#0c6674]/35 hover:shadow-[0_14px_32px_rgba(10,45,64,0.08)] transition-all duration-200 hover:-translate-y-0.5">
            <div className="w-10 h-10 rounded-xl bg-[#f1f7f9] ring-1 ring-[#0c6674]/15 grid place-items-center text-[#0c6674] group-hover:bg-[#0a2d40] group-hover:text-[#f0cf85] mb-3.5 transition-all duration-200">
              <Clock className="w-4.5 h-4.5" />
            </div>
            <b className="block text-[#0a2d40] text-sm mb-1 font-extrabold">
              {lang === 'bn' ? 'রোগী দেখার সময়' : 'Visiting Schedule'}
            </b>
            <span className="text-[12.5px] text-[#55707d] leading-relaxed block tabular-nums">
              <strong className="text-[#0a2d40] font-bold">Sunday to Saturday</strong>
              <br />
              10:00 AM – 02:00 PM
              <br />
              05:30 PM – 09:00 PM
            </span>
          </div>

          {/* Card 3: Direct Phone Call */}
          <a
            href={`tel:${DOCTOR_DATA.phone.replace(/\s+/g, '')}`}
            className="group p-5 rounded-[20px] bg-gradient-to-br from-[#0b3d5c] via-[#0369a1] to-[#0284c7] text-white ring-1 ring-white/15 shadow-[0_12px_28px_rgba(3,105,161,0.22)] hover:shadow-[0_16px_36px_rgba(3,105,161,0.32)] transition-all duration-200 hover:-translate-y-0.5 block active:scale-[0.98]"
          >
            <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md ring-1 ring-white/25 grid place-items-center text-white mb-3.5 group-hover:scale-105 transition-transform">
              <Phone className="w-4.5 h-4.5" />
            </div>
            <b className="block text-white text-sm mb-1 font-extrabold">
              {lang === 'bn' ? 'সরাসরি ফোন কল' : 'Direct Phone Call'}
            </b>
            <span className="font-mono tabular-nums font-extrabold text-white text-[15px] block mb-1">
              {DOCTOR_DATA.phone}
            </span>
            <span className="text-[11.5px] text-sky-100 block">
              {lang === 'bn' ? 'ক্লিনিকে সরাসরি কথা বলুন →' : 'Tap to call directly →'}
            </span>
          </a>

          {/* Card 4: WhatsApp Booking */}
          <a
            href="https://wa.me/919093964188"
            target="_blank"
            rel="noopener noreferrer"
            className="group p-5 rounded-[20px] bg-gradient-to-br from-[#0b4f32] via-[#15803d] to-[#16a34a] text-white ring-1 ring-white/15 shadow-[0_12px_28px_rgba(22,163,74,0.22)] hover:shadow-[0_16px_36px_rgba(22,163,74,0.32)] transition-all duration-200 hover:-translate-y-0.5 block active:scale-[0.98]"
          >
            <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md ring-1 ring-white/25 grid place-items-center text-white mb-3.5 group-hover:scale-105 transition-transform">
              <WhatsAppIcon className="w-4.5 h-4.5" />
            </div>
            <b className="block text-white text-sm mb-1 font-extrabold">
              {lang === 'bn' ? 'WhatsApp সিরিয়াল' : 'WhatsApp Serial'}
            </b>
            <span className="font-mono tabular-nums font-extrabold text-white text-[15px] block mb-1">
              {DOCTOR_DATA.phone}
            </span>
            <span className="text-[11.5px] text-emerald-100 block">
              {lang === 'bn' ? 'মেসেজ পাঠিয়ে টোকেন নিন →' : 'Chat & confirm token →'}
            </span>
          </a>
        </div>

        {/* 2-Column Equal-Height Building Photo & Google Map */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Chamber Exterior Photo */}
          <div className="border border-[#e0ebef] rounded-[22px] overflow-hidden bg-white shadow-[0_12px_34px_rgba(10,45,64,0.06)] flex flex-col justify-between group">
            <div className="px-5 py-4 border-b border-[#eaf1f4] flex items-center justify-between bg-[#fbfdfe]">
              <div className="flex items-center gap-2">
                <Building className="w-4 h-4 text-[#0c6674]" />
                <h3 className="font-bold text-[#0a2d40] text-sm sm:text-[15px]">
                  {lang === 'bn' ? 'মিশন মেডিকেল সেন্টার ভবন' : 'Mission Medical Centre Building'}
                </h3>
              </div>
              <span className="text-[11px] font-semibold text-[#637c88]">Laldighi View</span>
            </div>

            <div className="relative flex-1 bg-[#f2f6f8] flex items-center justify-center overflow-hidden p-2.5">
              <div className="relative w-full h-[380px] sm:h-[460px] rounded-[14px] overflow-hidden bg-[#eaf1f4] flex items-center justify-center">
                <img
                  src="/assets/aistudio/Vibrant_Kolkata_Medical_Centre_Alleyway_6774023e.webp"
                  alt="Mission Medical Centre Building Exterior - Laldighi, Berhampore"
                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="px-5 py-3.5 bg-[#fbfdfe] border-t border-[#eaf1f4] text-xs text-[#607a86] flex items-center justify-between">
              <span>{lang === 'bn' ? 'লালদিঘির কাছে ক্লিনিক ভবনটি অবস্থিত' : 'Located near Laldighi, Berhampore'}</span>
              <span className="font-mono tabular-nums text-[#0c6674] font-bold">PIN 742101</span>
            </div>
          </div>

          {/* Live Google Map */}
          <div className="border border-[#e0ebef] rounded-[22px] overflow-hidden bg-white shadow-[0_12px_34px_rgba(10,45,64,0.06)] flex flex-col justify-between">
            <div className="px-5 py-4 border-b border-[#eaf1f4] flex items-center justify-between bg-[#fbfdfe]">
              <div className="flex items-center gap-2">
                <Navigation className="w-4 h-4 text-[#0c6674]" />
                <h3 className="font-bold text-[#0a2d40] text-sm sm:text-[15px]">
                  {lang === 'bn' ? 'Google Maps নেভিগেশন' : 'Live Google Map Location'}
                </h3>
              </div>
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://www.google.com/maps/search/?api=1&query=Mission+Medical+Centre+Laldighi+Baharampur+Murshidabad+742101"
                className="text-xs font-bold text-[#0c6674] hover:text-[#0a2d40] flex items-center gap-1 transition-colors whitespace-nowrap"
              >
                <span>{lang === 'bn' ? 'বড় ম্যাপে খুলুন' : 'Open in Maps'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="relative flex-1 min-h-[380px] sm:min-h-[460px]">
              <iframe
                title="Google Maps Location - Mission Medical Centre Laldighi Baharampur"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '380px' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://maps.google.com/maps?q=Mission%20Medical%20Centre,%20Laldighi,%20Baharampur,%20Murshidabad,%20West%20Bengal%20742101&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full"
              />
            </div>

            <div className="px-5 py-3.5 bg-[#fbfdfe] border-t border-[#eaf1f4] text-xs text-[#607a86] flex items-center justify-between gap-2">
              <span className="truncate">Mission Medical Centre, Laldighi, Berhampore</span>
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://www.google.com/maps/dir/?api=1&destination=Mission+Medical+Centre+Laldighi+Baharampur"
                className="font-bold text-[#0c6674] hover:text-[#0a2d40] whitespace-nowrap transition-colors"
              >
                {lang === 'bn' ? 'দিকনির্দেশ →' : 'Directions →'}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

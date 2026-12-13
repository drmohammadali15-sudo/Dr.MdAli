import React from 'react';
import { Phone, ArrowRight } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { DOCTOR_DATA } from '../data/translations';
import { Language } from '../types';

interface CallWhatsAppCardsProps {
  lang: Language;
}

export const CallWhatsAppCards: React.FC<CallWhatsAppCardsProps> = ({ lang }) => {
  const cleanPhone = DOCTOR_DATA.phone.replace(/\s+/g, '');

  return (
    <section className="py-8 sm:py-11 bg-white border-b border-[#e4eef1]">
      <div className="max-w-[1160px] mx-auto px-5">
        {/* Compact Editorial Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-1.5 mb-6">
          <div>
            <p className="text-[10.5px] font-bold tracking-[2px] uppercase text-[#0c6674] mb-1">
              {lang === 'bn' ? 'তাৎক্ষণিক যোগাযোগ' : 'Instant Contact'}
            </p>
            <h2 className="font-display text-[22px] sm:text-[28px] font-bold text-[#0a2d40] tracking-[-0.015em] leading-tight">
              {lang === 'bn' ? 'সরাসরি কল অথবা WhatsApp সিরিয়াল' : 'Direct Call or WhatsApp Serial'}
            </h2>
          </div>
          <p className="text-xs sm:text-[13px] text-[#607a86] m-0">
            {lang === 'bn'
              ? 'রবিবার থেকে শনিবার · মিশন মেডিকেল সেন্টার'
              : 'Sunday to Saturday · Mission Medical Centre'}
          </p>
        </div>

        {/* 2 Compact, Luxury Gradient Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {/* Card 1: Direct Phone Call (Luxury Deep Ocean Gradient) */}
          <a
            href={`tel:${cleanPhone}`}
            className="group relative overflow-hidden rounded-[20px] p-4 sm:p-5 bg-gradient-to-br from-[#0b3d5c] via-[#0369a1] to-[#0284c7] text-white ring-1 ring-white/15 shadow-[0_12px_30px_rgba(3,105,161,0.20)] hover:shadow-[0_18px_38px_rgba(3,105,161,0.32)] transition-all duration-200 hover:-translate-y-1 active:scale-[0.99] flex flex-col justify-between gap-4"
          >
            {/* Subtle top luxury light sheen */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent pointer-events-none" />
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-sky-300/15 rounded-full blur-2xl pointer-events-none group-hover:scale-110 transition-transform duration-300" />

            <div className="relative z-10 flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-white/15 backdrop-blur-md ring-1 ring-white/25 grid place-items-center text-white shrink-0 shadow-[inset_0_1px_1px_rgba(255,255,255,0.3)] group-hover:scale-105 transition-transform duration-200">
                <Phone className="w-5 h-5 text-white" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-[17px] sm:text-[19px] font-extrabold text-white tracking-tight leading-snug truncate">
                    {lang === 'bn' ? 'সরাসরি ফোন কল' : 'Direct Phone Call'}
                  </h3>
                  <span className="text-[11px] font-semibold text-sky-200 whitespace-nowrap shrink-0">
                    {lang === 'bn' ? 'হেল্পলাইন' : 'Helpline'}
                  </span>
                </div>
                <p className="text-[12px] text-sky-100/90 mt-0.5 truncate">
                  {lang === 'bn'
                    ? 'সকাল ১০–২টা · সন্ধ্যা ৫:৩০–৯টা'
                    : '10:00 AM–2:00 PM · 5:30 PM–9:00 PM'}
                </p>
              </div>
            </div>

            <div className="relative z-10 flex items-center justify-between gap-3 py-2.5 px-4 min-h-[44px] rounded-xl bg-white text-[#0c4a6e] group-hover:bg-sky-50 font-extrabold text-sm sm:text-[15px] shadow-sm transition-colors">
              <span className="inline-flex items-center gap-2 font-mono tabular-nums whitespace-nowrap">
                <Phone className="w-4 h-4 text-[#0369a1] shrink-0" />
                <span>{DOCTOR_DATA.phone}</span>
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0369a1] whitespace-nowrap">
                <span>{lang === 'bn' ? 'কল করুন' : 'Call Now'}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </div>
          </a>

          {/* Card 2: WhatsApp Serial (Luxury Deep Emerald Gradient) */}
          <a
            href={`https://wa.me/919093964188?text=${encodeURIComponent(
              'Hello Dr. Mohammad Ali Chamber (Mission Medical Centre), I want to book an appointment serial for my child.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative overflow-hidden rounded-[20px] p-4 sm:p-5 bg-gradient-to-br from-[#0b4f32] via-[#15803d] to-[#16a34a] text-white ring-1 ring-white/15 shadow-[0_12px_30px_rgba(22,163,74,0.20)] hover:shadow-[0_18px_38px_rgba(22,163,74,0.32)] transition-all duration-200 hover:-translate-y-1 active:scale-[0.99] flex flex-col justify-between gap-4"
          >
            {/* Subtle top luxury light sheen */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent pointer-events-none" />
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-emerald-300/15 rounded-full blur-2xl pointer-events-none group-hover:scale-110 transition-transform duration-300" />

            <div className="relative z-10 flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-white/15 backdrop-blur-md ring-1 ring-white/25 grid place-items-center text-white shrink-0 shadow-[inset_0_1px_1px_rgba(255,255,255,0.3)] group-hover:scale-105 transition-transform duration-200">
                <WhatsAppIcon className="w-5 h-5 text-white" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-[17px] sm:text-[19px] font-extrabold text-white tracking-tight leading-snug truncate">
                    {lang === 'bn' ? 'WhatsApp সিরিয়াল' : 'WhatsApp Serial'}
                  </h3>
                  <span className="text-[11px] font-semibold text-emerald-200 whitespace-nowrap shrink-0">
                    {lang === 'bn' ? 'দ্রুত বুকিং' : 'Fast Token'}
                  </span>
                </div>
                <p className="text-[12px] text-emerald-100/90 mt-0.5 truncate">
                  {lang === 'bn'
                    ? 'মেসেজ পাঠিয়ে তাৎক্ষণিক সিরিয়াল নিশ্চিত করুন'
                    : 'Instant token & schedule confirmation via chat'}
                </p>
              </div>
            </div>

            <div className="relative z-10 flex items-center justify-between gap-3 py-2.5 px-4 min-h-[44px] rounded-xl bg-white text-[#14532d] group-hover:bg-emerald-50 font-extrabold text-sm sm:text-[15px] shadow-sm transition-colors">
              <span className="inline-flex items-center gap-2 whitespace-nowrap">
                <WhatsAppIcon className="w-4 h-4 text-[#15803d] shrink-0" />
                <span>{lang === 'bn' ? 'WhatsApp বার্তা' : 'Chat on WhatsApp'}</span>
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#15803d] whitespace-nowrap">
                <span>{lang === 'bn' ? 'খুলুন' : 'Message'}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};

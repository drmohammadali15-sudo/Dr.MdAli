import React from 'react';
import { DOCTOR_DATA } from '../data/translations';
import { Language } from '../types';
import { MapPin, Phone, Calendar } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FooterProps {
  lang: Language;
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  return (
    <footer className="relative bg-gradient-to-b from-[#092738] via-[#071f2e] to-[#051621] text-[#d7e7eb] pt-12 pb-8">
      {/* Subtle Champagne-Gold Top Accent Line */}
      <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#c9973b]/60 to-transparent" />

      <div className="max-w-[1160px] mx-auto px-5">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/10">
          {/* Doctor Identity (No plus icon) */}
          <div className="md:col-span-5">
            <div className="mb-3">
              <strong className="font-display text-white text-2xl font-bold tracking-[-0.01em] block">
                {lang === 'bn' ? DOCTOR_DATA.nameBn : 'Dr. Md Ali'}
              </strong>
              <span className="text-[11px] font-bold uppercase tracking-[1.6px] text-[#f0cf85] block mt-0.5">
                {lang === 'bn' ? 'শিশু রোগ বিশেষজ্ঞ · ডিএম (PICU)' : 'Pediatrician · DM (PICU)'}
              </span>
            </div>

            <p className="text-[13px] text-[#a9c2ca] leading-[1.7] mb-4">
              {lang === 'bn'
                ? 'শিশু রোগ বিশেষজ্ঞ · MBBS (Cal), MD (Pediatrics), DM (Pediatric Intensive Care)। কলকাতা মেডিকেল কলেজ ও হাসপাতালে সংযুক্ত।'
                : 'Senior Pediatrician · MBBS (Cal), MD (Pediatrics), DM (Pediatric Intensive Care). Attached to Kolkata Medical College & Hospital.'}
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={`tel:${DOCTOR_DATA.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/10 hover:bg-[#0284c7] text-sky-100 hover:text-white border border-white/15 hover:border-transparent text-xs font-semibold font-mono tabular-nums transition-all duration-200 hover:-translate-y-0.5"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{DOCTOR_DATA.phone}</span>
              </a>
              <a
                href="https://wa.me/919093964188"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-emerald-500/15 hover:bg-[#16a34a] text-emerald-200 hover:text-white border border-emerald-400/25 hover:border-transparent text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Chamber Location & Days */}
          <div className="md:col-span-4">
            <strong className="text-white text-sm font-bold mb-2.5 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#f0cf85]" />
              <span>{lang === 'bn' ? 'চেম্বারের ঠিকানা ও সময়' : 'Chamber Location & Schedule'}</span>
            </strong>
            <p className="text-[13px] text-[#a9c2ca] leading-relaxed mb-2.5">
              Mission Medical Centre, Laldighi, Berhampore, Murshidabad, West Bengal – 742101
            </p>
            <div className="text-xs text-[#cde1e7] flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-[#f0cf85]" />
              <span>
                {lang === 'bn'
                  ? 'প্রতি রবিবার থেকে শনিবার (সপ্তাহের ৭ দিন)'
                  : 'Sunday to Saturday (All 7 Days)'}
              </span>
            </div>
          </div>

          {/* Important Medical Notice */}
          <div className="md:col-span-3">
            <strong className="text-white text-sm font-bold block mb-2.5">
              {lang === 'bn' ? 'জরুরি বিজ্ঞপ্তি' : 'Important Notice'}
            </strong>
            <p className="text-[12px] text-[#92adb7] leading-relaxed m-0">
              {lang === 'bn'
                ? 'ওয়েবসাইটের তথ্য চিকিৎসকের সরাসরি পরামর্শের বিকল্প নয়। জরুরি পরিস্থিতিতে অবিলম্বে নিকটস্থ হাসপাতালের ইমার্জেন্সিতে যোগাযোগ করুন।'
                : 'Website content is for patient awareness and serial booking only. In an emergency, please visit the nearest hospital immediately.'}
            </p>
          </div>
        </div>

        {/* Quiet Copyright Bar */}
        <div className="pt-6 text-[11.5px] text-[#8ba5b0] flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <div>
            © {new Date().getFullYear()} {DOCTOR_DATA.name} · Mission Medical Centre, Berhampore.
          </div>
          <div className="text-[#f0cf85]/80 font-medium">
            MBBS (Cal) · MD (Pediatrics) · DM (PICU)
          </div>
        </div>
      </div>
    </footer>
  );
};

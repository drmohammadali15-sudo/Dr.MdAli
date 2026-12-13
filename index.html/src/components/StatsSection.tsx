import React from 'react';
import { Language } from '../types';
import { Award, GraduationCap, HeartPulse, Building2 } from 'lucide-react';

interface StatsSectionProps {
  lang: Language;
}

export const StatsSection: React.FC<StatsSectionProps> = ({ lang }) => {
  const metrics = [
    {
      icon: Award,
      value: '20+',
      mono: true,
      titleEn: 'Years Experience',
      titleBn: 'বছরের অভিজ্ঞতা',
      subEn: 'Pediatric Healthcare',
      subBn: 'শিশু চিকিৎসা ও যত্ন',
    },
    {
      icon: GraduationCap,
      value: 'MBBS (Cal)',
      mono: false,
      titleEn: 'Calcutta University',
      titleBn: 'কলকাতা বিশ্ববিদ্যালয়',
      subEn: 'Medical Degree',
      subBn: 'মেডিকেল ডিগ্রি',
    },
    {
      icon: HeartPulse,
      value: 'MD & DM',
      mono: false,
      titleEn: 'Pediatric Intensive Care',
      titleBn: 'শিশু নিবিড় পরিচর্যা',
      subEn: 'Super-Specialty PICU',
      subBn: 'সুপার স্পেশালিটি (PICU)',
    },
    {
      icon: Building2,
      value: 'Kolkata Medical',
      mono: false,
      titleEn: 'College & Hospital',
      titleBn: 'কলেজ ও হাসপাতাল',
      subEn: 'Hospital Attachment',
      subBn: 'হাসপাতালে সংযুক্ত',
    },
  ];

  return (
    <section className="py-12 sm:py-16 bg-white border-b border-[#e2ecef]">
      <div className="max-w-[1160px] mx-auto px-5">
        {/* Unified Architectural Luxury Metrics Bar */}
        <div className="rounded-[24px] bg-white border border-[#e2ecef] shadow-[0_14px_40px_rgba(10,45,64,0.06)] grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#eaf1f4] overflow-hidden mb-10">
          {metrics.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="group p-6 sm:p-7 text-center hover:bg-[#f7fbfc] transition-colors duration-200 flex flex-col items-center justify-center"
              >
                <div className="w-10 h-10 mb-3 rounded-xl bg-[#f1f7f9] ring-1 ring-[#0c6674]/15 grid place-items-center text-[#0c6674] group-hover:bg-[#0a2d40] group-hover:text-[#f0cf85] transition-all duration-200">
                  <Icon className="w-4.5 h-4.5" />
                </div>
                <strong
                  className={`font-display text-[23px] sm:text-[28px] text-[#0a2d40] font-bold block leading-tight tracking-[-0.01em] ${
                    item.mono ? 'tabular-nums' : ''
                  }`}
                >
                  {item.value}
                </strong>
                <span className="text-[13px] text-[#355260] block mt-1.5 font-bold">
                  {lang === 'bn' ? item.titleBn : item.titleEn}
                </span>
                <span className="text-[11.5px] text-[#738d99] block mt-0.5">
                  {lang === 'bn' ? item.subBn : item.subEn}
                </span>
              </div>
            );
          })}
        </div>

        {/* Doctor's Credentials Landscape Banner (Full Unclipped 16:9 Ratio) */}
        <div className="group max-w-[920px] mx-auto rounded-[24px] overflow-hidden p-1.5 bg-gradient-to-r from-[#d9c28d]/45 via-[#e4eff2] to-[#0c6674]/25 shadow-[0_12px_34px_rgba(10,45,64,0.07)] hover:shadow-[0_18px_44px_rgba(10,45,64,0.12)] transition-all duration-300">
          <div className="rounded-[18px] overflow-hidden bg-white">
            <img
              src="/assets/aistudio/pediatrician_variant_3_c49ec288.webp"
              alt="Dr. Mohammad Ali - Pediatrician Credentials Banner: MBBS (Cal), MD Pediatric, DM Pediatric Intensive Care, Experience 20 Years"
              className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.01]"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

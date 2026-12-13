import React from 'react';
import { Language } from '../types';
import { Award, Hospital, Calendar, Stethoscope, ArrowRight, ShieldCheck } from 'lucide-react';

interface AboutDoctorProps {
  lang: Language;
  onOpenBooking: () => void;
}

export const AboutDoctor: React.FC<AboutDoctorProps> = ({ lang, onOpenBooking }) => {
  const credentials = [
    {
      icon: Award,
      title: 'MBBS (Cal)',
      sub: 'Calcutta Medical College',
    },
    {
      icon: Stethoscope,
      title: 'MD (Pediatrics)',
      sub: 'Comprehensive Child Care',
    },
    {
      icon: ShieldCheck,
      title: 'DM (Pediatric Intensive Care)',
      sub: 'Critical PICU Super-Specialty',
    },
    {
      icon: Hospital,
      title: 'Kolkata Medical College',
      sub: 'Premier Hospital Faculty',
    },
  ];

  return (
    <section id="about" className="py-16 sm:py-22 bg-[#f6f9fa] border-b border-[#e4eef1] scroll-mt-16">
      <div className="max-w-[1160px] mx-auto px-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Official Dr. Mohammad Ali Pediatric Care Poster */}
          <div className="lg:col-span-5">
            <div className="rounded-[26px] p-2.5 bg-white border border-[#e0ebef] shadow-[0_18px_48px_rgba(10,45,64,0.08)] hover:shadow-[0_24px_58px_rgba(10,45,64,0.13)] transition-all duration-300 group">
              <div className="rounded-[20px] overflow-hidden bg-white">
                <img
                  src="/assets/aistudio/Dr._Mohammad_Ali_Pediatric_Care_Poster_27b59069.webp"
                  alt="Dr. Mohammad Ali - Pediatrician in Berhampore Official Clinic Poster"
                  className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.02]"
                  loading="lazy"
                />
                <div className="px-4 py-3.5 bg-[#fbfdfe] border-t border-[#e8f0f2] flex items-center justify-between gap-2 text-xs text-[#5b7480]">
                  <span className="font-bold text-[#0a2d40]">
                    {lang === 'bn' ? 'ডা. মহম্মদ আলি · শিশু বিশেষজ্ঞ' : 'Dr. Mohammad Ali · Pediatrician'}
                  </span>
                  <span className="text-[11.5px] text-[#0c6674] font-semibold">Laldighi · Berhampore</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Credentials & Chamber Summary */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 text-[#0c6674] font-bold text-[10.5px] tracking-[2.2px] uppercase mb-2.5">
              <span className="w-6 h-px bg-gradient-to-r from-[#c9973b] to-[#0c6674]" />
              <span>{lang === 'bn' ? 'ডাক্তারের পরিচিতি ও যোগ্যতা' : 'Doctor Credentials & Care'}</span>
            </div>

            <h2 className="font-display text-[28px] sm:text-[40px] font-bold leading-[1.14] text-[#0a2d40] tracking-[-0.015em] mb-4 text-balance">
              {lang === 'bn' ? 'ডা. মহম্মদ আলি — শিশু রোগ বিশেষজ্ঞ' : 'Dr. Mohammad Ali — Pediatrician'}
            </h2>

            <div className="space-y-4 mb-7">
              <p className="m-0 text-[15px] sm:text-[15.5px] text-[#415c6a] leading-[1.75]">
                <strong className="text-[#0a2d40]">Dr. Mohammad Ali</strong> is a distinguished Pediatrician in Berhampore with{' '}
                <strong className="text-[#0a2d40]">20 years of clinical experience</strong>, attached to{' '}
                <strong className="text-[#0a2d40]">Kolkata Medical College & Hospital</strong>. Holding MBBS (Cal), MD (Pediatrics), and DM (Pediatric Intensive Care), he offers attentive, evidence-based care for every stage of childhood.
              </p>
              <div className="h-px bg-gradient-to-r from-[#dce8ec] via-[#e6f0f3] to-transparent" />
              <p className="m-0 font-bengali text-[15px] sm:text-[15.5px] text-[#415c6a] leading-[1.8]">
                <strong className="text-[#0a2d40]">ডা. মহম্মদ আলি</strong> বহরমপুরের অন্যতম অভিজ্ঞ শিশু রোগ বিশেষজ্ঞ — MBBS (Cal), MD (Pediatrics) ও DM (Pediatric Intensive Care) ডিগ্রিধারী এবং{' '}
                <strong className="text-[#0a2d40]">কলকাতা মেডিকেল কলেজ ও হাসপাতালে</strong> সংযুক্ত। নবজাতক থেকে কিশোর বয়স পর্যন্ত জ্বর, সর্দি-কাশি, শ্বাসকষ্ট, ব্যথাহীন টিকাদান ও শারীরিক বৃদ্ধির বিশ্বস্ত চিকিৎসা তিনি প্রদান করেন।
              </p>
            </div>

            {/* 4 Refined Porcelain Credential Tiles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6">
              {credentials.map((cred, idx) => {
                const Icon = cred.icon;
                return (
                  <div
                    key={idx}
                    className="p-4 rounded-[18px] bg-white border border-[#e2ecef] hover:border-[#0c6674]/35 hover:shadow-[0_10px_28px_rgba(10,45,64,0.08)] hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-3.5 group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#f1f7f9] ring-1 ring-[#0c6674]/15 text-[#0c6674] group-hover:bg-[#0a2d40] group-hover:text-[#f0cf85] grid place-items-center shrink-0 transition-all duration-200">
                      <Icon className="w-4.5 h-4.5" />
                    </div>
                    <div className="min-w-0">
                      <b className="text-[14px] text-[#0a2d40] block font-bold leading-snug truncate">
                        {cred.title}
                      </b>
                      <span className="text-xs text-[#607a86] block truncate">{cred.sub}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Clean Chamber Days Strip */}
            <div className="p-4 sm:p-5 rounded-[20px] bg-white border border-[#dfeaee] flex flex-wrap items-center justify-between gap-4 shadow-[0_8px_24px_rgba(10,45,64,0.05)]">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#fbf6ea] ring-1 ring-[#e3ca90]/60 grid place-items-center text-[#b88625] shrink-0">
                  <Calendar className="w-4.5 h-4.5" />
                </div>
                <div>
                  <strong className="text-sm text-[#0a2d40] block font-bold">
                    {lang === 'bn'
                      ? 'প্রতি রবিবার থেকে শনিবার (সপ্তাহের ৭ দিন)'
                      : 'Sunday to Saturday (Open All 7 Days)'}
                  </strong>
                  <span className="text-xs text-[#607a86]">
                    Mission Medical Centre, Laldighi, Berhampore · PIN 742101
                  </span>
                </div>
              </div>

              <button
                onClick={onOpenBooking}
                type="button"
                className="group inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 min-h-[42px] bg-gradient-to-r from-[#0a2d40] to-[#0c6674] hover:from-[#072130] hover:to-[#095360] text-white font-bold text-xs cursor-pointer shadow-xs active:scale-95 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
              >
                <span>{lang === 'bn' ? 'সিরিয়াল বুক করুন' : 'Book Serial'}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#f0cf85] group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

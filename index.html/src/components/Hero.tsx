import React, { useState } from 'react';
import { Language } from '../types';
import { Camera, CheckCircle2, MapPin, Calendar, Award, ArrowRight } from 'lucide-react';

interface HeroProps {
  lang: Language;
  onOpenBooking: () => void;
  customPhotoUrl: string | null;
  onOpenPhotoModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  lang,
  onOpenBooking,
  customPhotoUrl,
  onOpenPhotoModal,
}) => {
  const [langTab, setLangTab] = useState<'both' | 'en' | 'bn'>('both');

  const defaultPhotoUrl = '/assets/aistudio/Essential_Pediatric_Care_Poster_8c4fc669.webp';
  const activePhoto = customPhotoUrl || defaultPhotoUrl;

  return (
    <section
      id="home"
      className="relative overflow-hidden py-9 sm:py-14 lg:py-20 border-b border-[#e4eef1]"
      style={{
        background:
          'radial-gradient(ellipse 55% 45% at 84% 16%, rgba(201, 151, 59, 0.08), transparent 65%), radial-gradient(ellipse 60% 50% at 15% 85%, rgba(12, 102, 116, 0.07), transparent 70%), linear-gradient(180deg, #ffffff 0%, #f7fafb 100%)',
      }}
    >
      <div className="max-w-[1160px] mx-auto px-5 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-16 items-center">
          {/* Left Column (7 cols on desktop, second on mobile so doctor photo leads front page) */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            {/* Clean Editorial Kicker */}
            <div className="inline-flex items-center gap-2.5 text-[#0c6674] font-bold text-[11px] tracking-[2.4px] uppercase mb-3.5">
              <span className="w-7 h-px bg-gradient-to-r from-[#c9973b] to-[#0c6674]" />
              <span>
                {lang === 'bn' ? 'শিশু বিশেষজ্ঞ · বহরমপুর' : 'Pediatrician · Berhampore'}
              </span>
            </div>

            {/* Bespoke Luxury Doctor Name & Headline */}
            <h1 className="font-display text-[36px] sm:text-[48px] lg:text-[56px] font-bold leading-[1.08] tracking-[-0.02em] text-[#0a2d40] mb-3.5 text-balance">
              {lang === 'bn' ? (
                <>
                  ডা. মহম্মদ আলি
                  <span className="block mt-2 font-sans text-[20px] sm:text-[25px] font-semibold tracking-normal text-[#0c6674]">
                    শিশুর সুস্থতায় অভিজ্ঞ চিকিৎসা
                  </span>
                </>
              ) : (
                <>
                  Dr. Md Ali
                  <span className="block mt-2 font-sans text-[19px] sm:text-[24px] font-semibold tracking-[-0.01em] text-[#0c6674]">
                    Expert Pediatric Care for Children
                  </span>
                </>
              )}
            </h1>

            {/* Highlighted Milestone Callout (Champagne-Gold Editorial Strip) */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#fcf8ee] via-[#faf3e1] to-white border border-[#e3ca90]/75 text-[#0a2d40] font-semibold text-xs sm:text-[13.5px] mb-6 shadow-[0_4px_16px_rgba(201,151,59,0.08)]">
              <Award className="w-4 h-4 text-[#b88625] shrink-0" />
              <span>West Bengal এর প্রথম DM doctor Md Ali</span>
            </div>

            {/* Short & Premium Bilingual Overview Card */}
            <div className="bg-white/95 border border-[#dfeaee] rounded-[22px] p-5 sm:p-6 mb-6 shadow-[0_12px_34px_rgba(10,45,64,0.06)]">
              {/* Language Switcher Header */}
              <div className="flex items-center justify-between pb-3.5 mb-3.5 border-b border-[#eaf1f4] flex-wrap gap-2">
                <span className="text-[11px] font-bold text-[#617985] uppercase tracking-[1.4px]">
                  {lang === 'bn' ? 'সংক্ষিপ্ত পরিচিতি' : 'Doctor Overview'}
                </span>

                <div className="inline-flex p-0.5 rounded-lg bg-[#f0f5f7] text-xs font-semibold gap-0.5">
                  <button
                    type="button"
                    onClick={() => setLangTab('both')}
                    className={`px-2.5 py-1 rounded-md transition-all cursor-pointer whitespace-nowrap ${
                      langTab === 'both'
                        ? 'bg-[#0a2d40] text-white shadow-2xs font-bold'
                        : 'text-[#526c78] hover:text-[#0a2d40]'
                    }`}
                  >
                    Both · উভয়
                  </button>
                  <button
                    type="button"
                    onClick={() => setLangTab('en')}
                    className={`px-2.5 py-1 rounded-md transition-all cursor-pointer whitespace-nowrap ${
                      langTab === 'en'
                        ? 'bg-[#0a2d40] text-white shadow-2xs font-bold'
                        : 'text-[#526c78] hover:text-[#0a2d40]'
                    }`}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => setLangTab('bn')}
                    className={`px-2.5 py-1 rounded-md transition-all cursor-pointer whitespace-nowrap font-bengali ${
                      langTab === 'bn'
                        ? 'bg-[#0a2d40] text-white shadow-2xs font-bold'
                        : 'text-[#526c78] hover:text-[#0a2d40]'
                    }`}
                  >
                    বাংলা
                  </button>
                </div>
              </div>

              {/* Premium Short English Paragraph */}
              {(langTab === 'both' || langTab === 'en') && (
                <div>
                  {langTab === 'both' && (
                    <div className="text-[10px] font-extrabold uppercase tracking-[1.6px] text-[#0c6674] mb-1">
                      English
                    </div>
                  )}
                  <p className="m-0 text-[13.5px] sm:text-[14.5px] text-[#35505e] leading-[1.7]">
                    <strong className="text-[#0a2d40] font-bold">Dr. Mohammad Ali</strong> is a senior Pediatrician in Berhampore —{' '}
                    <strong className="text-[#0a2d40] font-semibold">MBBS (Cal), MD (Pediatrics), DM (PICU)</strong>, attached to{' '}
                    <strong className="text-[#0a2d40] font-semibold">Kolkata Medical College & Hospital</strong>. Trusted care for newborns to teens, fevers, vaccinations, and healthy growth.
                  </p>
                </div>
              )}

              {/* Subtle Hairline Divider */}
              {langTab === 'both' && (
                <div className="my-3.5 h-px bg-gradient-to-r from-transparent via-[#dce8ec] to-transparent" />
              )}

              {/* Premium Short Bangla Paragraph */}
              {(langTab === 'both' || langTab === 'bn') && (
                <div className="font-bengali">
                  {langTab === 'both' && (
                    <div className="text-[11px] font-bold text-[#0c6674] mb-1">
                      বাংলা
                    </div>
                  )}
                  <p className="m-0 text-[14px] sm:text-[15px] text-[#35505e] leading-[1.78]">
                    বহরমপুরের বিশিষ্ট শিশু রোগ বিশেষজ্ঞ <strong className="text-[#0a2d40] font-bold">ডা. মহম্মদ আলি</strong> —{' '}
                    <strong className="text-[#0a2d40] font-semibold">MBBS (Cal), MD (Pediatrics), DM (PICU)</strong>।{' '}
                    <strong className="text-[#0a2d40] font-semibold">কলকাতা মেডিকেল কলেজ ও হাসপাতালে</strong> সংযুক্ত; নবজাতক ও শিশুদের জ্বর, সর্দি-কাশি, ব্যথাহীন টিকাদান ও শারীরিক বৃদ্ধির নির্ভরযোগ্য চিকিৎসা।
                  </p>
                </div>
              )}

              {/* Clean Chamber Info Strip (Sunday to Saturday) */}
              <div className="mt-4 pt-3.5 border-t border-[#eaf1f4] flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#0a2d40]">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#c9973b] shrink-0" />
                  <span>
                    {lang === 'bn'
                      ? 'মিশন মেডিকেল সেন্টার, লালদিঘি, বহরমপুর'
                      : 'Mission Medical Centre, Laldighi, Berhampore'}
                  </span>
                </span>
                <span className="flex items-center gap-1.5 text-[#0c6674]">
                  <Calendar className="w-3.5 h-3.5 text-[#0c6674] shrink-0" />
                  <span>
                    {lang === 'bn'
                      ? 'রবিবার থেকে শনিবার (প্রতিদিন)'
                      : 'Sunday to Saturday (Daily)'}
                  </span>
                </span>
              </div>
            </div>

            {/* Single Primary Luxury CTA Button */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenBooking}
                className="group inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 min-h-[46px] bg-gradient-to-r from-[#0a2d40] via-[#0d4d63] to-[#0c6674] hover:from-[#072130] hover:to-[#0a5460] active:scale-[0.98] text-white font-bold text-sm tracking-wide ring-1 ring-[#c9973b]/35 shadow-[0_12px_28px_rgba(10,45,64,0.22)] hover:shadow-[0_16px_34px_rgba(10,45,64,0.32)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
              >
                <span>{lang === 'bn' ? 'অনলাইন সিরিয়াল বুকিং' : 'Book Serial Appointment'}</span>
                <ArrowRight className="w-4 h-4 text-[#f0cf85] group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Quiet Editorial Trust Signals */}
            <div className="flex items-center gap-x-5 gap-y-2 mt-5 text-[#5b7480] text-xs sm:text-[13px] flex-wrap font-medium">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#0c6674] shrink-0" />
                <span>{lang === 'bn' ? '২০+ বছরের অভিজ্ঞতা' : '20+ Years Experience'}</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#0c6674] shrink-0" />
                <span>{lang === 'bn' ? 'কলকাতা মেডিকেল কলেজ' : 'Kolkata Medical College'}</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#0c6674] shrink-0" />
                <span>{lang === 'bn' ? 'রবি–শনিবার খোলা' : 'Sunday to Saturday'}</span>
              </span>
            </div>
          </div>

          {/* Right Column (5 cols on desktop, first on mobile front page): Signature Arched Luxury Portrait */}
          <div className="lg:col-span-5 order-1 lg:order-2 relative flex items-center justify-center">
            {/* Soft luxury porcelain halo */}
            <div className="absolute inset-4 bg-gradient-to-tr from-[#0c6674]/15 via-[#c9973b]/10 to-teal-200/20 rounded-full blur-2xl pointer-events-none" />

            {/* Signature Arched Portrait Frame with Brushed Gold Rim */}
            <div className="relative w-full max-w-[344px] sm:max-w-[372px] p-2.5 rounded-[180px_180px_28px_28px] bg-white ring-1 ring-[#d9c28d]/60 shadow-[0_28px_70px_rgba(10,45,64,0.12)] hover:shadow-[0_34px_80px_rgba(10,45,64,0.18)] transition-all duration-300 group">
              <div className="w-full rounded-[168px_168px_20px_20px] overflow-hidden relative bg-[#eef4f6] aspect-[3/4] max-h-[476px]">
                <img
                  src={activePhoto}
                  alt="Dr. Mohammad Ali - Pediatrician in Berhampore"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  loading="eager"
                />

                {/* Measured Luxury Scrim for Portrait Text */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071f2e] via-[#0a2d40]/85 to-transparent p-5 text-white pt-16">
                  <div className="text-[10px] font-bold uppercase tracking-[2px] text-[#f0cf85] mb-1">
                    20 Years Experience
                  </div>
                  <strong className="font-display text-xl sm:text-[22px] font-bold block leading-tight">
                    {lang === 'bn' ? 'ডা. মহম্মদ আলি' : 'Dr. Mohammad Ali'}
                  </strong>
                  <span className="text-xs text-teal-100/95 block mt-1 font-medium">
                    MBBS (Cal), MD (Pediatrics), DM (PICU)
                  </span>
                  <span className="text-[11px] text-slate-300 block mt-0.5">
                    Kolkata Medical College & Hospital
                  </span>
                </div>

                {/* Centered Photos Switcher (Never Clipped by Arch) */}
                <button
                  onClick={onOpenPhotoModal}
                  type="button"
                  className="absolute top-4 left-1/2 -translate-x-1/2 px-3.5 py-1.5 bg-[#0a2d40]/75 hover:bg-[#0a2d40]/95 active:scale-95 text-white rounded-full text-xs font-semibold flex items-center gap-1.5 cursor-pointer backdrop-blur-md ring-1 ring-white/25 transition-all shadow-md whitespace-nowrap"
                  title="View / Change Photos"
                >
                  <Camera className="w-3.5 h-3.5 text-[#f0cf85]" />
                  <span>{lang === 'bn' ? 'পোস্টার' : 'Photos'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

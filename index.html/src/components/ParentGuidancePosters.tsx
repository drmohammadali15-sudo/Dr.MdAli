import React, { useState, useEffect } from 'react';
import { ZoomIn, X, ArrowRight } from 'lucide-react';
import { Language } from '../types';

interface ParentGuidancePostersProps {
  lang: Language;
  onOpenBooking: () => void;
}

const POSTERS = [
  {
    id: 'chamber-specialist',
    number: '01',
    url: '/assets/aistudio/Pediatric_Specialist_Medical_Poster_with_Timings_3153b9d6.webp',
    kickerEn: 'Official Chamber Guide',
    kickerBn: 'চেম্বার পরিচিতি',
    titleEn: 'Complete Child Health & Care',
    titleBn: 'শিশুর বৃদ্ধি, পুষ্টি ও টিকাদান',
    descEn: 'Growth tracking, vaccinations, nutrition, and specialized pediatric care in Laldighi, Berhampore.',
    descBn: 'লালদিঘি, বহরমপুরে শিশুর শারীরিক বৃদ্ধি, টিকাদান, পুষ্টি ও জটিল রোগের নির্ভরযোগ্য চিকিৎসা।',
  },
  {
    id: 'fatigue-awareness',
    number: '02',
    url: '/assets/aistudio/Pediatric_Care_Awareness_Poster_9264a3e7.webp',
    kickerEn: 'Health Awareness',
    kickerBn: 'স্বাস্থ্য সচেতনতা',
    titleEn: 'Frequent Fatigue in Children',
    titleBn: 'শিশুর বারবার ক্লান্তি ও দুর্বলতা',
    descEn: 'Identifying vitamin deficiencies, digestive issues, low immunity, and breathing concerns early.',
    descBn: 'ভিটামিনের ঘাটতি, হজমের সমস্যা, রোগ প্রতিরোধ ক্ষমতা ও শ্বাসকষ্টের সঠিক কারণ নির্ণয়।',
  },
  {
    id: 'fever-first-aid',
    number: '03',
    url: '/assets/aistudio/_____________________________________2b7b0efd.webp',
    kickerEn: 'Parent Fever Guide',
    kickerBn: 'অভিভাবক নির্দেশিকা',
    titleEn: 'Home Care During Child Fever',
    titleBn: 'বাচ্চার জ্বর হলে করণীয়',
    descEn: 'Essential first-step home care tips and when to consult Dr. Mohammad Ali promptly.',
    descBn: 'জ্বরের প্রাথমিক ঘরোয়া পরিচর্যা এবং কখন দ্রুত শিশু বিশেষজ্ঞের পরামর্শ নেবেন।',
  },
];

export const ParentGuidancePosters: React.FC<ParentGuidancePostersProps> = ({
  lang,
  onOpenBooking,
}) => {
  const [activePoster, setActivePoster] = useState<(typeof POSTERS)[number] | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePoster(null);
    };
    if (activePoster) {
      document.addEventListener('keydown', onKeyDown);
    }
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [activePoster]);

  return (
    <section className="py-16 sm:py-22 bg-[#f6f9fa] border-b border-[#e4eef1]">
      <div className="max-w-[1160px] mx-auto px-5">
        {/* Editorial Section Header */}
        <div className="text-center max-w-[660px] mx-auto mb-10 sm:mb-13">
          <div className="inline-flex items-center justify-center gap-2.5 text-[#0c6674] font-bold text-[10.5px] tracking-[2.2px] uppercase mb-2.5">
            <span className="w-6 h-px bg-gradient-to-r from-transparent to-[#c9973b]" />
            <span>{lang === 'bn' ? 'অভিভাবক নির্দেশিকা ও পোস্টার' : 'Parent Care Guides & Posters'}</span>
            <span className="w-6 h-px bg-gradient-to-l from-transparent to-[#c9973b]" />
          </div>

          <h2 className="font-display text-[28px] sm:text-[40px] font-bold leading-[1.15] text-[#0a2d40] tracking-[-0.015em] my-2 text-balance">
            {lang === 'bn' ? 'শিশু স্বাস্থ্য সচেতনতা গাইড' : 'Essential Child Health Guides'}
          </h2>

          <p className="text-[14px] sm:text-[15px] text-[#5e7784] mt-2 mb-0">
            {lang === 'bn'
              ? 'ডা. মহম্মদ আলির অফিসিয়াল স্বাস্থ্য নির্দেশিকা—বড় করে দেখতে যেকোনো পোস্টারে ট্যাপ করুন।'
              : 'Official pediatric awareness posters by Dr. Mohammad Ali. Tap any poster to inspect in full detail.'}
          </p>
        </div>

        {/* 3-Column Balanced Luxury Vertical Poster Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
          {POSTERS.map(poster => (
            <article
              key={poster.id}
              onClick={() => setActivePoster(poster)}
              className="group rounded-[24px] bg-white border border-[#e0ebef] p-3 shadow-[0_14px_38px_rgba(10,45,64,0.07)] hover:shadow-[0_22px_50px_rgba(10,45,64,0.13)] hover:border-[#0c6674]/35 transition-all duration-250 hover:-translate-y-1.5 cursor-pointer flex flex-col justify-between"
            >
              {/* Unclipped Full Poster Image */}
              <div className="relative rounded-[18px] overflow-hidden bg-[#f2f7f9] border border-[#ebf2f5]">
                <img
                  src={poster.url}
                  alt={lang === 'bn' ? poster.titleBn : poster.titleEn}
                  className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.02]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-[#0a2d40]/0 group-hover:bg-[#0a2d40]/12 transition-colors duration-200 flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#0a2d40]/85 text-white text-xs font-bold backdrop-blur-md shadow-md">
                    <ZoomIn className="w-3.5 h-3.5 text-[#f0cf85]" />
                    <span>{lang === 'bn' ? 'বড় করে দেখুন' : 'View Full Poster'}</span>
                  </span>
                </div>
              </div>

              {/* Clean Editorial Caption */}
              <div className="px-2 pt-4 pb-2">
                <div className="text-[11px] font-bold tracking-[1.4px] uppercase text-[#0c6674] flex items-center gap-2 mb-1">
                  <span className="font-mono tabular-nums text-[#c9973b]">{poster.number}</span>
                  <span aria-hidden="true">·</span>
                  <span>{lang === 'bn' ? poster.kickerBn : poster.kickerEn}</span>
                </div>

                <h3 className="text-[16px] font-extrabold text-[#0a2d40] group-hover:text-[#0c6674] transition-colors leading-snug">
                  {lang === 'bn' ? poster.titleBn : poster.titleEn}
                </h3>

                <p className="text-[12.5px] text-[#5c7582] leading-relaxed mt-1.5 mb-0">
                  {lang === 'bn' ? poster.descBn : poster.descEn}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Clean Full-Screen Poster Lightbox */}
      {activePoster && (
        <div
          className="fixed inset-0 z-50 bg-[#061b26]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActivePoster(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative max-w-[540px] w-full max-h-[92vh] bg-white rounded-[24px] p-3 sm:p-4 shadow-2xl flex flex-col overflow-hidden"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 pb-3 px-1 border-b border-[#eaf1f4]">
              <div className="min-w-0">
                <span className="text-[10.5px] font-bold uppercase tracking-[1.4px] text-[#0c6674] block">
                  {lang === 'bn' ? activePoster.kickerBn : activePoster.kickerEn}
                </span>
                <h4 className="text-sm sm:text-base font-extrabold text-[#0a2d40] truncate m-0">
                  {lang === 'bn' ? activePoster.titleBn : activePoster.titleEn}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setActivePoster(null)}
                aria-label="Close"
                className="w-9 h-9 rounded-full bg-[#f1f6f8] hover:bg-[#0a2d40] text-[#0a2d40] hover:text-white grid place-items-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-y-auto my-3 rounded-[16px] bg-[#f4f8fa] border border-[#e6eff2]">
              <img
                src={activePoster.url}
                alt={lang === 'bn' ? activePoster.titleBn : activePoster.titleEn}
                className="w-full h-auto block"
              />
            </div>

            <div className="pt-2 border-t border-[#eaf1f4] flex items-center justify-between gap-3">
              <span className="text-xs text-[#607a86] truncate">
                Dr. Mohammad Ali · Mission Medical Centre
              </span>
              <button
                type="button"
                onClick={() => {
                  setActivePoster(null);
                  onOpenBooking();
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#0a2d40] to-[#0c6674] text-white text-xs font-bold whitespace-nowrap cursor-pointer hover:opacity-95 transition-opacity"
              >
                <span>{lang === 'bn' ? 'সিরিয়াল বুক করুন' : 'Book Serial'}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#f0cf85]" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

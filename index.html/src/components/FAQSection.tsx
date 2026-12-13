import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Calendar, ShieldCheck, Stethoscope, Baby, Phone, ArrowRight } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { PARENT_FAQS, DOCTOR_DATA } from '../data/translations';
import { Language } from '../types';

interface FAQSectionProps {
  lang: Language;
  onOpenBooking: () => void;
}

export const FAQSection: React.FC<FAQSectionProps> = ({ lang, onOpenBooking }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  const getCategoryIcon = (category?: string) => {
    switch (category) {
      case 'timing':
        return <Calendar className="w-4 h-4" />;
      case 'vaccination':
        return <ShieldCheck className="w-4 h-4" />;
      case 'visit':
        return <Stethoscope className="w-4 h-4" />;
      case 'newborn':
        return <Baby className="w-4 h-4" />;
      default:
        return <HelpCircle className="w-4 h-4" />;
    }
  };

  return (
    <section id="faq" className="py-16 sm:py-22 bg-white border-b border-[#e4eef1] scroll-mt-16">
      <div className="max-w-[860px] mx-auto px-5">
        {/* Section Heading */}
        <div className="text-center max-w-[620px] mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center justify-center gap-2.5 text-[#0c6674] font-bold text-[10.5px] tracking-[2.2px] uppercase mb-2.5">
            <span className="w-6 h-px bg-gradient-to-r from-transparent to-[#c9973b]" />
            <span>{lang === 'bn' ? 'সাধারণ প্রশ্নাবলি' : 'Frequently Asked Questions'}</span>
            <span className="w-6 h-px bg-gradient-to-l from-transparent to-[#c9973b]" />
          </div>

          <h2 className="font-display text-[28px] sm:text-[38px] font-bold leading-[1.15] text-[#0a2d40] tracking-[-0.015em] my-2 text-balance">
            {lang === 'bn' ? 'অভিভাবকদের প্রয়োজনীয় প্রশ্নোত্তর' : 'Pediatric Care & Visit FAQs'}
          </h2>

          <p className="text-[14px] sm:text-[15px] text-[#5e7784] mt-2 mb-0 leading-relaxed">
            {lang === 'bn'
              ? 'চেম্বারের সময়সূচি, নিয়মিত টিকাদান ও শিশুর স্বাস্থ্য সংক্রান্ত সাধারণ প্রশ্নের সহজ সমাধান।'
              : 'Clear answers on consultation timings (Sunday to Saturday), vaccinations, and clinic visits.'}
          </p>
        </div>

        {/* Clean Hairline Luxury Accordion List */}
        <div className="space-y-3">
          {PARENT_FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-[20px] border transition-all duration-200 overflow-hidden bg-white ${
                  isOpen
                    ? 'border-[#0c6674]/35 shadow-[0_14px_34px_rgba(10,45,64,0.08)]'
                    : 'border-[#e2ecef] hover:border-[#0c6674]/25'
                }`}
              >
                <button
                  onClick={() => toggle(idx)}
                  type="button"
                  aria-expanded={isOpen}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer transition-colors group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`w-9 h-9 rounded-xl grid place-items-center shrink-0 transition-all duration-200 ${
                        isOpen
                          ? 'bg-[#0a2d40] text-[#f0cf85]'
                          : 'bg-[#f1f7f9] text-[#0c6674] ring-1 ring-[#0c6674]/12 group-hover:bg-[#e5f2f5]'
                      }`}
                    >
                      {getCategoryIcon(faq.category)}
                    </div>
                    <span
                      className={`font-bold text-[14px] sm:text-[15px] leading-snug transition-colors ${
                        isOpen ? 'text-[#0a2d40]' : 'text-[#163545] group-hover:text-[#0c6674]'
                      }`}
                    >
                      {lang === 'bn' ? faq.qBn : faq.qEn}
                    </span>
                  </div>

                  <div
                    className={`w-7 h-7 rounded-full grid place-items-center shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? 'rotate-180 bg-[#f1f7f9] text-[#0c6674]'
                        : 'text-[#879ea9] group-hover:text-[#0a2d40]'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-2 text-[14px] text-[#496370] leading-relaxed border-t border-[#eef4f6] sm:pl-[68px]">
                    <p className="m-0">{lang === 'bn' ? faq.aBn : faq.aEn}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Luxury Dark Navy Concierge Banner */}
        <div className="mt-9 p-5 sm:p-6 rounded-[22px] bg-gradient-to-br from-[#092738] via-[#0d3a50] to-[#0c5666] text-white border border-[#c9973b]/25 shadow-[0_16px_40px_rgba(10,45,64,0.16)] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h4 className="text-[15px] font-extrabold text-white m-0 tracking-tight">
              {lang === 'bn' ? 'অন্য কোনো প্রশ্ন বা জরুরি সিরিয়াল প্রয়োজন?' : 'Have specific questions or need an urgent serial?'}
            </h4>
            <p className="text-xs text-[#cde2e8] mt-1 mb-0">
              {lang === 'bn'
                ? 'সরাসরি কল বা WhatsApp-এ যোগাযোগ করে তাৎক্ষণিক তথ্য জানুন।'
                : 'Call or WhatsApp the clinic desk directly for real-time serial updates.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 shrink-0">
            <a
              href={`tel:${DOCTOR_DATA.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[40px] bg-white/12 hover:bg-[#0284c7] text-white ring-1 ring-white/20 hover:ring-transparent rounded-full text-xs font-bold transition-all duration-200 hover:-translate-y-0.5 active:scale-95 whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? 'কল করুন' : 'Call'}</span>
            </a>

            <a
              href="https://wa.me/919093964188"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[40px] bg-[#16a34a] hover:bg-[#15803d] text-white rounded-full text-xs font-bold shadow-xs transition-all duration-200 hover:-translate-y-0.5 active:scale-95 whitespace-nowrap"
            >
              <WhatsAppIcon className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>

            <button
              onClick={onOpenBooking}
              type="button"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[40px] bg-white hover:bg-[#f2f8fa] text-[#0a2d40] rounded-full text-xs font-extrabold shadow-xs transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer whitespace-nowrap"
            >
              <span>{lang === 'bn' ? 'সিরিয়াল নিন' : 'Book Serial'}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#0c6674]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

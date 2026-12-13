import React from 'react';
import { CLINICAL_SERVICES } from '../data/translations';
import { Language } from '../types';
import { Check, ArrowRight } from 'lucide-react';

interface ServicesSectionProps {
  lang: Language;
  onOpenBooking: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ lang, onOpenBooking }) => {
  return (
    <section id="services" className="py-16 sm:py-22 bg-white border-b border-[#e4eef1] scroll-mt-16">
      <div className="max-w-[1160px] mx-auto px-5">
        {/* Editorial Section Header */}
        <div className="text-center max-w-[680px] mx-auto mb-11 sm:mb-14">
          <div className="inline-flex items-center justify-center gap-2.5 text-[#0c6674] font-bold text-[10.5px] tracking-[2.2px] uppercase mb-2.5">
            <span className="w-6 h-px bg-gradient-to-r from-transparent to-[#c9973b]" />
            <span>{lang === 'bn' ? 'চিকিৎসা পরিষেবা' : 'Clinical Pediatric Services'}</span>
            <span className="w-6 h-px bg-gradient-to-l from-transparent to-[#c9973b]" />
          </div>

          <h2 className="font-display text-[28px] sm:text-[40px] font-bold leading-[1.14] text-[#0a2d40] tracking-[-0.015em] my-2 text-balance">
            {lang === 'bn' ? 'শিশুদের বিশেষায়িত স্বাস্থ্যসেবা' : 'Specialized Child Healthcare'}
          </h2>

          <p className="text-[14.5px] sm:text-[15.5px] text-[#5e7784] mt-2 mb-0">
            {lang === 'bn'
              ? 'নবজাতক থেকে কিশোর বয়স পর্যন্ত শিশুদের রোগ নির্ণয়, উন্নত চিকিৎসা ও নিয়মিত টিকাদান পরিষেবা।'
              : 'Evidence-based treatment, developmental tracking, and complete immunization from newborns to adolescents.'}
          </p>
        </div>

        {/* Clean 6-Card Editorial Service Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CLINICAL_SERVICES.map((service, index) => (
            <article
              key={service.id}
              onClick={onOpenBooking}
              className="group border border-[#e2ecef] rounded-[22px] bg-white transition-all duration-250 hover:-translate-y-1.5 hover:shadow-[0_20px_46px_rgba(10,45,64,0.10)] hover:border-[#0c6674]/35 cursor-pointer flex flex-col justify-between overflow-hidden"
            >
              <div>
                {/* Unclipped Full Poster Frame (3:4 portrait ratio matching all service posters) */}
                {service.imageUrl && (
                  <div className="p-2.5 bg-[#f6f9fa] border-b border-[#eaf1f4]">
                    <div className="aspect-[3/4] w-full rounded-[14px] overflow-hidden bg-white flex items-center justify-center">
                      <img
                        src={service.imageUrl}
                        alt={lang === 'bn' ? service.titleBn : service.titleEn}
                        className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                        loading="lazy"
                      />
                    </div>
                  </div>
                )}

                <div className="p-5 sm:p-6">
                  {/* Quiet Editorial Category Kicker */}
                  <div className="text-[11px] font-bold tracking-[1.4px] uppercase text-[#0c6674] mb-1.5 flex items-center gap-2">
                    <span className="font-mono tabular-nums text-[#c9973b]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{service.tag}</span>
                  </div>

                  <h3 className="text-[#0a2d40] text-[17.5px] font-extrabold group-hover:text-[#0c6674] transition-colors leading-snug">
                    {lang === 'bn' ? service.titleBn : service.titleEn}
                  </h3>

                  <p className="text-[13.5px] text-[#55707d] leading-relaxed mt-2 mb-4">
                    {lang === 'bn' ? service.descBn : service.descEn}
                  </p>

                  {/* Clean Checkpoints */}
                  <ul className="space-y-1.5 text-xs text-[#4b6774]">
                    {(lang === 'bn' ? service.pointsBn : service.pointsEn).map((pt, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#0c6674] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-5 sm:px-6 py-3.5 bg-[#fafcfd] border-t border-[#eaf1f4] flex items-center justify-between text-xs font-bold text-[#0a2d40] group-hover:text-[#0c6674] group-hover:bg-[#f2f8fa] transition-colors">
                <span className="inline-flex items-center gap-1.5">
                  <span>{lang === 'bn' ? 'সিরিয়াল বুক করুন' : 'Book Consultation'}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#c9973b] group-hover:translate-x-1 transition-transform duration-200" />
                </span>
                <span className="text-[11px] text-[#7c949f] font-medium">Laldighi Chamber</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { Play } from 'lucide-react';
import { Language } from '../types';

interface VideoSectionProps {
  lang: Language;
}

const YOUTUBE_VIDEOS = [
  {
    id: '7JGmwIRkers',
    embedUrl: 'https://www.youtube.com/embed/7JGmwIRkers?autoplay=1&rel=0&modestbranding=1',
    thumbUrl: 'https://i.ytimg.com/vi/7JGmwIRkers/hqdefault.jpg',
    number: '01',
    titleEn: 'Pediatric Health & Care Insights',
    titleBn: 'শিশু স্বাস্থ্য ও চিকিৎসা পরামর্শ',
    subtitleEn: 'Dr. Md Ali · YouTube Short',
    subtitleBn: 'ডা. মহম্মদ আলি · ইউটিউব শর্টস',
  },
  {
    id: 'tgGZlBbtPhM',
    embedUrl: 'https://www.youtube.com/embed/tgGZlBbtPhM?autoplay=1&rel=0&modestbranding=1',
    thumbUrl: 'https://i.ytimg.com/vi/tgGZlBbtPhM/hqdefault.jpg',
    number: '02',
    titleEn: 'Child Wellness & Parent Guidance',
    titleBn: 'শিশুর যত্ন ও অভিভাবকদের নির্দেশিকা',
    subtitleEn: 'Dr. Md Ali · YouTube Short',
    subtitleBn: 'ডা. মহম্মদ আলি · ইউটিউব শর্টস',
  },
];

export const VideoSection: React.FC<VideoSectionProps> = ({ lang }) => {
  const [playingIds, setPlayingIds] = useState<Record<string, boolean>>({});

  const startVideo = (id: string) => {
    setPlayingIds(prev => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="videos"
      className="py-14 sm:py-20 bg-[#f6f9fa] border-b border-[#e4eef1] scroll-mt-16"
    >
      <div className="max-w-[1160px] mx-auto px-5">
        {/* Clean Editorial Section Header */}
        <div className="text-center max-w-[640px] mx-auto mb-9 sm:mb-12">
          <div className="inline-flex items-center justify-center gap-2.5 text-[#0c6674] font-bold text-[10.5px] tracking-[2.2px] uppercase mb-2.5">
            <span className="w-6 h-px bg-gradient-to-r from-transparent to-[#c9973b]" />
            <span>{lang === 'bn' ? 'ডাক্তারের ভিডিও বার্তা' : 'Doctor Video Highlights'}</span>
            <span className="w-6 h-px bg-gradient-to-l from-transparent to-[#c9973b]" />
          </div>

          <h2 className="font-display text-[26px] sm:text-[38px] font-bold leading-[1.15] text-[#0a2d40] tracking-[-0.015em] my-1.5 text-balance">
            {lang === 'bn' ? 'শিশু স্বাস্থ্য বিষয়ক ভিডিও' : 'Watch Dr. Md Ali on YouTube'}
          </h2>

          <p className="text-[13.5px] sm:text-[15px] text-[#5e7784] mt-2 mb-0">
            {lang === 'bn'
              ? 'শিশুর সঠিক যত্ন ও চিকিৎসা সম্পর্কে সরাসরি ডাক্তারের সংক্ষিপ্ত ভিডিও দেখুন।'
              : 'Short pediatric guidance and awareness videos directly from Dr. Md Ali.'}
          </p>
        </div>

        {/* 2-Column Centered Vertical YouTube Shorts Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 max-w-[760px] mx-auto">
          {YOUTUBE_VIDEOS.map(video => {
            const isPlaying = Boolean(playingIds[video.id]);
            const title = lang === 'bn' ? video.titleBn : video.titleEn;

            return (
              <article
                key={video.id}
                className="group w-full max-w-[340px] mx-auto rounded-[24px] p-3 bg-white border border-[#d8e6ea] shadow-[0_14px_36px_rgba(16,59,82,0.08)] hover:shadow-[0_22px_48px_rgba(13,113,128,0.16)] hover:border-[#0d7180]/35 transition-all duration-200 hover:-translate-y-1 flex flex-col"
              >
                {/* 9:16 Vertical YouTube Shorts Player (Lightweight Click-to-Play Facade) */}
                <div className="relative w-full aspect-[9/16] rounded-[18px] overflow-hidden bg-[#0a2433] ring-1 ring-[#103b52]/10">
                  {isPlaying ? (
                    <iframe
                      src={video.embedUrl}
                      title={title}
                      className="w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => startVideo(video.id)}
                      aria-label={lang === 'bn' ? `${title} ভিডিও চালু করুন` : `Play ${title}`}
                      className="relative w-full h-full block cursor-pointer focus:outline-none"
                    >
                      <img
                        src={video.thumbUrl}
                        alt={title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#071f2e]/75 via-[#071f2e]/20 to-[#071f2e]/15 transition-colors duration-200 group-hover:bg-[#071f2e]/30" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="w-16 h-16 rounded-full bg-[#0a2d40]/85 group-hover:bg-[#0c6674] text-white ring-2 ring-[#f0cf85]/70 backdrop-blur-md shadow-[0_14px_34px_rgba(0,0,0,0.35)] grid place-items-center transition-all duration-200 group-hover:scale-110">
                          <Play className="w-7 h-7 fill-white text-white ml-0.5" />
                        </span>
                      </div>
                      <div className="absolute bottom-3.5 inset-x-3.5 text-center">
                        <span className="inline-block px-3 py-1 rounded-full bg-[#0a2d40]/80 backdrop-blur-md text-[11px] font-semibold text-[#f0cf85] ring-1 ring-white/15">
                          {lang === 'bn' ? 'ভিডিও দেখতে ট্যাপ করুন' : 'Tap to Play Video'}
                        </span>
                      </div>
                    </button>
                  )}
                </div>

                {/* Clean Editorial Footer Strip */}
                <div className="pt-3.5 px-2 pb-1">
                  <h3 className="text-[14.5px] sm:text-[15.5px] font-bold text-[#0a2d40] leading-snug">
                    <span className="text-[#c9973b] font-mono tabular-nums mr-1.5">{video.number}.</span>
                    {title}
                  </h3>
                  <p className="text-[12px] text-[#617582] mt-0.5 mb-0">
                    {lang === 'bn' ? video.subtitleBn : video.subtitleEn}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

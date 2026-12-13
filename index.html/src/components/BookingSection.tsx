import React, { useState } from 'react';
import { DOCTOR_DATA } from '../data/translations';
import { Language, AppointmentData } from '../types';
import { Printer, RotateCcw, MapPin, Phone, Hospital, CheckCircle2, ArrowRight, Clock } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

interface BookingSectionProps {
  lang: Language;
}

export const BookingSection: React.FC<BookingSectionProps> = ({ lang }) => {
  const today = new Date();
  const todayStr = today.toISOString().split('T')[0];
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = tomorrow.toISOString().split('T')[0];

  const [formData, setFormData] = useState({
    parent: '',
    phone: '',
    ageGroup: '1 – 3 years (Toddler / ১-৩ বছর)',
    date: todayStr,
    shift: 'morning' as 'morning' | 'evening',
    reason: 'Fever, Cold & Cough (জ্বর ও সর্দি-কাশি)',
    note: '',
  });

  const [submittedBooking, setSubmittedBooking] = useState<AppointmentData | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const parentVal = formData.parent.trim();
    const phoneVal = formData.phone.trim();
    const ageVal = formData.ageGroup;
    const dateVal = formData.date;
    const reasonVal = formData.reason;

    const randomToken = Math.floor(Math.random() * 20) + 5;
    const newBooking: AppointmentData = {
      id: 'MMC-' + Math.random().toString(36).substring(2, 7).toUpperCase(),
      childName: parentVal + "'s Child",
      childAge: ageVal,
      gender: 'male',
      guardianName: parentVal,
      phone: phoneVal,
      address: 'Berhampore',
      visitDate: dateVal,
      shift: formData.shift,
      reason: reasonVal,
      tokenNumber: randomToken,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setSubmittedBooking(newBooking);
  };

  const getWaLink = () => {
    if (!submittedBooking) return '';
    const shiftText =
      submittedBooking.shift === 'morning'
        ? 'Morning (10:00 AM - 02:00 PM)'
        : 'Evening (05:30 PM - 09:00 PM)';
    const msg =
      `Appointment Request for Dr. Mohammad Ali\n` +
      `Chamber: Mission Medical Centre, Laldighi, Berhampore\n` +
      `Days: Sunday to Saturday (Open Every Day)\n` +
      `Token Number: #${submittedBooking.tokenNumber}\n` +
      `Parent / Guardian: ${submittedBooking.guardianName}\n` +
      `Phone: ${submittedBooking.phone}\n` +
      `Child Age: ${submittedBooking.childAge}\n` +
      `Preferred Date: ${submittedBooking.visitDate} (${shiftText})\n` +
      `Reason: ${submittedBooking.reason}\n` +
      `Please confirm token availability.`;
    return `https://wa.me/919093964188?text=${encodeURIComponent(msg)}`;
  };

  const inputClass =
    'w-full border border-[#d5e3e8] rounded-[14px] px-3.5 py-3 text-[14px] text-[#0a2d40] bg-[#fbfdfe] outline-none focus:border-[#0c6674] focus:ring-3 focus:ring-[#0c6674]/12 hover:border-[#0c6674]/40 transition-all';

  return (
    <section
      id="appointment"
      className="py-16 sm:py-22 bg-[#f6f9fa] border-b border-[#e4eef1] scroll-mt-16"
    >
      <div className="max-w-[1160px] mx-auto px-5">
        {/* Clean Editorial Section Header */}
        <div className="text-center max-w-[660px] mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center justify-center gap-2.5 text-[#0c6674] font-bold text-[10.5px] tracking-[2.2px] uppercase mb-2.5">
            <span className="w-6 h-px bg-gradient-to-r from-transparent to-[#c9973b]" />
            <span>{lang === 'bn' ? 'অফিসিয়াল সিরিয়াল বুকিং' : 'Official Serial Portal'}</span>
            <span className="w-6 h-px bg-gradient-to-l from-transparent to-[#c9973b]" />
          </div>

          <h2 className="font-display text-[28px] sm:text-[40px] font-bold text-[#0a2d40] tracking-[-0.015em] leading-[1.14] text-balance">
            {lang === 'bn' ? 'সহজে চেম্বার সিরিয়াল বুক করুন' : 'Book Your Clinic Appointment'}
          </h2>

          <p className="text-[14px] sm:text-[15px] text-[#5e7784] mt-2.5">
            {lang === 'bn'
              ? 'নিচের সহজ ফর্ম থেকে তথ্য নির্বাচন করুন—সাথে সাথেই আপনার সিরিয়াল টোকেন তৈরি হয়ে যাবে।'
              : 'Select your child’s details and preferred shift below to generate an instant chamber token.'}
          </p>
        </div>

        {/* Luxury Landscape Appointment Banner (Full Unclipped 16:9 Showcase) */}
        <a
          href={`tel:${DOCTOR_DATA.phone.replace(/\s+/g, '')}`}
          aria-label={lang === 'bn' ? 'অ্যাপয়েন্টমেন্টের জন্য কল করুন 9093964188' : 'Call 9093964188 to Book Appointment'}
          className="group block max-w-[920px] mx-auto mb-9 sm:mb-11 rounded-[24px] p-1.5 bg-gradient-to-r from-[#d9c28d]/55 via-[#e3eff2] to-[#0c6674]/30 shadow-[0_16px_44px_rgba(10,45,64,0.10)] hover:shadow-[0_22px_54px_rgba(10,45,64,0.16)] transition-all duration-300 hover:-translate-y-0.5"
        >
          <div className="rounded-[18px] overflow-hidden bg-white">
            <img
              src="/assets/aistudio/Elegant_Medical_Appointment_Banner_637a5f4d.webp"
              alt="Dr. Mohammad Ali — Appointment Book Now 9093964188"
              className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.01]"
              loading="lazy"
            />
          </div>
        </a>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 items-start">
          {/* Left Column: Bespoke Midnight-Navy Chamber Schedule Card */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#092738] via-[#0d394e] to-[#0a2f40] text-white rounded-[24px] p-6 sm:p-8 shadow-[0_20px_50px_rgba(10,45,64,0.18)] ring-1 ring-[#c9973b]/25 relative overflow-hidden">
            <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#d9a94b]/70 to-transparent pointer-events-none" />

            <div className="flex items-center justify-between gap-2 mb-5 text-[11px] font-bold uppercase tracking-[1.4px]">
              <span className="text-[#f0cf85]">
                {lang === 'bn' ? 'চেম্বার সময়সূচি' : 'Chamber Schedule'}
              </span>
              <span className="text-teal-200">
                {lang === 'bn' ? 'প্রতিদিন খোলা' : 'Open Sun–Sat'}
              </span>
            </div>

            <h3 className="text-[22px] sm:text-[26px] font-extrabold text-white leading-tight mb-2 tracking-tight">
              {lang === 'bn' ? 'মিশন মেডিকেল সেন্টার' : 'Mission Medical Centre'}
            </h3>

            <p className="text-[#cde1e7] text-[13.5px] leading-relaxed mb-6">
              {lang === 'bn'
                ? 'ডা. মহম্মদ আলির বহরমপুর চেম্বারে প্রতিদিন সকাল ও সন্ধ্যায় শিশু রোগী দেখা হয়।'
                : 'Dr. Mohammad Ali consults daily across morning and evening shifts in Berhampore.'}
            </p>

            <div className="space-y-4 pt-5 border-t border-white/12 text-[13px] text-[#e8f4f5]">
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-white/10 ring-1 ring-white/15 grid place-items-center shrink-0 text-[#f0cf85] mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <strong className="block text-white font-bold">Laldighi, Berhampore</strong>
                  <span className="text-xs text-[#c7dde4]">Murshidabad, West Bengal – 742101</span>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-white/10 ring-1 ring-white/15 grid place-items-center shrink-0 text-[#f0cf85] mt-0.5">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <strong className="block text-white font-bold">Sunday to Saturday (All 7 Days)</strong>
                  <span className="text-xs text-[#c7dde4] block mt-1 leading-relaxed tabular-nums">
                    Morning: 10:00 AM – 02:00 PM
                    <br />
                    Evening: 05:30 PM – 09:00 PM
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-white/10 ring-1 ring-white/15 grid place-items-center shrink-0 text-[#f0cf85] mt-0.5">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <strong className="block text-white font-bold">Chamber Helpline</strong>
                  <a
                    href={`tel:${DOCTOR_DATA.phone.replace(/\s+/g, '')}`}
                    className="font-mono tabular-nums text-sm text-[#f0cf85] hover:text-white transition-colors"
                  >
                    {DOCTOR_DATA.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-white/12 text-xs text-[#cde1e7]">
                <Hospital className="w-4 h-4 shrink-0 text-[#f0cf85]" />
                <span>Kolkata Medical College & Hospital Faculty</span>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Luxury Appointment Form */}
          <div className="lg:col-span-7 bg-white border border-[#d8e6ea] rounded-[24px] p-6 sm:p-8 shadow-[0_18px_48px_rgba(10,45,64,0.07)]">
            {submittedBooking ? (
              /* Luxury Printable Token Slip */
              <div id="printable-token" className="space-y-5">
                <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#e4eff2]">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-[1.4px] text-[#0c6674]">
                      {lang === 'bn' ? 'সিরিয়াল টোকেন প্রস্তুত' : 'Serial Token Confirmed'}
                    </div>
                    <h3 className="text-xl font-extrabold text-[#0a2d40] mt-1">
                      {lang === 'bn' ? DOCTOR_DATA.nameBn : DOCTOR_DATA.name}
                    </h3>
                    <div className="text-xs text-[#607a86] mt-0.5">
                      MBBS (Cal), MD (Pediatrics), DM (PICU) · Mission Medical Centre
                    </div>
                  </div>

                  <div className="text-center bg-gradient-to-br from-[#0a2d40] to-[#0c6674] text-white rounded-2xl py-3 px-5 shadow-md ring-1 ring-[#c9973b]/35 shrink-0">
                    <div className="text-[10px] uppercase font-bold tracking-wider text-[#f0cf85]">Token</div>
                    <div className="text-3xl font-extrabold font-mono tabular-nums">
                      #{submittedBooking.tokenNumber}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs bg-[#f7fafb] p-4 rounded-2xl border border-[#e4eff2]">
                  <div>
                    <span className="text-[#66808c] block text-[11px]">Guardian Name</span>
                    <span className="font-bold text-[#0a2d40] text-sm">{submittedBooking.guardianName}</span>
                  </div>
                  <div>
                    <span className="text-[#66808c] block text-[11px]">Child's Age Group</span>
                    <span className="font-semibold text-[#0a2d40]">{submittedBooking.childAge}</span>
                  </div>
                  <div>
                    <span className="text-[#66808c] block text-[11px]">Visit Date & Shift</span>
                    <span className="font-bold text-[#0c6674] tabular-nums">
                      {submittedBooking.visitDate} ({submittedBooking.shift === 'morning' ? 'Morning' : 'Evening'})
                    </span>
                  </div>
                  <div>
                    <span className="text-[#66808c] block text-[11px]">Contact Phone</span>
                    <span className="font-mono tabular-nums font-semibold text-[#0a2d40]">
                      {submittedBooking.phone}
                    </span>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="text-[#66808c] block text-[11px]">Reason for Consultation</span>
                    <span className="font-medium text-[#0a2d40]">{submittedBooking.reason}</span>
                  </div>
                </div>

                <div className="p-3.5 bg-[#eef8f6] rounded-xl text-xs text-[#14583f] border border-[#c8e7df] flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#15803d] shrink-0" />
                  <span>
                    {lang === 'bn'
                      ? 'টোকেন প্রস্তুত হয়েছে! নিশ্চিতকরণের জন্য নিচের বাটনে ক্লিক করে WhatsApp-এ পাঠান।'
                      : 'Your token slip is ready. Tap WhatsApp below to confirm with the clinic desk.'}
                  </span>
                </div>

                <div className="pt-1 flex flex-wrap gap-2.5">
                  <a
                    href={getWaLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[46px] bg-gradient-to-r from-[#15803d] to-[#16a34a] hover:from-[#146c34] hover:to-[#15803d] active:scale-95 text-white rounded-xl text-xs sm:text-sm font-bold shadow-sm transition-all whitespace-nowrap"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>{lang === 'bn' ? 'WhatsApp এ পাঠান' : 'Confirm on WhatsApp'}</span>
                  </a>

                  <a
                    href={`tel:${DOCTOR_DATA.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3.5 min-h-[46px] bg-gradient-to-r from-[#0b4d70] to-[#0369a1] hover:from-[#083c58] hover:to-[#0284c7] active:scale-95 text-white rounded-xl text-xs sm:text-sm font-bold shadow-sm transition-all whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{lang === 'bn' ? 'কল করুন' : 'Call'}</span>
                  </a>

                  <button
                    onClick={() => window.print()}
                    type="button"
                    className="inline-flex items-center gap-1.5 px-4 py-3 min-h-[46px] bg-white border border-[#d8e6ea] hover:bg-[#f4f9fb] text-[#0a2d40] rounded-xl text-xs font-bold transition-all cursor-pointer"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Print</span>
                  </button>

                  <button
                    onClick={() => setSubmittedBooking(null)}
                    type="button"
                    className="p-3 min-h-[46px] text-[#617582] hover:text-[#0a2d40] rounded-xl transition-colors cursor-pointer"
                    title="New Booking"
                    aria-label="New Booking"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              /* Clean, Refined Patient Appointment Form */
              <>
                <div className="flex items-end justify-between gap-3 mb-5 pb-4 border-b border-[#edf3f5]">
                  <div>
                    <h3 className="text-[20px] sm:text-[22px] font-extrabold text-[#0a2d40] m-0 leading-tight tracking-tight">
                      {lang === 'bn' ? 'অনলাইন সিরিয়াল বুকিং ফর্ম' : 'Patient Appointment Form'}
                    </h3>
                    <p className="text-[#617985] text-[13px] mt-1 mb-0">
                      {lang === 'bn'
                        ? 'তথ্য পূরণ করে তাৎক্ষণিক টোকেন সংগ্রহ করুন'
                        : 'Fill in the details below for instant token confirmation'}
                    </p>
                  </div>
                  <span className="text-[11px] font-bold text-[#0c6674] whitespace-nowrap">
                    {lang === 'bn' ? 'বিনামূল্যে বুকিং' : 'No Upfront Fee'}
                  </span>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Guardian Name */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[13px] font-bold text-[#2b4957]">
                        {lang === 'bn' ? 'অভিভাবকের নাম *' : 'Parent / Guardian Name *'}
                      </label>
                      <input
                        required
                        type="text"
                        value={formData.parent}
                        onChange={e => setFormData({ ...formData, parent: e.target.value })}
                        placeholder={lang === 'bn' ? 'আপনার নাম লিখুন' : 'e.g. Ramesh Ghosh'}
                        className={inputClass}
                      />
                    </div>

                    {/* Phone Number */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[13px] font-bold text-[#2b4957]">
                        {lang === 'bn' ? 'মোবাইল নম্বর (WhatsApp) *' : 'Mobile Number (WhatsApp) *'}
                      </label>
                      <input
                        required
                        type="tel"
                        value={formData.phone}
                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="10-digit phone number"
                        pattern="[0-9+\-\s]{10,15}"
                        className={`${inputClass} font-mono tabular-nums`}
                      />
                    </div>

                    {/* Dropdown 1: Child Age Group */}
                    <div className="flex flex-col gap-1.5 sm:col-span-2">
                      <label className="text-[13px] font-bold text-[#2b4957]">
                        {lang === 'bn' ? 'শিশুর বয়স *' : "Child's Age Group *"}
                      </label>
                      <select
                        value={formData.ageGroup}
                        onChange={e => setFormData({ ...formData, ageGroup: e.target.value })}
                        className={`${inputClass} cursor-pointer font-medium`}
                      >
                        <option value="0 – 1 month (Newborn / নবজাতক)">0 – 1 month (Newborn / নবজাতক)</option>
                        <option value="1 – 6 months (Infant / দুধের শিশু)">1 – 6 months (Infant / দুধের শিশু)</option>
                        <option value="6 – 12 months (Infant / ৬-১২ মাস)">6 – 12 months (Infant / ৬-১২ মাস)</option>
                        <option value="1 – 3 years (Toddler / ১-৩ বছর)">1 – 3 years (Toddler / ১-৩ বছর)</option>
                        <option value="4 – 7 years (Child / ৪-৭ বছর)">4 – 7 years (Child / ৪-৭ বছর)</option>
                        <option value="8 – 12 years (School child / ৮-১২ বছর)">8 – 12 years (School child / ৮-১২ বছর)</option>
                        <option value="13 – 18 years (Adolescent / কিশোর)">13 – 18 years (Adolescent / কিশোর)</option>
                      </select>
                    </div>

                    {/* Dropdown 2: Reason for Consultation */}
                    <div className="flex flex-col gap-1.5 sm:col-span-2">
                      <label className="text-[13px] font-bold text-[#2b4957]">
                        {lang === 'bn' ? 'দেখানোর কারণ *' : 'Reason for Consultation *'}
                      </label>
                      <select
                        value={formData.reason}
                        onChange={e => setFormData({ ...formData, reason: e.target.value })}
                        className={`${inputClass} cursor-pointer font-medium`}
                      >
                        <option value="Fever, Cold & Cough (জ্বর ও সর্দি-কাশি)">Fever, Cold & Cough (জ্বর ও সর্দি-কাশি)</option>
                        <option value="Routine / Painless Vaccination (নিয়মিত ও ব্যথাহীন টিকাদান)">Routine / Painless Vaccination (নিয়মিত ও ব্যথাহীন টিকাদান)</option>
                        <option value="Growth & Development Check-up (শারীরিক বৃদ্ধি ও বিকাশ)">Growth & Development Check-up (শারীরিক বৃদ্ধি ও বিকাশ)</option>
                        <option value="Newborn Care & Jaundice (নবজাতকের যত্ন ও জন্ডিস)">Newborn Care & Jaundice (নবজাতকের যত্ন ও জন্ডিস)</option>
                        <option value="Breathing Issue / Wheezing (শ্বাসকষ্ট ও হাঁপানি)">Breathing Issue / Wheezing (শ্বাসকষ্ট ও হাঁপানি)</option>
                        <option value="Stomach Pain / Diarrhea (পেটের সমস্যা ও ডায়রিয়া)">Stomach Pain / Diarrhea (পেটের সমস্যা ও ডায়রিয়া)</option>
                        <option value="General Child Consultation (সাধারণ শিশু রোগ)">General Child Consultation (সাধারণ শিশু রোগ)</option>
                        <option value="Second Opinion / Follow-up (ফলোআপ বা অন্যান্য)">Second Opinion / Follow-up (ফলোআপ বা অন্যান্য)</option>
                      </select>
                    </div>

                    {/* Preferred Date with Today/Tomorrow Quick Selectors */}
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <label className="text-[13px] font-bold text-[#2b4957]">
                          {lang === 'bn' ? 'ভিজিটের তারিখ *' : 'Preferred Date *'}
                        </label>
                        <div className="inline-flex p-0.5 rounded-lg bg-[#eef4f6] gap-0.5">
                          <button
                            type="button"
                            onClick={() => setFormData({ ...formData, date: todayStr })}
                            className={`px-2 py-0.5 rounded-md text-[11px] font-bold transition-all cursor-pointer ${
                              formData.date === todayStr
                                ? 'bg-[#0a2d40] text-white shadow-2xs'
                                : 'text-[#526c78] hover:text-[#0a2d40]'
                            }`}
                          >
                            {lang === 'bn' ? 'আজ' : 'Today'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setFormData({ ...formData, date: tomorrowStr })}
                            className={`px-2 py-0.5 rounded-md text-[11px] font-bold transition-all cursor-pointer ${
                              formData.date === tomorrowStr
                                ? 'bg-[#0a2d40] text-white shadow-2xs'
                                : 'text-[#526c78] hover:text-[#0a2d40]'
                            }`}
                          >
                            {lang === 'bn' ? 'কাল' : 'Tomorrow'}
                          </button>
                        </div>
                      </div>
                      <input
                        required
                        type="date"
                        min={todayStr}
                        value={formData.date}
                        onChange={e => setFormData({ ...formData, date: e.target.value })}
                        className={`${inputClass} font-mono tabular-nums`}
                      />
                    </div>

                    {/* Dropdown 3: Consultation Shift */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[13px] font-bold text-[#2b4957]">
                        {lang === 'bn' ? 'চেম্বারের সময় শিফট *' : 'Consultation Shift *'}
                      </label>
                      <select
                        value={formData.shift}
                        onChange={e =>
                          setFormData({ ...formData, shift: e.target.value as 'morning' | 'evening' })
                        }
                        className={`${inputClass} cursor-pointer font-medium`}
                      >
                        <option value="morning">Morning: 10:00 AM – 02:00 PM</option>
                        <option value="evening">Evening: 05:30 PM – 09:00 PM</option>
                      </select>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="group w-full inline-flex items-center justify-center gap-2.5 rounded-2xl py-4 px-6 min-h-[52px] bg-gradient-to-r from-[#0a2d40] via-[#0d4d63] to-[#0c6674] hover:from-[#072130] hover:to-[#095360] active:scale-[0.99] text-white font-bold text-[15px] cursor-pointer ring-1 ring-[#c9973b]/35 shadow-[0_12px_28px_rgba(10,45,64,0.20)] hover:shadow-[0_16px_34px_rgba(10,45,64,0.30)] transition-all duration-200 hover:-translate-y-0.5"
                    >
                      <span>{lang === 'bn' ? 'সিরিয়াল টোকেন তৈরি করুন' : 'Generate Serial Token'}</span>
                      <ArrowRight className="w-4 h-4 text-[#f0cf85] group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </form>

                <p className="mt-3.5 mb-0 text-center text-xs text-[#6f8793]">
                  {lang === 'bn'
                    ? 'কোনো আগাম ফি নেই · রবিবার থেকে শনিবার প্রতিদিন সিরিয়াল বুকিং খোলা'
                    : 'No upfront fee · Instant token generated for Sunday to Saturday visits'}
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

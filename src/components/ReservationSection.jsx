import React, { useEffect, useId, useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, Check, Clock, MapPin, MessageCircle, Phone, CalendarDays, Sparkles } from 'lucide-react';
import { BRAND_INFO } from '../data/restaurantData';
import { DURATION_FEEDBACK, EASE_EDITORIAL } from '../data/motionConfig';
import AnimatedImage from './motion/AnimatedImage';
import MagneticButton from './motion/MagneticButton';
import SequentialText from './motion/SequentialText';
import RestaurantVibeBackground from './RestaurantVibeBackground';

const DINING_SPACES = [
  '02 Guests · Pod',
  '04 Guests · Table',
  'Ruhani Rooftop',
  'Neurons Restrobar',
  'Private Banquet',
];

function getTodayDateString() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export default function ReservationSection({ tightTop = false, preselectedSpace = '' }) {
  const formId = useId();
  const [space, setSpace] = useState(DINING_SPACES[0]);
  const todayStr = getTodayDateString();

  useEffect(() => {
    if (!preselectedSpace) return;
    setSpace(preselectedSpace);
    setPrepared(false);
  }, [preselectedSpace]);

  const [form, setForm] = useState({
    name: '',
    mobile: '',
    email: '',
    date: '',
    time: '20:00',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [prepared, setPrepared] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your full name.';
    }
    const digits = form.mobile.replace(/[^\d]/g, '');
    if (!digits || digits.length < 10 || digits.length > 15) {
      nextErrors.mobile = 'Please enter a valid 10-digit mobile number.';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address or leave it blank.';
    }
    if (!form.date) {
      nextErrors.date = 'Please choose a reservation date.';
    } else if (form.date < todayStr) {
      nextErrors.date = 'Please select today or a future date.';
    }
    if (!form.time) {
      nextErrors.time = 'Please select an arrival time.';
    }
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setPrepared(true);
  };

  const buildWhatsAppReservationUrl = () => {
    const lines = [
      'Hello Rangrezza 3.0 Concierge! I would like to request a table reservation:',
      `• Space: ${space}`,
      `• Name: ${form.name.trim()}`,
      `• Mobile: ${form.mobile.trim()}`,
      form.email.trim() ? `• Email: ${form.email.trim()}` : null,
      `• Date: ${form.date}`,
      `• Time: ${form.time}`,
    ].filter(Boolean);
    return `https://wa.me/916394752711?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  return (
    <section
      id="reservation"
      className={`relative overflow-hidden bg-[#F7F1E5] text-[#231812] ${
        tightTop ? 'pt-4 pb-10 md:pb-12' : 'py-12 md:py-16'
      }`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_top_right,_rgba(201,91,43,0.08),_transparent_50%),radial-gradient(circle_at_bottom_left,_rgba(31,95,74,0.08),_transparent_50%)]"
      />
      <RestaurantVibeBackground variant="concierge" />

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 rounded-[2rem] overflow-hidden shadow-[0_24px_70px_-15px_rgba(35,24,18,0.16)] border border-[#E5D6C3] bg-[#FFFDF9]"
        >
          {/* Left: Deep Emerald Concierge & Dining Visual Panel */}
          <div className="lg:col-span-5 bg-[#163D30] text-[#FAF5EB] flex flex-col justify-between">
            <div className="relative overflow-hidden">
              <AnimatedImage
                src="/images/rangrezza-dining-real.jpg"
                alt="Rangrezza 3.0 Dining Room at 2nd Floor Arbit 30"
                aspectClass="aspect-[16/11] lg:aspect-[4/3]"
                reveal="zoom-out"
                flip="none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#163D30] via-[#163D30]/60 to-transparent"
              />
              <span className="absolute top-5 left-5 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#163D30]/85 backdrop-blur-md border border-white/15 text-[10px] uppercase tracking-[0.25em] text-[#F5D6A7] font-semibold">
                <Sparkles className="w-3 h-3 text-[#E88C61]" />
                Concierge Desk
              </span>
            </div>

            <div className="p-7 sm:p-9 lg:p-10 space-y-6 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-[0.28em] text-[#E88C61] font-semibold">
                  Gorakhpur · Est. 2018
                </p>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-medium text-white leading-snug">
                  An Evening Crafted Around Your Table
                </h3>
                <SequentialText
                  as="p"
                  delay={0.18}
                  text="From intimate timber pods to open-air rooftop dining, our team prepares every detail ahead of your arrival."
                  className="mt-2.5 text-sm text-[#D7E4DE]/85 leading-relaxed"
                />
              </div>

              <div className="pt-5 border-t border-white/15 space-y-3.5 text-xs sm:text-sm">
                <div className="flex items-center justify-between gap-4">
                  <span className="flex items-center gap-2 text-[#D7E4DE]">
                    <Clock className="w-4 h-4 text-[#E88C61] shrink-0" />
                    {BRAND_INFO.hours.dining}
                  </span>
                  <a
                    href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                    className="flex items-center gap-1.5 font-semibold text-[#F5D6A7] hover:text-white transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    {BRAND_INFO.phone}
                  </a>
                </div>

                <a
                  href={BRAND_INFO.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-2 text-xs text-[#D7E4DE]/85 hover:text-[#F5D6A7] transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#E88C61] shrink-0 mt-0.5" />
                  <span>{BRAND_INFO.locations[0].address} · Open in Maps →</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Editorial Reservation Form */}
          <div className="lg:col-span-7 p-7 sm:p-10 md:p-12 lg:p-14 flex flex-col justify-center">
            <span className="text-[11px] uppercase tracking-[0.32em] text-[#C95B2B] font-semibold">
              Table Reservations
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#231812] tracking-tight">
              Book Your <span className="italic font-medium text-[#1F5F4A]">Table</span>
            </h2>
            <p className="mt-2.5 text-sm text-[#6B5444] leading-relaxed max-w-lg">
              Select your preferred dining space and arrival time to prepare a reservation request
              for our concierge via WhatsApp or phone.
            </p>

            {prepared ? (
              <div
                role="status"
                aria-live="polite"
                className="py-10 text-center space-y-5 bg-[#FAF7F2] rounded-2xl border border-[#E5D6C4] p-6 mt-6"
              >
                <MessageCircle className="w-12 h-12 text-[#1F9D55] mx-auto" aria-hidden="true" />
                <h3 className="font-display text-3xl font-semibold text-[#231812]">
                  Request Ready to Send
                </h3>
                <p className="text-sm text-[#5C4636] max-w-md mx-auto leading-relaxed">
                  Online instant booking is not connected to a live reservation server yet. Please
                  send your prepared request for <strong className="text-[#231812]">{space}</strong>{' '}
                  on <strong>{form.date}</strong> at <strong>{form.time}</strong> directly to our
                  concierge on WhatsApp or by phone to confirm availability.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                  <a
                    href={buildWhatsAppReservationUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1F9D55] hover:bg-[#178244] text-white text-xs uppercase tracking-[0.2em] font-semibold shadow-md transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <a
                    href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C95B2B] hover:bg-[#B0491E] text-white text-xs uppercase tracking-[0.2em] font-semibold shadow-md transition-colors"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>Call {BRAND_INFO.phone}</span>
                  </a>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => setPrepared(false)}
                    className="mt-2 px-5 py-2 rounded-full border border-[#C95B2B] text-xs uppercase tracking-[0.2em] font-semibold text-[#C95B2B] hover:bg-[#C95B2B] hover:text-white transition-colors cursor-pointer"
                  >
                    Edit Reservation Details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-6">
                <div>
                  <span
                    id={`${formId}-space-label`}
                    className="block text-[11px] uppercase tracking-[0.22em] text-[#5C4636] font-semibold mb-3"
                  >
                    Choose Dining Space
                  </span>
                  <div className="flex flex-wrap gap-2" role="group" aria-labelledby={`${formId}-space-label`}>
                    {[
                      ...(preselectedSpace && !DINING_SPACES.includes(preselectedSpace)
                        ? [preselectedSpace]
                        : []),
                      ...DINING_SPACES,
                    ].map((item) => {
                      const isSelected = space === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => setSpace(item)}
                          className={`relative inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer border ${isSelected
                            ? 'text-white border-[#1F5F4A] shadow-sm'
                            : 'bg-[#FAF7F2] text-[#3B2C22] border-[#E5D6C4] hover:border-[#1F5F4A]'
                            }`}
                        >
                          {isSelected && (
                            <motion.span
                              layoutId="reservation-space-pill"
                              transition={{ duration: DURATION_FEEDBACK, ease: EASE_EDITORIAL }}
                              className="absolute inset-0 rounded-full bg-[#1F5F4A]"
                              aria-hidden="true"
                            />
                          )}
                          {isSelected && (
                            <Check className="relative z-10 w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          )}
                          <span className="relative z-10">{item}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor={`${formId}-name`}
                      className="block text-[11px] uppercase tracking-[0.2em] text-[#5C4636] mb-1.5 font-medium"
                    >
                      Full Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id={`${formId}-name`}
                      type="text"
                      required
                      aria-required="true"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? `${formId}-name-err` : undefined}
                      value={form.name}
                      onChange={(e) => {
                        setForm({ ...form, name: e.target.value });
                        if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                      }}
                      placeholder="Your full name"
                      className={`w-full bg-[#FAF7F2] border rounded-xl px-4 py-3 text-sm text-[#231812] focus:outline-none focus:border-[#C95B2B] ${
                        errors.name ? 'border-red-600' : 'border-[#E5D6C4]'
                      }`}
                    />
                    {errors.name && (
                      <p id={`${formId}-name-err`} role="alert" className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor={`${formId}-mobile`}
                      className="block text-[11px] uppercase tracking-[0.2em] text-[#5C4636] mb-1.5 font-medium"
                    >
                      Mobile Number <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id={`${formId}-mobile`}
                      type="tel"
                      required
                      aria-required="true"
                      aria-invalid={Boolean(errors.mobile)}
                      aria-describedby={errors.mobile ? `${formId}-mobile-err` : undefined}
                      value={form.mobile}
                      onChange={(e) => {
                        setForm({ ...form, mobile: e.target.value });
                        if (errors.mobile) setErrors((prev) => ({ ...prev, mobile: '' }));
                      }}
                      placeholder="+91 98XXX XXXXX"
                      className={`w-full bg-[#FAF7F2] border rounded-xl px-4 py-3 text-sm text-[#231812] focus:outline-none focus:border-[#C95B2B] ${
                        errors.mobile ? 'border-red-600' : 'border-[#E5D6C4]'
                      }`}
                    />
                    {errors.mobile && (
                      <p id={`${formId}-mobile-err`} role="alert" className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.mobile}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label
                      htmlFor={`${formId}-email`}
                      className="block text-[11px] uppercase tracking-[0.2em] text-[#5C4636] mb-1.5 font-medium"
                    >
                      Email (Optional)
                    </label>
                    <input
                      id={`${formId}-email`}
                      type="email"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? `${formId}-email-err` : undefined}
                      value={form.email}
                      onChange={(e) => {
                        setForm({ ...form, email: e.target.value });
                        if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                      }}
                      placeholder="guest@domain.com"
                      className={`w-full bg-[#FAF7F2] border rounded-xl px-4 py-3 text-sm text-[#231812] focus:outline-none focus:border-[#C95B2B] ${
                        errors.email ? 'border-red-600' : 'border-[#E5D6C4]'
                      }`}
                    />
                    {errors.email && (
                      <p id={`${formId}-email-err`} role="alert" className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor={`${formId}-date`}
                      className="block text-[11px] uppercase tracking-[0.2em] text-[#5C4636] mb-1.5 font-medium"
                    >
                      Date <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id={`${formId}-date`}
                      type="date"
                      min={todayStr}
                      required
                      aria-required="true"
                      aria-invalid={Boolean(errors.date)}
                      aria-describedby={errors.date ? `${formId}-date-err` : undefined}
                      value={form.date}
                      onChange={(e) => {
                        setForm({ ...form, date: e.target.value });
                        if (errors.date) setErrors((prev) => ({ ...prev, date: '' }));
                      }}
                      className={`w-full bg-[#FAF7F2] border rounded-xl px-4 py-3 text-sm text-[#231812] focus:outline-none focus:border-[#C95B2B] ${
                        errors.date ? 'border-red-600' : 'border-[#E5D6C4]'
                      }`}
                    />
                    {errors.date && (
                      <p id={`${formId}-date-err`} role="alert" className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.date}</span>
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor={`${formId}-time`}
                      className="block text-[11px] uppercase tracking-[0.2em] text-[#5C4636] mb-1.5 font-medium"
                    >
                      Time <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id={`${formId}-time`}
                      type="time"
                      required
                      aria-required="true"
                      aria-invalid={Boolean(errors.time)}
                      aria-describedby={errors.time ? `${formId}-time-err` : undefined}
                      value={form.time}
                      onChange={(e) => {
                        setForm({ ...form, time: e.target.value });
                        if (errors.time) setErrors((prev) => ({ ...prev, time: '' }));
                      }}
                      className={`w-full bg-[#FAF7F2] border rounded-xl px-4 py-3 text-sm text-[#231812] focus:outline-none focus:border-[#C95B2B] ${
                        errors.time ? 'border-red-600' : 'border-[#E5D6C4]'
                      }`}
                    />
                    {errors.time && (
                      <p id={`${formId}-time-err`} role="alert" className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.time}</span>
                      </p>
                    )}
                  </div>
                </div>

                <MagneticButton
                  type="submit"
                  className="w-full py-4 bg-[#C95B2B] hover:bg-[#B0491E] text-white rounded-full text-xs uppercase tracking-[0.25em] font-semibold flex items-center justify-center gap-2.5 shadow-lg shadow-[#C95B2B]/20 transition-colors cursor-pointer"
                >
                  <CalendarDays className="w-4 h-4" aria-hidden="true" />
                  <span>Prepare Reservation Request</span>
                </MagneticButton>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

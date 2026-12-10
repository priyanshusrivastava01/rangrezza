import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Instagram, Mail, Phone, MapPin } from 'lucide-react';
import { BRAND_INFO } from '../data/restaurantData';
import RestaurantVibeBackground from './RestaurantVibeBackground';

export default function Footer() {
  return (
    <footer
      id="footer"
      className="relative overflow-hidden bg-gradient-to-br from-[#F7DFC2] via-[#F2D3B3] to-[#ECC29B] text-[#231812] pt-20 pb-10 border-t border-[#E3CCB2]"
    >
      <RestaurantVibeBackground variant="heritage" />
      {/* Animated Decorative Background Watermark */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="pointer-events-none select-none absolute -bottom-6 left-1/2 -translate-x-1/2 font-display text-[110px] sm:text-[170px] md:text-[220px] tracking-[0.18em] text-[#C95B2B]/[0.07] whitespace-nowrap"
      >
        RANGREZZA
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-[1380px] mx-auto px-6 md:px-14"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-[#DFC7AC]">
          {/* Brand */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-full bg-white p-1 shadow-md border border-[#E3CCB2] overflow-hidden shrink-0">
                <img
                  src="/images/r.jpg"
                  alt="Rangrezza Restaurant Logo"
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
              <div>
                <div className="flex items-baseline gap-2.5">
                  <span className="font-display text-3xl font-bold tracking-[0.18em] text-[#231812]">
                    {BRAND_INFO.name}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.22em] bg-[#1F5F4A] text-white px-2.5 py-0.5 rounded-full font-semibold">
                    {BRAND_INFO.edition}
                  </span>
                </div>
                <p className="mt-1 text-xs uppercase tracking-[0.24em] text-[#C95B2B] font-semibold">
                  {BRAND_INFO.tagline}
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3">
              {[
                { icon: Instagram, label: 'Instagram @rangrezza3.0 (opens in new tab)', href: BRAND_INFO.instagram },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    whileHover={{ y: -3, scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 rounded-full bg-white text-[#C95B2B] border border-[#E5CCB2] flex items-center justify-center hover:bg-[#C95B2B] hover:text-white transition-colors shadow-sm"
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Addresses */}
          <div className="lg:col-span-4 space-y-5">
            <h3 className="text-xs uppercase tracking-[0.26em] text-[#1F5F4A] font-semibold">
              Visit Us in Gorakhpur
            </h3>
            {BRAND_INFO.locations.map((loc) => (
              <div key={loc.title} className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C95B2B] mt-1 shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-[#231812]">{loc.title}</p>
                  <p className="text-xs leading-relaxed text-[#5C4636] mt-0.5">
                    {loc.address}
                  </p>
                  {loc.mapsUrl && (
                    <a
                      href={loc.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${loc.title} on Google Maps (opens in new tab)`}
                      className="inline-block mt-1 text-[11px] font-semibold text-[#C95B2B] hover:underline"
                    >
                      View on Google Maps →
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs uppercase tracking-[0.26em] text-[#1F5F4A] font-semibold mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Rangrezza 3.0', to: '/about' },
                { label: 'Signature Menu', to: '/menu' },
                { label: 'Dining Pods', to: '/dining-pods' },
                { label: 'Banquet Hall', to: '/banquet-hall' },
                { label: 'Neurons RestroBar', to: '/neurons' },
                { label: 'Janta Fridge', to: '/janta-fridge' },
                { label: 'Gallery', to: '/gallery' },
                { label: 'Contact & Reserve', to: '/contact#reservation' },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-[#4A382C] hover:text-[#C95B2B] font-medium transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h3 className="text-xs uppercase tracking-[0.26em] text-[#1F5F4A] font-semibold mb-4">
              Concierge
            </h3>
            <div className="space-y-3 text-sm">
              <a
                href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2 font-semibold text-[#231812] hover:text-[#C95B2B] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#C95B2B]" />
                <span>{BRAND_INFO.phone}</span>
              </a>
              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="flex items-center gap-2 text-[#4A382C] hover:text-[#C95B2B] transition-colors break-all"
              >
                <Mail className="w-3.5 h-3.5 text-[#C95B2B] shrink-0" />
                <span>{BRAND_INFO.email}</span>
              </a>
              <p className="text-xs text-[#6B5444] pt-1">
                Daily: {BRAND_INFO.hours.dining}
              </p>
            </div>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6B5444]">
          <p>© 2026 Rangrezza Restaurant &amp; Banquet Hall. All rights reserved.</p>
          <p className="uppercase tracking-[0.22em] text-[10px] text-[#1F5F4A] font-semibold">
            Gorakhpur · Est. 2018
          </p>
        </div>
      </motion.div>
    </footer>
  );
}

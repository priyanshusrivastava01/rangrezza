import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CalendarDays, Compass, UtensilsCrossed } from 'lucide-react';
import PageMeta from '../components/PageMeta';

export default function NotFoundPage() {
  return (
    <section className="min-h-[80vh] bg-[#FFFDF9] text-[#231812] pt-36 pb-24 px-6 flex items-center justify-center">
      <PageMeta
        title="Page Not Found — RANGREZZA 3.0"
        description="The page you requested could not be found on Rangrezza 3.0."
        noindex
      />
      <div className="max-w-xl w-full text-center bg-[#FAF5EB] border border-[#E5D6C3] rounded-[2rem] p-8 sm:p-12 shadow-lg space-y-6">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF0E6] border border-[#F2C6AA] text-[11px] uppercase tracking-[0.24em] text-[#C84B24] font-bold">
          <Compass className="w-3.5 h-3.5" />
          404 · Page Not Found
        </span>

        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#1E1510] leading-tight">
          This Table Isn&apos;t On Our Floor Plan
        </h1>

        <p className="text-sm sm:text-base text-[#5C4636] leading-relaxed">
          The link you followed may be outdated or the address may have been mistyped. Let&apos;s
          guide you back to Rangrezza 3.0 in Gorakhpur.
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-[#C95B2B] hover:bg-[#B0491E] text-white px-6 py-3 rounded-full text-xs uppercase tracking-[0.18em] font-semibold shadow-sm transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <Link
            to="/menu"
            className="inline-flex items-center gap-2 bg-white hover:bg-[#1E1510] hover:text-white text-[#1E1510] border border-[#DFD1BE] px-5 py-3 rounded-full text-xs uppercase tracking-[0.18em] font-semibold transition-colors"
          >
            <UtensilsCrossed className="w-4 h-4 text-[#C95B2B]" />
            <span>Signature Menu</span>
          </Link>

          <Link
            to="/contact#reservation"
            className="inline-flex items-center gap-2 bg-white hover:bg-[#1F5F4A] hover:text-white text-[#1F5F4A] border border-[#DFD1BE] px-5 py-3 rounded-full text-xs uppercase tracking-[0.18em] font-semibold transition-colors"
          >
            <CalendarDays className="w-4 h-4" />
            <span>Reserve a Table</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

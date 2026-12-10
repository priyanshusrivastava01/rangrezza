import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig, motion, useReducedMotion } from 'framer-motion';
import { Phone, MessageCircle } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Preloader from './components/motion/Preloader';
import ScrollProgress from './components/motion/ScrollProgress';
import HomePage from './pages/HomePage';
import { BRAND_INFO } from './data/restaurantData';
import { EASE_SOFT, MOTION_FAST } from './data/motionConfig';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const RestaurantPage = lazy(() => import('./pages/RestaurantPage'));
const Rangrezza3Page = lazy(() => import('./pages/Rangrezza3Page'));
const BanquetHallPage = lazy(() => import('./pages/BanquetHallPage'));
const NeuronsPage = lazy(() => import('./pages/NeuronsPage'));
const JantaFridgePage = lazy(() => import('./pages/JantaFridgePage'));
const RuhaniRooftopPage = lazy(() => import('./pages/RuhaniRooftopPage'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return undefined;
    }

    const targetId = hash.replace(/^#/, '');
    let attempts = 0;
    let timerId;

    const scrollToTarget = () => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      attempts += 1;
      if (attempts < 15) {
        timerId = window.setTimeout(scrollToTarget, 80);
      }
    };

    scrollToTarget();
    return () => {
      if (timerId) window.clearTimeout(timerId);
    };
  }, [pathname, hash]);
  return null;
}

function AnimatedRoutes() {
  const { pathname } = useLocation();
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      key={pathname}
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: MOTION_FAST, ease: EASE_SOFT }}
    >
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/menu" element={<RestaurantPage />} />
        <Route path="/restaurant" element={<RestaurantPage />} />
        <Route path="/dining-pods" element={<Rangrezza3Page />} />
        <Route path="/rangrezza-3" element={<Rangrezza3Page />} />
        <Route path="/banquet-hall" element={<BanquetHallPage />} />
        <Route path="/neurons" element={<NeuronsPage />} />
        <Route path="/neurons-restrobar" element={<NeuronsPage />} />
        <Route path="/janta-fridge" element={<JantaFridgePage />} />
        <Route path="/ruhani-rooftop" element={<RuhaniRooftopPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </motion.div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollManager />
        <Preloader />
        <ScrollProgress />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:bg-[#C95B2B] focus:text-white focus:px-4 focus:py-2 focus:rounded-full focus:text-xs focus:font-bold focus:uppercase focus:tracking-wider focus:shadow-lg"
        >
          Skip to main content
        </a>

        <div className="min-h-screen bg-[#FFFDF9] text-[#231812] flex flex-col overflow-x-clip">
          <Navbar />
          <main id="main-content" className="flex-1">
            <Suspense fallback={<div className="min-h-screen bg-[#FFFDF9]" />}>
              <AnimatedRoutes />
            </Suspense>
          </main>
          <Footer />

          {/* Floating Quick Concierge Actions (WhatsApp & Call) */}
          <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
            <a
              href="https://wa.me/916394752711"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Rangrezza on WhatsApp (opens in new tab)"
              className="w-12 h-12 rounded-full bg-[#1F9D55] hover:bg-[#178244] text-white shadow-xl flex items-center justify-center transition-colors"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
            </a>
            <a
              href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
              aria-label={`Call Rangrezza at ${BRAND_INFO.phone}`}
              className="w-12 h-12 rounded-full bg-[#C95B2B] hover:bg-[#B0491E] text-white shadow-xl flex items-center justify-center transition-colors"
            >
              <Phone className="w-5 h-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}

import { Link, useLocation } from 'react-router-dom';
import { Home, Package, Layers, MessageCircle, Phone, Calendar, ChevronUp, Instagram } from 'lucide-react';
import { trackContact } from '../utils/metaPixel';

/**
 * FloatingConcierge
 * Matches BrandVaarta's exact floating UI:
 * - Left-edge sticky vertical tab ("Schedule Quote")
 * - Bottom-right circular WhatsApp & Scroll-to-Top buttons
 * - Mobile sticky 5-tab bottom navigation bar
 */
const FloatingConcierge = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Desktop Left-Edge Sticky Vertical Tab */}
      <a
        href="/#enquire"
        onClick={() => trackContact('Sticky Side Quote Tab', 'Global Floating UI')}
        className="hidden lg:flex fixed left-0 bottom-14 z-40 bg-[#0072B6] hover:bg-[#0284C7] text-white font-semibold text-[12px] tracking-wide px-2.5 py-4 rounded-r-lg shadow-lg transition-all duration-300 hover:pl-3.5 items-center gap-2"
        style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
      >
        <Calendar className="w-3.5 h-3.5 rotate-90 shrink-0" />
        <span>Request Bulk Quote</span>
      </a>

      {/* Desktop & Mobile Bottom-Right Floating Instagram + WhatsApp + Scroll-to-Top Stack */}
      <div className="fixed right-4 bottom-20 md:bottom-5 z-40 flex flex-col items-center gap-2.5">
        <a
          href="https://www.instagram.com/impressions_corp_gifts?utm_source=ig_web_button_share_sheet&dmpr=ZDNlZDc0MzIxNw=="
          target="_blank"
          rel="noreferrer"
          onClick={() => trackContact('Floating Instagram Button', 'Global Floating UI')}
          aria-label="Follow on Instagram"
          title="Instagram @impressions_corp_gifts"
          className="w-11 h-11 rounded-full bg-white hover:bg-[#F4F9FD] text-[#E1306C] shadow-[0_2px_12px_rgba(0,0,0,0.16)] flex items-center justify-center transition-transform duration-300 hover:scale-110 border border-gray-100"
        >
          <Instagram className="w-5 h-5" />
        </a>
        <a
          href="https://wa.me/917620872092?text=Hello%20Impressions%20Team,%20I%20would%20like%20to%20enquire%20about%20corporate%20gifting%20catalog%20and%20bulk%20pricing."
          target="_blank"
          rel="noreferrer"
          onClick={() => trackContact('Floating WhatsApp Button', 'Global Floating UI')}
          aria-label="Chat on WhatsApp"
          className="relative group w-11 h-11 rounded-full bg-white hover:bg-emerald-50 text-emerald-500 shadow-[0_2px_12px_rgba(0,0,0,0.16)] flex items-center justify-center transition-transform duration-300 hover:scale-110 border border-gray-100"
        >
          <span className="absolute inset-0 rounded-full bg-emerald-400/25 opacity-0 group-hover:opacity-100 group-hover:animate-ping pointer-events-none"></span>
          <MessageCircle className="w-5 h-5 fill-emerald-500 text-white relative z-10" />
        </a>
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="hidden md:flex w-10 h-10 rounded-full bg-white hover:bg-[#F4F9FD] text-[#333333] shadow-[0_2px_12px_rgba(0,0,0,0.14)] items-center justify-center transition-transform hover:scale-105 border border-gray-100 cursor-pointer"
        >
          <ChevronUp className="w-4 h-4" />
        </button>
      </div>

      {/* Mobile Floating Call Button */}
      <a
        href="tel:+917620872092"
        onClick={() => trackContact('Floating Call Button', 'Mobile Floating UI')}
        aria-label="Call Impressions"
        className="md:hidden fixed left-4 bottom-20 z-40 w-11 h-11 rounded-full bg-[#0072B6] hover:bg-[#0072B6] text-white shadow-lg flex items-center justify-center border-2 border-white"
      >
        <Phone className="w-5 h-5" />
      </a>

      {/* Mobile Sticky 5-Tab Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 shadow-[0_-4px_16px_rgba(0,0,0,0.06)]">
        <div className="grid grid-cols-5 h-16">
          <Link
            to="/"
            className={`flex flex-col items-center justify-center gap-1 text-[10px] font-bold ${
              isHome ? 'text-[#0072B6]' : 'text-[#333333]'
            }`}
          >
            <Home className="w-4 h-4" />
            <span>Home</span>
          </Link>
          <Link
            to="/shop"
            className={`flex flex-col items-center justify-center gap-1 text-[10px] font-bold ${
              location.pathname === '/shop' && !location.search ? 'text-[#0072B6]' : 'text-[#333333]'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>Products</span>
          </Link>
          <Link
            to="/shop?subcatalog=t-shirts"
            className="flex flex-col items-center justify-center gap-1 text-[10px] font-bold text-[#333333]"
          >
            <Layers className="w-4 h-4" />
            <span>Apparel</span>
          </Link>
          <Link
            to="/contact"
            className={`flex flex-col items-center justify-center gap-1 text-[10px] font-bold ${
              location.pathname === '/contact' ? 'text-[#0072B6]' : 'text-[#333333]'
            }`}
          >
            <Phone className="w-4 h-4" />
            <span>Contact</span>
          </Link>
          <a
            href="/#enquire"
            className="flex flex-col items-center justify-center gap-1 text-[10px] font-bold text-[#0072B6]"
          >
            <Calendar className="w-4 h-4" />
            <span>Quote</span>
          </a>
        </div>
      </nav>
    </>
  );
};

export default FloatingConcierge;

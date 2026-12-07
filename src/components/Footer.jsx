import { Link } from 'react-router-dom';
import { Mail, MessageCircle, MapPin, Clock, Instagram } from 'lucide-react';
import { trackContact } from '../utils/metaPixel';

const Footer = () => {
  return (
    <footer className="bg-[#0A1E36] text-white/90 pb-20 md:pb-0">
      {/* Main Footer Section matching BrandVaarta exact 3-column proportions */}
      <div className="max-w-[1240px] mx-auto px-5 py-10 border-b border-[rgba(129,129,129,0.2)]">
        <div className="flex flex-col lg:flex-row justify-between gap-8">
          {/* Left Column (46%) */}
          <div className="lg:w-[46%]">
            <Link to="/" className="inline-block mb-4 bg-white/95 px-4 py-2 rounded-xl">
              <img src="/logo-cropped.png" alt="Impressions Corporate Gifts" className="h-11 sm:h-12 w-auto object-contain" />
            </Link>
            <p className="text-white/90 text-[14px] leading-relaxed max-w-md font-normal mb-5">
              Impressions Corporate Gifts helps Indian enterprises build meaningful brand connections with authorized retail apparel, custom-branded hampers, and pan-India doorstep fulfillment.
            </p>
            <a
              href="https://www.instagram.com/impressions_corp_gifts?utm_source=ig_web_button_share_sheet&dmpr=ZDNlZDc0MzIxNw=="
              target="_blank"
              rel="noreferrer"
              onClick={() => trackContact('Footer Instagram Pill', 'Footer')}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/10 hover:bg-[#0072B6] border border-white/15 text-white text-[13px] font-semibold transition-all duration-300 hover:-translate-y-0.5"
            >
              <Instagram className="w-4 h-4 text-[#38BDF8]" />
              <span>Follow @impressions_corp_gifts</span>
            </a>
          </div>

          {/* Right Wrapper (54%) */}
          <div className="lg:w-[54%] grid grid-cols-1 sm:grid-cols-12 gap-8">
            {/* Useful Links (33% -> 4 cols) */}
            <div className="sm:col-span-5">
              <h4 className="font-display text-[#38BDF8] font-bold text-sm uppercase tracking-wider mb-4">
                USEFUL LINKS
              </h4>
              <ul className="space-y-1 text-[14px] font-semibold uppercase">
                <li>
                  <Link to="/" className="block py-1.5 text-white hover:text-[#38BDF8] transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/shop" className="block py-1.5 text-white hover:text-[#38BDF8] transition-colors">
                    Corporate Catalog
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="block py-1.5 text-white hover:text-[#38BDF8] transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="block py-1.5 text-white hover:text-[#38BDF8] transition-colors">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link to="/cart" className="block py-1.5 text-white hover:text-[#38BDF8] transition-colors">
                    Inquiry Cart
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Us (56% -> 7 cols) */}
            <div className="sm:col-span-7">
              <h4 className="font-display text-[#38BDF8] font-bold text-sm uppercase tracking-wider mb-4">
                CONTACT US
              </h4>
              <div className="space-y-2.5 text-[14px] text-white/90">
                <div className="flex items-start gap-2.5">
                  <Mail className="w-[18px] h-[18px] text-[#38BDF8] shrink-0 mt-0.5" />
                  <a href="mailto:support@impressions.com" className="hover:text-[#38BDF8] transition-colors">
                    support@impressions.com
                  </a>
                </div>
                <div className="flex items-start gap-2.5">
                  <MessageCircle className="w-[18px] h-[18px] text-[#38BDF8] shrink-0 mt-0.5" />
                  <a
                    href="https://wa.me/917620872092?text=Hello%20Impressions%20Team,%20I%20have%20an%20enquiry%20regarding%20corporate%20gifting."
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => trackContact('Footer WhatsApp', 'Footer')}
                    className="hover:text-[#38BDF8] transition-colors"
                  >
                    +91 76208 72092 (Call / WhatsApp)
                  </a>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-[18px] h-[18px] text-[#38BDF8] shrink-0 mt-0.5" />
                  <span className="leading-relaxed">
                    Chintamaninagar Ph1, Bibvewadi, Pune, Maharashtra 411037
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="w-[18px] h-[18px] text-[#38BDF8] shrink-0 mt-0.5" />
                  <span>Mon – Sat: 9:30 AM – 7:00 PM IST</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Instagram className="w-[18px] h-[18px] text-[#38BDF8] shrink-0 mt-0.5" />
                  <a
                    href="https://www.instagram.com/impressions_corp_gifts?utm_source=ig_web_button_share_sheet&dmpr=ZDNlZDc0MzIxNw=="
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => trackContact('Footer Instagram Link', 'Footer')}
                    className="hover:text-[#38BDF8] transition-colors"
                  >
                    @impressions_corp_gifts (Instagram)
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="bg-[#0A1E36] border-t border-white/15 py-5 text-center px-4">
        <p className="text-[13px] text-white/80">
          &copy; {new Date().getFullYear()} Impressions Corporate Gifts. Crafted for modern corporate gifting. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

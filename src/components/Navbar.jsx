import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ShoppingCart,
  Menu,
  X,
  Search,
  Heart,
  Shirt,
  Briefcase,
  Activity,
  ShieldCheck,
  ChevronDown
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { trackContact } from '../utils/metaPixel';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { getCartCount } = useCart();
  const { getWishlistCount } = useWishlist();
  const location = useLocation();
  const navigate = useNavigate();

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleHeaderSearch = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      navigate(`/shop?search=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/shop');
    }
    setIsOpen(false);
  };

  const isActivePath = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-50">
      {/* Tier 1: Top Utility Bar (#313131 exact match, 50px height on desktop) */}
      <div className="bg-[#313131] text-white/80 text-xs py-2 md:py-0 md:h-[50px] px-4 flex items-center">
        <div className="w-full max-w-[1324px] mx-auto flex flex-wrap md:flex-nowrap justify-between items-center gap-3">
          {/* Left Tagline */}
          <div className="hidden lg:block text-[12px] leading-[1.2] text-white/80 shrink-0 font-normal">
            Authorized corporate gifting partner • Pune &amp; Pan-India
          </div>

          {/* Center Search Pill (exact 2px solid #1B85C4, border-radius 35px, transparent bg) */}
          <form onSubmit={handleHeaderSearch} className="flex-1 max-w-[680px] mx-auto">
            <div className="relative flex items-center">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for products"
                className="w-full h-[32px] bg-transparent text-white placeholder-white/65 text-[12px] pl-4 pr-10 rounded-[35px] border-2 border-[#1B85C4] focus:outline-none focus:border-[#38BDF8] transition-colors"
              />
              <button
                type="submit"
                aria-label="Search Catalog"
                className="absolute right-2.5 text-white/85 hover:text-[#38BDF8] flex items-center justify-center transition-colors cursor-pointer"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>
          </form>

          {/* Right Action Buttons (#F6F6F6 with #333333 text, hover #38BDF8 white text, 5px radius) */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <Link
              to="/shop"
              className="h-[28px] px-3 bg-[#F6F6F6] hover:bg-[#38BDF8] text-[#333333] hover:text-white rounded-[5px] text-[11px] font-semibold uppercase tracking-wide flex items-center justify-center shadow-[inset_0_-2px_0_rgba(0,0,0,0.15)] transition-colors whitespace-nowrap"
            >
              EXPLORE CATALOG
            </Link>
            <a
              href="/#enquire"
              onClick={() => trackContact('Header Schedule/Quote Button', 'Top Bar')}
              className="h-[28px] px-3 bg-[#F6F6F6] hover:bg-[#38BDF8] text-[#333333] hover:text-white rounded-[5px] text-[11px] font-semibold uppercase tracking-wide flex items-center justify-center shadow-[inset_0_-2px_0_rgba(0,0,0,0.15)] transition-colors whitespace-nowrap"
            >
              REQUEST QUOTE
            </a>
          </div>
        </div>
      </div>

      {/* Tier 2: Main White Header */}
      <nav className="bg-white shadow-[0_1px_8px_rgba(0,0,0,0.08)]">
        <div className="max-w-[1324px] mx-auto px-4 sm:px-6">
          <div className="flex justify-between items-center h-[68px] sm:h-[72px]">
            {/* Left Logo */}
            <div className="flex items-center">
              <Link to="/" className="flex-shrink-0 flex items-center group py-1">
                <img
                  src="/logo-cropped.png"
                  alt="Impressions Corporate Gifts"
                  className="h-11 sm:h-[52px] w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
                />
              </Link>
            </div>

            {/* Centered Nav Links (Nunito 15px 700, active #38BDF8, hover #1B85C4, chevron #38BDF8) */}
            <div className="hidden md:flex items-center gap-7 text-[15px] font-bold capitalize">
              <Link
                to="/"
                className={`py-2 transition-colors ${
                  isActivePath('/') ? 'text-[#38BDF8]' : 'text-[#333333] hover:text-[#1B85C4]'
                }`}
              >
                Home
              </Link>

              {/* Corporate Catalog Dropdown */}
              <div className="relative group py-2">
                <Link
                  to="/shop"
                  className={`flex items-center gap-1 py-2 transition-colors ${
                    isActivePath('/shop')
                      ? 'text-[#38BDF8]'
                      : 'text-[#333333] group-hover:text-[#1B85C4]'
                  }`}
                >
                  <span>Products</span>
                  <ChevronDown className="w-3.5 h-3.5 text-[#38BDF8] transition-transform group-hover:rotate-180" />
                </Link>

                {/* Solid White Dropdown */}
                <div
                  className="absolute top-full left-0 w-[350px] bg-white border border-[#F1F1F1] rounded-xl shadow-[0_6px_24px_rgba(0,0,0,0.09)] p-3.5 hidden group-hover:block z-50"
                  style={{ backgroundColor: '#ffffff' }}
                >
                  <div className="text-[11px] uppercase tracking-wider text-[#0072B6] font-bold px-3 py-1.5 mb-2 border-b border-gray-100 flex items-center justify-between">
                    <span>Apparel &amp; Gifting Collections</span>
                    <span className="text-[10px] text-[#0072B6]">400+ Styles</span>
                  </div>

                  <Link
                    to="/shop?subcatalog=t-shirts"
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-semibold text-[#333333] hover:bg-[#F4F9FD] transition-all group/item"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#E1EFFA] text-[#0072B6] flex items-center justify-center shrink-0 group-hover/item:bg-[#0072B6] group-hover/item:text-white transition-colors">
                      <Shirt className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-bold text-[#333333] text-[13px] group-hover/item:text-[#0072B6]">
                        T-Shirts &amp; Polos
                      </div>
                      <div className="text-[11px] text-[#767676] font-normal">
                        Jack &amp; Jones, Scott International, Reebok, Rare Rabbit
                      </div>
                    </div>
                  </Link>

                  <Link
                    to="/shop?subcatalog=shirts"
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-semibold text-[#333333] hover:bg-[#E8F2FA] transition-all group/item"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#E8F2FA] text-[#005A94] flex items-center justify-center shrink-0 group-hover/item:bg-[#0072B6] group-hover/item:text-white transition-colors">
                      <Briefcase className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-bold text-[#333333] text-[13px] group-hover/item:text-[#0072B6]">
                        Formal &amp; Oxford Shirts
                      </div>
                      <div className="text-[11px] text-[#767676] font-normal">
                        Rare Rabbit, Monte Carlo, Arrow
                      </div>
                    </div>
                  </Link>

                  <Link
                    to="/shop?subcatalog=pants"
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-semibold text-[#333333] hover:bg-[#F4F9FD] transition-all group/item"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#E1EFFA] text-[#0072B6] flex items-center justify-center shrink-0 group-hover/item:bg-[#0072B6] group-hover/item:text-white transition-colors">
                      <Activity className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-bold text-[#333333] text-[13px] group-hover/item:text-[#0072B6]">
                        Pants &amp; Tracksuits
                      </div>
                      <div className="text-[11px] text-[#767676] font-normal">
                        Monte Carlo, Adidas, Puma
                      </div>
                    </div>
                  </Link>

                  <Link
                    to="/shop?subcatalog=jackets"
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-semibold text-[#333333] hover:bg-[#E8F2FA] transition-all group/item"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#E8F2FA] text-[#005A94] flex items-center justify-center shrink-0 group-hover/item:bg-[#0072B6] group-hover/item:text-white transition-colors">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-bold text-[#333333] text-[13px] group-hover/item:text-[#0072B6]">
                        Jackets &amp; Outerwear
                      </div>
                      <div className="text-[11px] text-[#767676] font-normal">
                        Reebok, Rare Rabbit, Jack &amp; Jones
                      </div>
                    </div>
                  </Link>

                  <div className="border-t border-gray-100 mt-2 pt-2">
                    <Link
                      to="/shop"
                      className="block text-center text-xs font-bold text-white bg-[#0072B6] hover:bg-[#0072B6] py-2 rounded-[7px] transition-colors"
                    >
                      View Full Corporate Catalog →
                    </Link>
                  </div>
                </div>
              </div>

              {/* Authorized Brands Dropdown */}
              <div className="relative group py-2">
                <Link
                  to="/shop"
                  className="flex items-center gap-1 py-2 text-[#333333] group-hover:text-[#1B85C4] transition-colors"
                >
                  <span>Brand Apparel</span>
                  <ChevronDown className="w-3.5 h-3.5 text-[#38BDF8] transition-transform group-hover:rotate-180" />
                </Link>
                <div
                  className="absolute top-full left-0 w-[230px] bg-white border border-[#F1F1F1] rounded-xl shadow-[0_6px_24px_rgba(0,0,0,0.09)] p-2.5 hidden group-hover:block z-50"
                  style={{ backgroundColor: '#ffffff' }}
                >
                  {[
                    'Puma',
                    'Adidas',
                    'Reebok',
                    'Rare Rabbit',
                    'Jack & Jones',
                    'Monte Carlo',
                    'Arrow',
                    'Scott International',
                    'French Connection',
                    'UCB (Benetton)'
                  ].map((brandName) => (
                    <Link
                      key={brandName}
                      to={`/shop?brand=${encodeURIComponent(brandName)}`}
                      className="block px-3 py-1.5 rounded-lg text-[13px] font-semibold text-[#333333] hover:text-[#0072B6] hover:bg-[#F4F9FD] transition-colors"
                    >
                      {brandName}
                    </Link>
                  ))}
                </div>
              </div>

              <Link
                to="/contact"
                className={`py-2 transition-colors ${
                  isActivePath('/contact') ? 'text-[#38BDF8]' : 'text-[#333333] hover:text-[#1B85C4]'
                }`}
              >
                Contact Us
              </Link>

              <Link
                to="/about"
                className={`py-2 transition-colors ${
                  isActivePath('/about') ? 'text-[#38BDF8]' : 'text-[#333333] hover:text-[#1B85C4]'
                }`}
              >
                About Us
              </Link>

              <a
                href="/#enquire"
                className="py-2 text-[#333333] hover:text-[#1B85C4] transition-colors"
              >
                Bulk Quote
              </a>
            </div>

            {/* Right Minimalist Account / Shortlist & Cart Icons */}
            <div className="hidden md:flex items-center gap-4">
              <Link
                to="/wishlist"
                className="relative p-1.5 text-[#333333] hover:text-[#0072B6] transition-colors"
                title="Shortlist"
              >
                <Heart className="w-5 h-5 stroke-[1.75]" />
                {getWishlistCount() > 0 && (
                  <span className="absolute -top-1 -right-1.5 bg-[#0072B6] text-white text-[10px] font-bold rounded-full h-4 min-w-[16px] px-1 flex items-center justify-center">
                    {getWishlistCount()}
                  </span>
                )}
              </Link>

              <Link
                to="/cart"
                className="relative p-1.5 text-[#333333] hover:text-[#0072B6] transition-colors"
                title="Inquiry Cart"
              >
                <ShoppingCart className="w-5 h-5 stroke-[1.75]" />
                <span className="absolute -top-1 -right-1.5 bg-[#1B85C4] text-white text-[10px] font-bold rounded-full h-4 min-w-[16px] px-1 flex items-center justify-center">
                  {getCartCount()}
                </span>
              </Link>
            </div>

            {/* Mobile Icons + Menu Toggle */}
            <div className="md:hidden flex items-center space-x-2">
              <Link to="/wishlist" className="relative p-2 text-[#333333]">
                <Heart className="w-5 h-5" />
                {getWishlistCount() > 0 && (
                  <span className="absolute top-1 right-1 bg-[#0072B6] text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                    {getWishlistCount()}
                  </span>
                )}
              </Link>
              <Link to="/cart" className="relative p-2 text-[#333333]">
                <ShoppingCart className="w-5 h-5" />
                <span className="absolute top-1 right-1 bg-[#1B85C4] text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                  {getCartCount()}
                </span>
              </Link>
              <button
                onClick={toggleMenu}
                aria-label="Toggle navigation menu"
                className="text-[#333333] hover:text-[#0072B6] p-2"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {isOpen && (
          <div className="md:hidden border-t border-gray-100 bg-white shadow-xl" style={{ backgroundColor: '#ffffff' }}>
            <div className="px-4 pt-3 pb-6 space-y-2">
              <Link
                to="/"
                onClick={toggleMenu}
                className="block px-3 py-2 text-sm font-bold text-[#333333] hover:text-[#0072B6] hover:bg-[#F4F9FD] rounded-lg"
              >
                Home
              </Link>
              <div className="py-1">
                <Link
                  to="/shop"
                  onClick={toggleMenu}
                  className="block px-3 py-2 text-sm font-bold text-[#333333] hover:text-[#0072B6] hover:bg-[#F4F9FD] rounded-lg"
                >
                  Corporate Catalog
                </Link>
                <div className="pl-4 space-y-1 mt-1 border-l-2 border-[#1B85C4]/40 ml-3">
                  <Link to="/shop?subcatalog=t-shirts" onClick={toggleMenu} className="block py-1 text-xs font-semibold text-gray-600">
                    T-Shirts &amp; Polos
                  </Link>
                  <Link to="/shop?subcatalog=shirts" onClick={toggleMenu} className="block py-1 text-xs font-semibold text-gray-600">
                    Formal &amp; Oxford Shirts
                  </Link>
                  <Link to="/shop?subcatalog=pants" onClick={toggleMenu} className="block py-1 text-xs font-semibold text-gray-600">
                    Pants &amp; Tracksuits
                  </Link>
                  <Link to="/shop?subcatalog=jackets" onClick={toggleMenu} className="block py-1 text-xs font-semibold text-gray-600">
                    Jackets &amp; Outerwear
                  </Link>
                </div>
              </div>
              <Link
                to="/about"
                onClick={toggleMenu}
                className="block px-3 py-2 text-sm font-bold text-[#333333] hover:text-[#0072B6] hover:bg-[#F4F9FD] rounded-lg"
              >
                About Us
              </Link>
              <Link
                to="/contact"
                onClick={toggleMenu}
                className="block px-3 py-2 text-sm font-bold text-[#333333] hover:text-[#0072B6] hover:bg-[#F4F9FD] rounded-lg"
              >
                Contact Us
              </Link>
              <a
                href="/#enquire"
                onClick={toggleMenu}
                className="block text-center mt-3 py-3 rounded-[7px] text-xs font-bold uppercase tracking-wider text-white bg-[#0072B6]"
              >
                Request Bulk Quote
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;

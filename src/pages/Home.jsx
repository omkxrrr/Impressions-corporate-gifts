import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { BrandTileLogo } from '../components/BrandLogo';
import { Reveal, CountUpMetric } from '../components/MotionPrimitives';
import { useProducts } from '../context/ProductContext';
import {
  Truck,
  ShieldCheck,
  Gift,
  ArrowRight,
  Award,
  CheckCircle2,
  PhoneCall,
  Sparkles,
  Shirt,
  Briefcase,
  Activity,
  Layers,
  ChevronLeft,
  ChevronRight,
  Palette,
  Clock,
  Building2,
  PackageCheck,
  Users,
  Headphones,
  Box,
  MapPin
} from 'lucide-react';
import { matchesBrand, detectBrand, matchesSubCatalog } from '../utils/catalogCategories';
import { getHeroBanners, DEFAULT_BANNERS } from '../services/bannerService';
import { trackLead, trackContact } from '../utils/metaPixel';

const Home = () => {
  const { products } = useProducts();
  const [heroBanners, setHeroBanners] = useState(DEFAULT_BANNERS);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStartX, setTouchStartX] = useState(null);
  const [touchEndX, setTouchEndX] = useState(null);
  const [isSwiping, setIsSwiping] = useState(false);

  // Featured product tabs
  const [activeProductTab, setActiveProductTab] = useState('all');

  // Animated typing words in Inquiry section ("Expect clarity |", "Expect precision |", etc.)
  const typingWords = useMemo(
    () => ['authenticity', 'precision', 'clarity', 'timely delivery'],
    []
  );
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = typingWords[wordIndex];
    const speed = isDeleting ? 55 : 95;

    const timeout = setTimeout(() => {
      if (!isDeleting && charIndex < currentWord.length) {
        setCharIndex((c) => c + 1);
      } else if (!isDeleting && charIndex === currentWord.length) {
        setTimeout(() => setIsDeleting(true), 1300);
      } else if (isDeleting && charIndex > 0) {
        setCharIndex((c) => c - 1);
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setWordIndex((w) => (w + 1) % typingWords.length);
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, wordIndex, typingWords]);

  // Fetch live banners dynamically from cloud/localStorage
  useEffect(() => {
    let isMounted = true;
    const loadLiveBanners = () => {
      getHeroBanners().then((loaded) => {
        if (isMounted && Array.isArray(loaded) && loaded.length > 0) {
          const activeOnly = loaded.filter((b) => b.isActive !== false);
          setHeroBanners(activeOnly.length > 0 ? activeOnly : loaded);
        }
      });
    };

    loadLiveBanners();
    window.addEventListener('impressions_banners_updated', loadLiveBanners);
    window.addEventListener('storage', loadLiveBanners);

    return () => {
      isMounted = false;
      window.removeEventListener('impressions_banners_updated', loadLiveBanners);
      window.removeEventListener('storage', loadLiveBanners);
    };
  }, []);

  // Auto-play timer for hero banner slider
  useEffect(() => {
    if (isPaused || heroBanners.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroBanners.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused, heroBanners.length]);

  const activeBanner =
    (heroBanners && heroBanners[currentSlide]) ||
    (heroBanners && heroBanners[0]) ||
    DEFAULT_BANNERS[0] ||
    {};

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroBanners.length);
  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + heroBanners.length) % heroBanners.length);

  // Touch swipe handlers
  const handleTouchStart = (e) => {
    setIsPaused(true);
    setTouchStartX(e.targetTouches[0].clientX);
    setTouchEndX(null);
    setIsSwiping(false);
  };

  const handleTouchMove = (e) => {
    const currentX = e.targetTouches[0].clientX;
    setTouchEndX(currentX);
    if (touchStartX !== null && Math.abs(touchStartX - currentX) > 10) {
      setIsSwiping(true);
    }
  };

  const handleTouchEnd = () => {
    setIsPaused(false);
    if (touchStartX !== null && touchEndX !== null) {
      const diff = touchStartX - touchEndX;
      if (diff > 45) nextSlide();
      else if (diff < -45) prevSlide();
    }
    setTimeout(() => setIsSwiping(false), 50);
    setTouchStartX(null);
    setTouchEndX(null);
  };

  // Dynamic brand partners for the marquee slider
  const activeStoreBrands = useMemo(() => {
    const KNOWN_STORE_ORDER = [
      'Puma',
      'Adidas',
      'Reebok',
      'Scott International',
      'Rare Rabbit',
      'Jack & Jones',
      'Monte Carlo',
      'French Connection',
      'UCB (Benetton)',
      'Arrow'
    ];

    const brandCounts = new Map();
    (products || []).forEach((p) => {
      const b = detectBrand(p);
      if (b && b !== 'Unbranded' && b !== 'Corporate Collection') {
        brandCounts.set(b, (brandCounts.get(b) || 0) + 1);
      }
    });

    let detectedBrandNames = KNOWN_STORE_ORDER;
    if (brandCounts.size > 0) {
      const activeKnown = KNOWN_STORE_ORDER.filter((bName) => {
        const count =
          brandCounts.get(bName) || (products || []).filter((p) => matchesBrand(p, bName)).length;
        return count > 0;
      });
      const additional = Array.from(brandCounts.keys()).filter(
        (bName) => !KNOWN_STORE_ORDER.includes(bName) && (brandCounts.get(bName) || 0) > 0
      );
      detectedBrandNames = [...activeKnown, ...additional];
    }

    return detectedBrandNames.map((title) => ({ title }));
  }, [products]);

  const { row1Brands, row2Brands } = useMemo(() => {
    if (!activeStoreBrands.length) return { row1Brands: [], row2Brands: [] };
    const half = Math.ceil(activeStoreBrands.length / 2);
    return {
      row1Brands: activeStoreBrands.slice(0, half),
      row2Brands: activeStoreBrands.slice(half)
    };
  }, [activeStoreBrands]);

  // Tabbed Featured Products (10 items = 2 rows × 5 columns matching BrandVaarta exact grid)
  const featuredProducts = useMemo(() => {
    const list = products || [];
    if (activeProductTab === 'all') return list.slice(0, 10);
    return list.filter((p) => matchesSubCatalog(p, activeProductTab)).slice(0, 10);
  }, [products, activeProductTab]);

  // 10 Category Tiles (5×2 checkerboard grid)
  const categoryTiles = [
    { title: 'T-Shirts & Polos', link: '/shop?subcatalog=t-shirts', Icon: Shirt },
    { title: 'Formal Shirts', link: '/shop?subcatalog=shirts', Icon: Briefcase },
    { title: 'Pants & Tracksuits', link: '/shop?subcatalog=pants', Icon: Activity },
    { title: 'Jackets & Outerwear', link: '/shop?subcatalog=jackets', Icon: ShieldCheck },
    { title: 'Puma Collection', link: '/shop?brand=Puma', Icon: Award },
    { title: 'Adidas Collection', link: '/shop?brand=Adidas', Icon: Layers },
    { title: 'Rare Rabbit', link: '/shop?brand=Rare%20Rabbit', Icon: Sparkles },
    { title: 'Jack & Jones', link: '/shop?brand=Jack%20%26%20Jones', Icon: Gift },
    { title: 'Monte Carlo', link: '/shop?brand=Monte%20Carlo', Icon: Building2 },
    { title: 'Arrow & UCB', link: '/shop?brand=Arrow', Icon: PackageCheck }
  ];

  return (
    <div className="flex flex-col font-sans bg-white text-[#333333] selection:bg-[#0072B6] selection:text-white">
      {/* 1. HERO SECTION — Exact #F4F9FD 2-Column Split + Concentric Rings + Floating Badges + Animated Banner Slider */}
      <section
        className="bg-[#F4F9FD] pt-7 pb-12 sm:pt-10 sm:pb-16 overflow-hidden relative"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="max-w-[1222px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-6">
            {/* Left Column (~48%) */}
            <div className="w-full lg:w-[48%] text-left z-10">
              {/* Eyebrow Badge */}
              <div
                className="inline-block bg-white px-[15px] py-[8px] rounded-[15px] shadow-[0_0_10px_rgba(0,0,0,0.07)] mb-5 animate-hero-up"
                style={{ animationDelay: '60ms' }}
              >
                <span className="font-sans text-[12px] sm:text-[14px] font-semibold uppercase tracking-[1.7px] text-[#005A94]">
                  GIFT SMARTER. IMPRESS FASTER
                </span>
              </div>

              {/* H1 (Outfit 37px Bold #0072B6) */}
              <h1
                className="font-display text-[30px] sm:text-[37px] font-bold text-[#0072B6] leading-[1.2] mb-4 animate-hero-up"
                style={{ animationDelay: '150ms' }}
              >
                Corporate Gifting That Builds Lasting Brand Connections
              </h1>

              {/* Intro Copy (Nunito 17px #767676) */}
              <p
                className="font-sans text-[15px] sm:text-[17px] text-[#767676] font-normal leading-relaxed lg:pr-6 mb-7 animate-hero-up"
                style={{ animationDelay: '240ms' }}
              >
                Discover 400+ authorized retail apparel styles, bespoke corporate hampers, and custom-branded gifting curated for teams, clients, and enterprise milestones across India.
              </p>

              {/* Sharp Rectangular CTAs matching BrandVaarta */}
              <div
                className="flex flex-wrap items-center gap-4 sm:gap-5 animate-hero-up"
                style={{ animationDelay: '320ms' }}
              >
                <Link
                  to="/shop"
                  className="btn-shine inline-flex items-center justify-center px-8 py-[14px] bg-[#0072B6] hover:bg-white text-white hover:text-[#0A2540] border border-[#0072B6] shadow-[2px_2px_0px_0px_#38BDF8] hover:-translate-y-0.5 text-[15px] sm:text-[16px] font-medium tracking-[-0.01em] transition-all duration-200 rounded-none"
                >
                  Explore Catalog
                </Link>
                <a
                  href="#enquire"
                  onClick={() => trackContact('Hero Secondary CTA', 'Hero')}
                  className="group inline-flex items-center justify-center gap-2 px-8 py-[14px] bg-white hover:bg-[#0072B6] text-[#0A2540] hover:text-white border border-[#0072B6] hover:-translate-y-0.5 text-[15px] sm:text-[16px] font-medium tracking-[-0.01em] transition-all duration-200 rounded-none"
                >
                  <span>Request Bulk Quote</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </div>
            </div>

            {/* Right Column (~52%) — Concentric Rings + Animated Hero Banner Slider + 3 Floating White Badges */}
            <div className="w-full lg:w-[52%] relative flex items-center justify-center py-4 animate-hero-up" style={{ animationDelay: '200ms' }}>
              {/* Faint Concentric Decorative Rings with slow orbital motion */}
              <div className="absolute w-[310px] h-[310px] sm:w-[420px] sm:h-[420px] rounded-full border border-dashed border-[#1B85C4]/25 pointer-events-none animate-spin-slow"></div>
              <div className="absolute w-[230px] h-[230px] sm:w-[320px] sm:h-[320px] rounded-full border border-[#0072B6]/15 pointer-events-none animate-spin-slow-reverse"></div>

              {/* Animated Horizontal Banner Showcase Card */}
              <div
                className="relative w-full max-w-[540px] rounded-2xl overflow-hidden shadow-[0_14px_40px_rgba(0,114,182,0.18)] border border-white bg-white z-10"
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
              >
                <div
                  className="flex w-full transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] will-change-transform"
                  style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                >
                  {heroBanners.map((banner, idx) => (
                    <div key={banner.id || idx} className="w-full shrink-0 min-w-full relative">
                      <Link
                        to={banner.ctaLink || '/shop'}
                        onClick={(e) => {
                          if (isSwiping) e.preventDefault();
                        }}
                        className="block w-full"
                      >
                        <img
                          src={banner.bannerImg || '/images/banners/hero-corporate-apparel.png'}
                          alt={banner.titlePrefix || `Impressions Banner ${idx + 1}`}
                          className="w-full h-auto aspect-[7/4] object-cover object-center"
                          loading={idx === 0 ? 'eager' : 'lazy'}
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = '/images/banners/hero-corporate-apparel.png';
                          }}
                        />
                      </Link>
                    </div>
                  ))}
                </div>

                {/* Slider Arrows & Dots */}
                {heroBanners.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={prevSlide}
                      aria-label="Previous Banner"
                      className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/85 hover:bg-[#0072B6] text-[#333333] hover:text-white flex items-center justify-center shadow transition-colors cursor-pointer z-20"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={nextSlide}
                      aria-label="Next Banner"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/85 hover:bg-[#0072B6] text-[#333333] hover:text-white flex items-center justify-center shadow transition-colors cursor-pointer z-20"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                    <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-black/45 px-2.5 py-1 rounded-full z-20">
                      {heroBanners.map((_, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setCurrentSlide(idx)}
                          className={`h-1.5 rounded-full transition-all cursor-pointer ${
                            currentSlide === idx ? 'w-5 bg-[#38BDF8]' : 'w-1.5 bg-white/60'
                          }`}
                          aria-label={`Slide ${idx + 1}`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* 3 Floating Glassmorphic Badge Cards (Desktop overlay matching BrandVaarta hero cards) */}
              <div className="hidden xl:block absolute -top-2 right-6 z-20 bg-white/95 backdrop-blur-md px-3.5 py-2.5 rounded-xl shadow-[0_6px_22px_rgba(0,0,0,0.08)] border border-sky-100 max-w-[195px] animate-float-slow">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="w-2 h-2 rounded-full bg-[#0072B6] animate-pulse"></span>
                  <span className="font-display text-xs font-bold text-[#0072B6]">Welcome Kits</span>
                </div>
                <p className="text-[10px] text-[#767676] leading-snug">
                  Employee Onboarding Apparel &amp; Desk Sets
                </p>
              </div>

              <div className="hidden xl:block absolute bottom-4 -left-4 z-20 bg-white/95 backdrop-blur-md px-3.5 py-2.5 rounded-xl shadow-[0_6px_22px_rgba(0,0,0,0.08)] border border-sky-100 max-w-[205px] animate-float-delayed">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="w-2 h-2 rounded-full bg-[#0072B6] animate-pulse"></span>
                  <span className="font-display text-xs font-bold text-[#0072B6]">Corporate Gifting</span>
                </div>
                <p className="text-[10px] text-[#767676] leading-snug">
                  Branded gifts for clients, teams, and corporate events
                </p>
              </div>

              <div className="hidden xl:block absolute bottom-6 -right-4 z-20 bg-white/95 backdrop-blur-md px-3.5 py-2.5 rounded-xl shadow-[0_6px_22px_rgba(0,0,0,0.08)] border border-sky-100 max-w-[210px] animate-float-gentle">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="w-2 h-2 rounded-full bg-[#0072B6] animate-pulse"></span>
                  <span className="font-display text-xs font-bold text-[#0072B6]">Branded Merchandise</span>
                </div>
                <p className="text-[10px] text-[#767676] leading-snug">
                  Custom embroidery &amp; printing with your logo
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OVERLAPPING STATS BANNER (Exact #0072B6 rounded-[15px] 5-column ribbon) */}
      <section className="bg-white py-3 px-4">
        <Reveal className="max-w-[1211px] mx-auto -mt-8 sm:-mt-10 relative z-20 bg-[#0072B6] rounded-[15px] px-4 py-4 sm:py-3.5 sm:px-6 hover:shadow-[0_10px_28px_rgba(0,114,182,0.28)] transition-shadow duration-300">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 items-center">
            {[
              { title: '400+', count: 400, suffix: '+', subtitle: 'Product Offering', Icon: PackageCheck },
              { title: '2 Hrs', count: 2, suffix: ' Hrs', subtitle: 'Mockup Turnaround', Icon: Clock },
              { title: 'End to End', subtitle: 'Dedicated Support', Icon: Headphones },
              { title: '50,000+', count: 50000, suffix: '+', subtitle: 'Gifts Delivered', Icon: Gift },
              { title: '4,000+', count: 4000, suffix: '+', subtitle: 'Pan-India Pin Codes', Icon: Truck }
            ].map((stat, idx) => {
              const StatIcon = stat.Icon;
              return (
                <div
                  key={stat.title}
                  className={`group flex items-center gap-3 justify-start sm:justify-center ${
                    idx === 4 ? 'col-span-2 sm:col-span-1 justify-center' : ''
                  }`}
                >
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#E8F2FA] text-[#0072B6] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110">
                    <StatIcon className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <div className="font-display font-semibold text-white text-[17px] sm:text-[19px] leading-tight">
                      {typeof stat.count === 'number' ? (
                        <CountUpMetric end={stat.count} suffix={stat.suffix} />
                      ) : (
                        stat.title
                      )}
                    </div>
                    <div className="font-sans text-white/90 text-[12px] font-normal leading-tight">
                      {stat.subtitle}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* 3. VALUE PILLARS — "Thoughtful Gifting, Designed For Real Impact" (1 row × 4 cols with giant 52px numbers) */}
      <section className="bg-[#F4F9FD] py-10 sm:py-12">
        <div className="max-w-[1211px] mx-auto px-4 sm:px-6">
          <div className="mb-8 max-w-4xl">
            <h2 className="font-display text-[26px] sm:text-[30px] font-semibold text-[#0072B6] leading-[37px] mb-2">
              Thoughtful Gifting, Designed For Real Brand Impact
            </h2>
            <p className="font-sans text-[14px] text-[#767676] leading-relaxed lg:pr-32">
              At Impressions Corporate Gifts, corporate gifting goes beyond transactional orders. Each product is sourced from authorized global labels, branded with precision, and delivered to build lasting goodwill.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {[
              {
                num: '1.',
                title: 'Purposeful Curation',
                desc: 'Practical retail-grade apparel and executive merchandise your teams actually love wearing.'
              },
              {
                num: '2.',
                title: 'Quality Assured',
                desc: '100% genuine products directly from Puma, Adidas, Rare Rabbit, Arrow, and partner brands.'
              },
              {
                num: '3.',
                title: 'Process Driven',
                desc: 'Digital mockups within 2 business hours, strict quality audits, and timeline tracking.'
              },
              {
                num: '4.',
                title: 'Packed With Care',
                desc: 'Rigid presentation boxes, custom greeting cards, and safe pan-India doorstep dispatch.'
              }
            ].map((pillar, idx) => (
              <Reveal key={pillar.num} delay={idx * 90} className="group flex items-start gap-3.5">
                <span className="font-display text-[48px] sm:text-[52px] font-semibold text-[#1B85C4] leading-none select-none shrink-0 transition-transform duration-300 group-hover:scale-110">
                  {pillar.num}
                </span>
                <div>
                  <h4 className="font-display text-[16px] font-semibold text-[#242424] mb-1 group-hover:text-[#0072B6] transition-colors">
                    {pillar.title}
                  </h4>
                  <p className="font-sans text-[14px] text-[#767676] leading-snug">{pillar.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. 3 PROMO IMAGE BANNERS (260px height, 8px radius, dark mask rgba(0,0,0,0.3) -> 0.6) */}
      <section className="bg-[#F4F9FD] py-6 sm:py-8">
        <div className="max-w-[1211px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10">
            {[
              {
                title: 'A Wide Range of Branded Apparel',
                img: '/images/banners/promo-apparel.png',
                link: '/shop?subcatalog=t-shirts'
              },
              {
                title: 'Corporate Gifts for Every Budget',
                img: '/images/banners/promo-budget-gifts.png',
                link: '/shop'
              },
              {
                title: 'Executive Kits for Lasting Impressions',
                img: '/images/banners/promo-executive-kits.png',
                link: '/shop?subcatalog=shirts'
              }
            ].map((promo, idx) => (
              <Reveal key={promo.title} delay={idx * 110}>
                <Link
                  to={promo.link}
                  className="relative h-[240px] sm:h-[265px] rounded-[8px] overflow-hidden group block shadow-sm hover:shadow-xl transition-shadow duration-300"
                >
                  <img
                    src={promo.img}
                    alt={promo.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = '/images/banners/promo-budget-gifts.png';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1E36]/85 via-transparent to-transparent group-hover:from-[#0A1E36]/95 transition-colors duration-300 p-[28px] flex flex-col justify-end">
                    <h3 className="font-display text-[22px] font-semibold text-white leading-tight mb-3 max-w-[240px] transition-transform duration-300 group-hover:-translate-y-1">
                      {promo.title}
                    </h3>
                    <span className="text-white text-[12px] font-bold uppercase tracking-wider underline underline-offset-4">
                      Explore
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. "TOP PICKS FOR CORPORATE GIFTS" — Exact #EFF6FC + Gradient Pill Button + Tabs + 5-Column Product Grid */}
      <section className="bg-[#EFF6FC] py-10 sm:py-12">
        <div className="max-w-[1211px] mx-auto px-4 sm:px-6">
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <span className="font-sans text-[14px] font-semibold text-[#005A94] block">
                Top picks for
              </span>
              <h2 className="font-display text-[28px] sm:text-[36px] font-semibold text-[#0072B6] leading-tight">
                Corporate Gifts
              </h2>
              <p className="font-sans text-[14px] text-[#767676] mt-0.5">
                Practical. Branded. Memorable.
              </p>
            </div>

            <a
              href="#enquire"
              className="btn-shine inline-flex items-center justify-center px-[25px] py-[12px] rounded-[49px] text-white font-display font-semibold text-[14px] shadow-[3px_4px_10px_0px_rgba(0,114,182,0.35)] hover:shadow-[4px_6px_16px_rgba(0,114,182,0.48)] hover:-translate-y-0.5 transition-all duration-300 self-start sm:self-auto"
              style={{ background: 'linear-gradient(40deg, #0072B6 0%, #0284C7 100%)' }}
            >
              Quick Quote Curator
            </a>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-6 border-b border-sky-200/50 mb-6">
            {[
              { id: 'all', label: 'All Picks' },
              { id: 't-shirts', label: 'T-Shirts & Polos' },
              { id: 'shirts', label: 'Formal Shirts' },
              { id: 'jackets', label: 'Jackets & Outerwear' }
            ].map((tab) => {
              const active = activeProductTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveProductTab(tab.id)}
                  className={`pb-2.5 font-display text-[15px] sm:text-[16px] font-semibold transition-colors cursor-pointer border-b-2 ${
                    active
                      ? 'text-[#0072B6] border-[#1B85C4]'
                      : 'text-[#333333] border-transparent hover:text-[#0072B6]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* 5-Column Product Grid */}
          {featuredProducts.length > 0 ? (
            <div
              key={activeProductTab}
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5 animate-tab-in"
            >
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-[8px] border border-gray-200 text-sm text-[#767676]">
              Loading corporate catalog picks...
            </div>
          )}

          {/* Centered Explore More Button */}
          <div className="mt-8 text-center">
            <Link
              to="/shop"
              className="inline-block bg-[#1B85C4] hover:bg-[#0072B6] text-white font-sans text-[12px] font-semibold rounded-[7px] px-6 py-2.5 transition-colors"
            >
              Explore More
            </Link>
          </div>
        </div>
      </section>

      {/* 6. EXPLORE GIFTING CATEGORIES — Exact 5×2 Checkerboard Pastel Grid (#F4F9FD bg) */}
      <section className="bg-[#F4F9FD] py-10 sm:py-12">
        <div className="max-w-[1211px] mx-auto px-4 sm:px-6">
          <div className="mb-7">
            <h2 className="font-display text-[26px] sm:text-[30px] font-semibold text-[#0072B6] leading-tight">
              Explore Gifting Categories
            </h2>
            <p className="font-sans text-[14px] text-[#767676] mt-1">
              Discover custom-brandable apparel &amp; merchandise collections tailored to every corporate occasion.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {categoryTiles.map((cat, idx) => {
              const Icon = cat.Icon;
              const isOdd = idx % 2 === 0;
              return (
                <Reveal key={cat.title} delay={idx * 45} className="h-full">
                  <Link
                    to={cat.link}
                    className={`group rounded-[15px] p-[18px_16px_24px] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_22px_rgba(0,114,182,0.16)] flex flex-col justify-between min-h-[120px] h-full ${
                      isOdd
                        ? 'bg-[#1B85C4]/[0.17] hover:bg-[#005A94]/[0.12] text-[#1B85C4]'
                        : 'bg-[#E8F2FA] hover:bg-[#1B85C4]/[0.17] text-[#005A94]'
                    }`}
                  >
                    <Icon className="w-8 h-8 mb-4 stroke-[1.75] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3" />
                    <div className="font-sans text-[16px] sm:text-[18px] font-semibold leading-tight flex items-center justify-between gap-1">
                      <span>{cat.title}</span>
                      <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. 3 ACTION PATH CARDS — Exact #F2F2F2 with 1px #E4E4E4 & 19px Radius */}
      <section className="bg-white py-8 sm:py-10">
        <div className="max-w-[1211px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Curate Your Own Kit',
                desc: 'Combine polos, shirts, jackets, or executive accessories to match your company branding.',
                cta: 'Start Curating',
                link: '/#enquire',
                Icon: Palette,
                isPurple: false
              },
              {
                title: 'Explore Catalog Collections',
                desc: 'Browse 400+ ready-to-brand styles across formal wear, activewear, and festive suites.',
                cta: 'Browse Catalog',
                link: '/shop',
                Icon: Layers,
                isPurple: true
              },
              {
                title: 'House of Branded Apparel',
                desc: 'Official corporate distribution from Puma, Adidas, Reebok, Rare Rabbit, Arrow & more.',
                cta: 'View Brands',
                link: '/shop',
                Icon: Award,
                isPurple: false
              }
            ].map((card, idx) => {
              const Icon = card.Icon;
              const isLinkExternalAnchor = card.link.startsWith('/#');
              return (
                <Reveal key={card.title} delay={idx * 100} className="h-full">
                  <div
                    className={`group bg-[#F2F2F2] border border-[#E4E4E4] rounded-[19px] p-[28px_24px] flex flex-col justify-between h-full transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_26px_rgba(0,114,182,0.14)] ${
                      card.isPurple ? 'hover:bg-[#1B85C4]/[0.11]' : 'hover:bg-[#0072B6]/[0.09]'
                    }`}
                  >
                    <div>
                      <Icon
                        className={`w-10 h-10 mb-4 transition-transform duration-300 group-hover:scale-110 ${
                          card.isPurple ? 'text-[#1B85C4]' : 'text-[#005A94]'
                        }`}
                      />
                      <h4
                        className={`font-sans text-[20px] font-semibold mb-2 ${
                          card.isPurple ? 'text-[#1B85C4]' : 'text-[#005A94]'
                        }`}
                      >
                        {card.title}
                      </h4>
                      <p className="font-sans text-[15px] text-[#767676] leading-relaxed mb-6">
                        {card.desc}
                      </p>
                    </div>

                    <div>
                      {isLinkExternalAnchor ? (
                        <a
                          href="#enquire"
                          className={`inline-block rounded-[7px] px-4 py-2.5 text-[11px] font-bold uppercase text-white transition-colors ${
                            card.isPurple
                              ? 'bg-[#1B85C4] hover:bg-[#0072B6]'
                              : 'bg-[#005A94] hover:bg-[#0072B6]'
                          }`}
                        >
                          {card.cta}
                        </a>
                      ) : (
                        <Link
                          to={card.link}
                          className={`inline-block rounded-[7px] px-4 py-2.5 text-[11px] font-bold uppercase text-white transition-colors ${
                            card.isPurple
                              ? 'bg-[#1B85C4] hover:bg-[#0072B6]'
                              : 'bg-[#005A94] hover:bg-[#0072B6]'
                          }`}
                        >
                          {card.cta}
                        </Link>
                      )}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. EXPLORE CURATED CORPORATE SETS — 4-Column #F2F2F2 Grid */}
      <section className="bg-white py-8 sm:py-10">
        <div className="max-w-[1211px] mx-auto px-4 sm:px-6">
          <div className="mb-7">
            <h2 className="font-display text-[26px] sm:text-[30px] font-semibold text-[#0072B6]">
              Explore Corporate Gifting Sets
            </h2>
            <p className="font-sans text-[14px] text-[#767676] mt-1">
              Ready-to-dispatch combinations crafted for teams, clients, and enterprise milestones.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Employee Kits',
                desc: 'Onboarding tees, polos, hoodies & welcome merchandise.',
                link: '/shop?subcatalog=t-shirts',
                Icon: Users,
                isPurple: false
              },
              {
                title: 'Client Suites',
                desc: 'Executive Oxford shirts, leatherettes & branded keepsakes.',
                link: '/shop?subcatalog=shirts',
                Icon: Briefcase,
                isPurple: true
              },
              {
                title: 'Event & Sports Kits',
                desc: 'Performance tracksuits, jerseys & teamwear for offsites.',
                link: '/shop?subcatalog=pants',
                Icon: Activity,
                isPurple: false
              },
              {
                title: 'Festive Hampers',
                desc: 'Diwali & annual milestone rigid boxes with logo branding.',
                link: '/shop?subcatalog=jackets',
                Icon: Gift,
                isPurple: true
              }
            ].map((set, idx) => {
              const Icon = set.Icon;
              return (
                <Reveal key={set.title} delay={idx * 90} className="h-full">
                  <div
                    className={`group bg-[#F2F2F2] border border-[#E4E4E4] rounded-[19px] p-[28px_22px] flex flex-col justify-between h-full transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_24px_rgba(0,114,182,0.14)] ${
                      set.isPurple ? 'hover:bg-[#1B85C4]/[0.11]' : 'hover:bg-[#0072B6]/[0.09]'
                    }`}
                  >
                    <div>
                      <Icon
                        className={`w-10 h-10 mb-4 transition-transform duration-300 group-hover:scale-110 ${
                          set.isPurple ? 'text-[#1B85C4]' : 'text-[#005A94]'
                        }`}
                      />
                      <h4
                        className={`font-sans text-[19px] font-semibold mb-2 ${
                          set.isPurple ? 'text-[#1B85C4]' : 'text-[#005A94]'
                        }`}
                      >
                        {set.title}
                      </h4>
                      <p className="font-sans text-[14px] text-[#767676] leading-relaxed mb-6">
                        {set.desc}
                      </p>
                    </div>
                    <div>
                      <Link
                        to={set.link}
                        className={`inline-block rounded-[7px] px-4 py-2 text-[11px] font-bold uppercase text-white transition-colors ${
                          set.isPurple
                            ? 'bg-[#1B85C4] hover:bg-[#0072B6]'
                            : 'bg-[#005A94] hover:bg-[#0072B6]'
                        }`}
                      >
                        Explore Collection
                      </Link>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. A SEAMLESS GIFTING PROCESS — Exact 2×2 Pastel Cards Flanking Central Visual (#F4F9FD bg) */}
      <section className="bg-[#F4F9FD] py-12 sm:py-16">
        <div className="max-w-[1211px] mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="font-display text-[26px] sm:text-[30px] font-semibold text-[#0072B6]">
              A Seamless Gifting Process
            </h2>
            <p className="font-sans text-[14px] text-[#767676] mt-1">
              From shortlisting styles to custom printing and doorstep delivery — handled end to end.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left Column (1 & 3 — Right-aligned on Desktop) */}
            <Reveal direction="right" className="lg:col-span-4 space-y-6">
              <div className="group bg-[#E1EFFA] rounded-[15px] p-[28px] lg:text-right hover:-translate-y-1 hover:shadow-md transition-all duration-300">
                <div className="flex lg:justify-end mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-white text-[#1B85C4] flex items-center justify-center shadow-xs transition-transform duration-300 group-hover:scale-110">
                    <Layers className="w-7 h-7" />
                  </div>
                </div>
                <h3 className="font-poppins text-[21px] font-semibold text-[#1B85C4] mb-2">
                  1. Curate Your Kit
                </h3>
                <p className="font-sans text-[15px] text-[#6B6B6B] leading-relaxed mb-3">
                  Select authorized brand apparel or custom hampers suited to your budget and team size.
                </p>
                <Link
                  to="/shop"
                  className="text-[13px] font-bold text-[#0072B6] underline underline-offset-4"
                >
                  Browse Catalog
                </Link>
              </div>

              <div className="group bg-[#E8F2FA] rounded-[15px] p-[28px] lg:text-right hover:-translate-y-1 hover:shadow-md transition-all duration-300">
                <div className="flex lg:justify-end mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-white text-[#005A94] flex items-center justify-center shadow-xs transition-transform duration-300 group-hover:scale-110">
                    <Palette className="w-7 h-7" />
                  </div>
                </div>
                <h3 className="font-poppins text-[21px] font-semibold text-[#005A94] mb-2">
                  3. Design &amp; Printing
                </h3>
                <p className="font-sans text-[15px] text-[#6B6B6B] leading-relaxed mb-3">
                  Precision computerized embroidery, UV print, laser engraving, and rigid box packaging.
                </p>
                <a
                  href="#enquire"
                  className="text-[13px] font-bold text-[#0072B6] underline underline-offset-4"
                >
                  Request Mockup
                </a>
              </div>
            </Reveal>

            {/* Center Graphic */}
            <Reveal direction="scale" delay={120} className="lg:col-span-4 flex flex-col items-center justify-center py-4">
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full bg-gradient-to-br from-[#E1EFFA] via-white to-[#E8F2FA] border border-sky-200/70 shadow-xl flex flex-col items-center justify-center p-6 text-center animate-float-slow">
                <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-[#0072B6] to-[#0072B6] text-white flex items-center justify-center shadow-lg mb-4 animate-pulse-soft">
                  <Gift className="w-10 h-10" />
                </div>
                <div className="font-display text-lg font-extrabold text-[#0072B6]">
                  Impressions Concierge
                </div>
                <p className="font-sans text-xs text-[#767676] mt-1">
                  Concept to Handshake in 4 Simple Steps
                </p>
                <span className="mt-3 px-3 py-1 rounded-full bg-white text-[#0072B6] text-[10px] font-bold uppercase tracking-wider border border-sky-200 shadow-2xs">
                  2-Hr Digital Preview
                </span>
              </div>
            </Reveal>

            {/* Right Column (2 & 4 — Left-aligned) */}
            <Reveal direction="left" delay={180} className="lg:col-span-4 space-y-6">
              <div className="group bg-[#E8F2FA] rounded-[15px] p-[28px] text-left hover:-translate-y-1 hover:shadow-md transition-all duration-300">
                <div className="flex justify-start mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-white text-[#005A94] flex items-center justify-center shadow-xs transition-transform duration-300 group-hover:scale-110">
                    <PhoneCall className="w-7 h-7" />
                  </div>
                </div>
                <h3 className="font-poppins text-[21px] font-semibold text-[#005A94] mb-2">
                  2. Brand Consultation
                </h3>
                <p className="font-sans text-[15px] text-[#6B6B6B] leading-relaxed mb-3">
                  Speak with our gifting specialists for digital logo previews and tiered volume tariffs.
                </p>
                <Link
                  to="/contact"
                  className="text-[13px] font-bold text-[#0072B6] underline underline-offset-4"
                >
                  Contact Us
                </Link>
              </div>

              <div className="group bg-[#E1EFFA] rounded-[15px] p-[28px] text-left hover:-translate-y-1 hover:shadow-md transition-all duration-300">
                <div className="flex justify-start mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-white text-[#1B85C4] flex items-center justify-center shadow-xs transition-transform duration-300 group-hover:scale-110">
                    <Truck className="w-7 h-7" />
                  </div>
                </div>
                <h3 className="font-poppins text-[21px] font-semibold text-[#1B85C4] mb-2">
                  4. Office / Home Delivery
                </h3>
                <p className="font-sans text-[15px] text-[#6B6B6B] leading-relaxed mb-3">
                  Consolidated headquarters drop or direct individual employee shipping across India.
                </p>
                <a
                  href="#enquire"
                  className="text-[13px] font-bold text-[#0072B6] underline underline-offset-4"
                >
                  Schedule Dispatch
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 10. AUTHORIZED BRAND PARTNERS + ENTERPRISE CLIENTS MARQUEES (Impressions Originals) */}
      <section className="bg-white py-12 overflow-hidden border-y border-gray-100">
        <style>{`
          @keyframes brandScrollLeft {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          @keyframes brandScrollRight {
            0% { transform: translateX(-50%); }
            100% { transform: translateX(0); }
          }
          .animate-brand-track-left {
            display: flex;
            width: max-content;
            animation: brandScrollLeft 34s linear infinite;
          }
          .animate-brand-track-right {
            display: flex;
            width: max-content;
            animation: brandScrollRight 34s linear infinite;
          }
          .animate-brand-track-left:hover,
          .animate-brand-track-right:hover {
            animation-play-state: paused;
          }
        `}</style>

        <div className="max-w-[1211px] mx-auto px-4 sm:px-6 mb-8 text-center">
          <h2 className="font-display text-[26px] sm:text-[30px] font-semibold text-[#0072B6]">
            Authorized Global Brand Partners &amp; Enterprise Clients
          </h2>
          <p className="font-sans text-[14px] text-[#767676] mt-1">
            Official retail merchandise for leading corporates across India.
          </p>
        </div>

        {/* Brand Partners Row */}
        <div className="relative overflow-hidden space-y-3 mb-8">
          <div className="absolute left-0 top-0 bottom-0 w-4 sm:w-20 bg-gradient-to-r from-white via-white/80 to-transparent z-20 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-4 sm:w-20 bg-gradient-to-l from-white via-white/80 to-transparent z-20 pointer-events-none"></div>

          <div className="animate-brand-track-left flex gap-3 sm:gap-4">
            {[...row1Brands, ...row1Brands, ...row1Brands, ...row1Brands].map((brand, idx) => (
              <Link
                key={`b1-${brand.title}-${idx}`}
                to={`/shop?brand=${encodeURIComponent(brand.title)}`}
                className="w-[150px] sm:w-[200px] h-[54px] sm:h-[64px] bg-[#F4F9FD] rounded-xl border border-[#E1EFFA] hover:border-[#0072B6] px-3 sm:px-5 flex items-center justify-center shrink-0 transition-all"
              >
                <BrandTileLogo brand={brand.title} />
              </Link>
            ))}
          </div>

          <div className="animate-brand-track-right flex gap-3 sm:gap-4">
            {[...row2Brands, ...row2Brands, ...row2Brands, ...row2Brands].map((brand, idx) => (
              <Link
                key={`b2-${brand.title}-${idx}`}
                to={`/shop?brand=${encodeURIComponent(brand.title)}`}
                className="w-[150px] sm:w-[200px] h-[54px] sm:h-[64px] bg-[#E8F2FA]/60 rounded-xl border border-[#CFE4F5] hover:border-[#0072B6] px-3 sm:px-5 flex items-center justify-center shrink-0 transition-all"
              >
                <BrandTileLogo brand={brand.title} />
              </Link>
            ))}
          </div>
        </div>

        {/* Clients Logos Row */}
        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-4 sm:w-20 bg-gradient-to-r from-white via-white/80 to-transparent z-20 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-4 sm:w-20 bg-gradient-to-l from-white via-white/80 to-transparent z-20 pointer-events-none"></div>

          <div className="animate-brand-track-left flex gap-3 sm:gap-4">
            {[
              { id: 1, name: 'Advanta' },
              { id: 5, name: 'Emerson' },
              { id: 9, name: 'Mahyco' },
              { id: 10, name: 'PolyWorks' },
              { id: 14, name: 'H&R Block' },
              { id: 16, name: 'SLB' },
              { id: 17, name: 'Visteon' },
              { id: 20, name: 'Praj Industries' },
              { id: 23, name: 'Druva' },
              { id: 24, name: 'TATA Technologies' },
              { id: 25, name: 'BP' },
              { id: 26, name: 'POSCO Maharashtra' },
              { id: 1, name: 'Advanta' },
              { id: 5, name: 'Emerson' },
              { id: 9, name: 'Mahyco' },
              { id: 10, name: 'PolyWorks' },
              { id: 14, name: 'H&R Block' },
              { id: 16, name: 'SLB' },
              { id: 17, name: 'Visteon' },
              { id: 20, name: 'Praj Industries' },
              { id: 23, name: 'Druva' },
              { id: 24, name: 'TATA Technologies' },
              { id: 25, name: 'BP' },
              { id: 26, name: 'POSCO Maharashtra' }
            ].map((client, idx) => (
              <div
                key={`cl-${client.id}-${idx}`}
                className="w-[130px] sm:w-[165px] h-[54px] sm:h-[64px] bg-white rounded-xl border border-gray-200 p-2 flex items-center justify-center shrink-0"
                title={client.name}
              >
                <img
                  src={`/clients/client-${client.id}.png`}
                  alt={client.name}
                  className="max-h-8 sm:max-h-10 max-w-[105px] sm:max-w-[130px] object-contain"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. "WHY IMPRESSIONS" — 4 Elevated White Cards on #F5F5F5 */}
      <section className="bg-[#F5F5F5] py-10 sm:py-12">
        <div className="max-w-[1211px] mx-auto px-4 sm:px-6">
          <div className="mb-8">
            <h2 className="font-display text-[26px] sm:text-[30px] font-semibold text-[#0072B6]">
              Why Impressions Corporate Gifts
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Experienced Team',
                desc: 'Dedicated B2B gifting specialists managing Fortune 500 and enterprise dispatches seamlessly.',
                Icon: Users,
                isPurple: false
              },
              {
                title: 'Brand-Led Thinking',
                desc: 'Pantone-matched logo embroidery, debossing, and packaging designed around your brand identity.',
                Icon: Sparkles,
                isPurple: true
              },
              {
                title: 'Scalable from Day One',
                desc: 'Flexible batch fulfillment from 25 VIP boardroom kits to 10,000+ pan-India employee hampers.',
                Icon: Box,
                isPurple: false
              },
              {
                title: 'End-to-End Support',
                desc: 'One point of contact handling curation, sample mockups, GST compliance invoicing, and delivery.',
                Icon: ShieldCheck,
                isPurple: true
              }
            ].map((why, idx) => {
              const Icon = why.Icon;
              return (
                <Reveal key={why.title} delay={idx * 90} className="h-full">
                  <div
                    className="group bg-white border border-[#E4E4E4] rounded-[19px] p-[28px_22px] shadow-2xs hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300 h-full"
                  >
                    <Icon
                      className={`w-9 h-9 mb-4 transition-transform duration-300 group-hover:scale-110 ${
                        why.isPurple ? 'text-[#0072B6]' : 'text-[#005A94]'
                      }`}
                    />
                    <h4 className="font-sans text-[18px] font-semibold text-[#242424] mb-2 group-hover:text-[#0072B6] transition-colors">
                      {why.title}
                    </h4>
                    <p className="font-sans text-[14px] text-[#767676] leading-relaxed">{why.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 12. CUSTOM BRANDING & ON-DEMAND FULFILLMENT — Exact Split Layout on #F5F5F5 */}
      <section className="bg-[#F5F5F5] py-8 sm:py-10 border-t border-gray-200/70">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <Reveal direction="right" className="lg:col-span-6">
              <div className="inline-block bg-[#F4F9FD] px-[15px] py-[8px] rounded-[15px] shadow-[0_0_10px_rgba(0,0,0,0.07)] mb-4">
                <span className="font-sans text-[12px] sm:text-[13px] font-bold uppercase tracking-[1.7px] text-[#005A94]">
                  BRAND ONCE. SCALE ANYTIME
                </span>
              </div>
              <h2 className="font-display text-[26px] sm:text-[30px] font-semibold text-[#0072B6] leading-tight mb-3">
                Custom Branding &amp; Flexible Bulk Fulfillment
              </h2>
              <p className="font-sans text-[15px] sm:text-[16px] text-[#767676] leading-relaxed mb-6">
                Whether onboarding new hires monthly or launching festive gifting across branches, our fulfillment desk ensures consistent branding and zero operational headaches.
              </p>
              <a
                href="#enquire"
                className="inline-flex items-center gap-2 bg-white hover:bg-[#0072B6] text-[#0A2540] hover:text-white border border-[#0072B6] px-8 py-[14px] text-[15px] font-medium transition-colors rounded-none"
              >
                <span>Start Curating →</span>
              </a>
            </Reveal>

            <Reveal direction="left" delay={120} className="lg:col-span-6 space-y-5">
              <div className="bg-white rounded-[15px] p-6 border border-[#E4E4E4] hover:border-[#0072B6]/40 hover:shadow-md transition-all duration-300">
                <h4 className="font-display text-[17px] font-bold text-[#0072B6] mb-2">
                  For Growing &amp; Enterprise Teams
                </h4>
                <ul className="space-y-1.5 text-[14px] text-[#767676] list-disc pl-5">
                  <li>Consolidated branch dispatch or direct courier to employee home addresses</li>
                  <li>Multi-size apparel assortments pre-kitted and labeled department-wise</li>
                  <li>100% GST input tax credit compliant enterprise billing</li>
                </ul>
              </div>

              <div className="bg-white rounded-[15px] p-6 border border-[#E4E4E4] hover:border-[#0072B6]/40 hover:shadow-md transition-all duration-300">
                <h4 className="font-display text-[17px] font-bold text-[#0072B6] mb-2">
                  For Startups &amp; Lean Teams
                </h4>
                <ul className="space-y-1.5 text-[14px] text-[#767676] list-disc pl-5">
                  <li>Low MOQ trial batches starting from 25 units on top styles</li>
                  <li>Free digital logo placement mockups before committing bulk quantities</li>
                  <li>Fast 2–4 business day turnaround on ready stock items</li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 13. PAN-INDIA DOOR-TO-DOOR DELIVERY — 50/50 Split on #FFFFFF */}
      <section className="bg-white py-10 sm:py-12">
        <div className="max-w-[1211px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="lg:pr-8">
              <h2 className="font-display text-[26px] sm:text-[30px] font-semibold text-[#0072B6] leading-[33px] mb-2">
                Pan-India Door-to-Door Delivery
              </h2>
              <p className="font-sans italic text-[14px] text-[#005A94] font-semibold mb-4">
                Dispatched directly from Pune across 4,000+ Indian pin codes
              </p>
              <p className="font-sans text-[15px] text-[#767676] leading-relaxed mb-4">
                Whether your workforce works out of metro headquarters in Mumbai, Bengaluru, Delhi NCR, Hyderabad, and Pune or remotely across Tier-2 cities, every package arrives securely tracked and gift-ready.
              </p>
              <div className="flex flex-wrap gap-3 text-xs font-bold text-[#0072B6]">
                <span className="px-3 py-1.5 rounded-full bg-[#F4F9FD] border border-[#E1EFFA] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#0072B6]" />
                  <span>Pune Central Hub</span>
                </span>
                <span className="px-3 py-1.5 rounded-full bg-[#F4F9FD] border border-[#E1EFFA] flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-[#0072B6]" />
                  <span>Live Tracking Links</span>
                </span>
              </div>
            </div>

            <Reveal direction="left" delay={120} className="flex justify-center">
              <div className="w-full max-w-[360px] rounded-2xl bg-[#F4F9FD] border border-[#E1EFFA] p-6 text-center shadow-sm">
                <div className="grid grid-cols-3 gap-3 mb-4">
                  {['Delhi NCR', 'Mumbai', 'Pune HQ', 'Bengaluru', 'Hyderabad', 'Chennai'].map(
                    (city, idx) => (
                      <div
                        key={city}
                        className={`px-2 py-2 rounded-lg text-[11px] font-bold border transition-transform duration-300 hover:-translate-y-0.5 ${
                          idx === 2
                            ? 'bg-[#0072B6] text-white border-[#0072B6] animate-pulse-soft'
                            : 'bg-white text-[#333333] border-[#E1EFFA] hover:border-[#0072B6]/40'
                        }`}
                      >
                        {city}
                      </div>
                    )
                  )}
                </div>
                <p className="text-xs text-[#767676] font-medium">
                  Multi-city consolidated or individual home delivery across India
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 14. "LET'S DISCUSS YOUR GIFTING REQUIREMENTS" — Animated Typing Text + 6 Pill Inputs (#F5F5F5) */}
      <section className="bg-[#F5F5F5] py-12 sm:py-16 border-t border-gray-200/70" id="enquire">
        <div className="max-w-[1211px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Left Column with Animated Typing Text */}
            <div className="lg:px-4">
              <h2 className="font-display text-[28px] sm:text-[32px] font-semibold text-[#0072B6] leading-[36px] mb-3">
                Let&apos;s Discuss Your Gifting Requirements
              </h2>

              <div className="font-sans text-[17px] sm:text-[18px] font-semibold mb-4">
                <span className="text-[#333333]">Expect </span>
                <span className="text-[#0072B6] font-bold">
                  {typingWords[wordIndex].slice(0, charIndex)}
                </span>
                <span className="text-[#0072B6] animate-pulse font-bold">|</span>
              </div>

              <p className="font-sans text-[14px] text-[#767676] leading-relaxed mb-6 max-w-md">
                Share your requirements using the quick inquiry form. Our Pune corporate gifting desk responds within 2 business hours with curated options and volume tariffs.
              </p>

              <div className="space-y-2 text-[13px] text-[#333333] font-semibold">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0072B6]" />
                  <span>100% Genuine Branded Merchandise</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0072B6]" />
                  <span>Free Digital Mockups Before Bulk Order</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0072B6]" />
                  <span>Direct WhatsApp &amp; Phone Support (+91 76208 72092)</span>
                </div>
              </div>
            </div>

            {/* Right Column — Pill-Shaped Inputs Card */}
            <div className="bg-[#F5F5F5] rounded-[15px] shadow-[0_0_12px_rgba(0,0,0,0.08)] hover:shadow-[0_0_16px_rgba(0,0,0,0.14)] transition-shadow p-6 sm:p-8 border border-white">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const fd = new FormData(e.target);
                  const firstName = fd.get('firstName') || '';
                  const lastName = fd.get('lastName') || '';
                  const phone = fd.get('phone') || '';
                  const email = fd.get('email') || '';
                  const company = fd.get('company') || '';
                  const messageBody = fd.get('message') || '';
                  const topic = activeBanner?.enquiryTopic || 'Corporate Gifting Proposal';

                  const fullMsg = encodeURIComponent(
                    `Hello Impressions Executive Team,\n\nNew Corporate Callback Request:\n\n• Name: ${firstName} ${lastName}\n• Company: ${company}\n• Email: ${email}\n• Mobile: ${phone}\n• Topic: ${topic}\n• Requirement: ${messageBody}\n\nPlease call back with curated catalog & bulk rate card.`
                  );
                  trackLead('Executive Quotation Request', {
                    company,
                    name: `${firstName} ${lastName}`.trim(),
                    topic
                  });
                  window.open(`https://wa.me/917620872092?text=${fullMsg}`, '_blank');
                }}
                className="space-y-3.5"
              >
                {/* Row 1: First Name & Last Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[12.5px] font-semibold text-[#1F1F1F] mb-1">
                      First Name *
                    </label>
                    <input
                      name="firstName"
                      type="text"
                      required
                      placeholder="First Name"
                      className="w-full rounded-full border border-[#CFCFCF] bg-white px-4 py-2 text-[12.5px] text-[#333333] focus:outline-none focus:border-[#0072B6]"
                    />
                  </div>
                  <div>
                    <label className="block text-[12.5px] font-semibold text-[#1F1F1F] mb-1">
                      Last Name *
                    </label>
                    <input
                      name="lastName"
                      type="text"
                      required
                      placeholder="Last Name"
                      className="w-full rounded-full border border-[#CFCFCF] bg-white px-4 py-2 text-[12.5px] text-[#333333] focus:outline-none focus:border-[#0072B6]"
                    />
                  </div>
                </div>

                {/* Row 2: Mobile Number & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[12.5px] font-semibold text-[#1F1F1F] mb-1">
                      Mobile Number *
                    </label>
                    <input
                      name="phone"
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      className="w-full rounded-full border border-[#CFCFCF] bg-white px-4 py-2 text-[12.5px] text-[#333333] focus:outline-none focus:border-[#0072B6]"
                    />
                  </div>
                  <div>
                    <label className="block text-[12.5px] font-semibold text-[#1F1F1F] mb-1">
                      Email *
                    </label>
                    <input
                      name="email"
                      type="email"
                      required
                      placeholder="name@company.com"
                      className="w-full rounded-full border border-[#CFCFCF] bg-white px-4 py-2 text-[12.5px] text-[#333333] focus:outline-none focus:border-[#0072B6]"
                    />
                  </div>
                </div>

                {/* Row 3: Company Name */}
                <div>
                  <label className="block text-[12.5px] font-semibold text-[#1F1F1F] mb-1">
                    Company Name *
                  </label>
                  <input
                    name="company"
                    type="text"
                    required
                    placeholder="Your Organization / Enterprise"
                    className="w-full rounded-full border border-[#CFCFCF] bg-white px-4 py-2 text-[12.5px] text-[#333333] focus:outline-none focus:border-[#0072B6]"
                  />
                </div>

                {/* Row 4: Message */}
                <div>
                  <label className="block text-[12.5px] font-semibold text-[#1F1F1F] mb-1">
                    Your Message &amp; Quantity *
                  </label>
                  <input
                    name="message"
                    type="text"
                    required
                    placeholder="e.g. 100 Rare Rabbit Polos with embroidered logo"
                    className="w-full rounded-full border border-[#CFCFCF] bg-white px-4 py-2 text-[12.5px] text-[#333333] focus:outline-none focus:border-[#0072B6]"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="btn-shine bg-[#0072B6] hover:bg-white text-white hover:text-[#0072B6] border-[1.5px] border-[#0072B6] rounded-full px-6 py-2.5 text-[12.5px] font-bold uppercase tracking-wider transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                  >
                    REQUEST CALL BACK
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 15. TRY SAMPLES & MOCKUPS BEFORE YOU BRAND — #F4F9FD 50/50 Split */}
      <section className="bg-[#F4F9FD] py-12 sm:py-16">
        <div className="max-w-[1211px] mx-auto px-4 sm:px-6">
          <div className="mb-8">
            <h2 className="font-display text-[26px] sm:text-[30px] font-semibold text-[#0072B6]">
              Try Samples &amp; Digital Mockups Before You Brand
            </h2>
            <p className="font-sans text-[15px] text-[#767676] mt-1">
              Verify fabric quality, stitching, and logo placement firsthand before placing a bulk order.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <Reveal direction="right" className="bg-[#F5F5F5] rounded-[15px] p-3 sm:p-4 overflow-hidden group">
              <img
                src="/images/banners/sample-mockup-kit.png"
                alt="Impressions Sample Kit & Digital Mockups"
                className="w-full h-auto aspect-[1200/760] object-cover rounded-[12px] shadow-md transition-transform duration-700 group-hover:scale-[1.03]"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = '/images/banners/hero-welcome-kits.png';
                }}
              />
            </Reveal>

            <Reveal direction="left" delay={120} className="space-y-5 lg:pl-6">
              <p className="font-sans text-[15px] sm:text-[16px] text-[#333333] leading-relaxed">
                Evaluate genuine brand fabrics from Puma, Adidas, Rare Rabbit, and Jack &amp; Jones before committing to enterprise volumes. Our sample program and 2-hour digital mockups eliminate all guesswork.
              </p>
              <p className="font-sans text-[15px] sm:text-[16px] text-[#767676] leading-relaxed">
                Sample fees are adjusted directly against your final bulk invoice once approved.
              </p>
              <div>
                <a
                  href="#enquire"
                  className="inline-block bg-[#1B85C4] hover:bg-[#0072B6] text-white font-display font-semibold text-[14px] rounded-[5px] px-7 py-3 transition-colors shadow-sm"
                >
                  Request A Sample
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

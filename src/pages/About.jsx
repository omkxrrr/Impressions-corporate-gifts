import { Link } from 'react-router-dom';
import { Reveal, CountUpMetric } from '../components/MotionPrimitives';
import {
  Award,
  Palette,
  ShieldCheck,
  Clock,
  Briefcase,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Layers,
  Building2,
  Truck,
  PhoneCall
} from 'lucide-react';

const About = () => {
  const roadmapSteps = [
    {
      step: '01',
      title: 'Wide range of premium corporate products',
      tagline: 'Comprehensive B2B Catalog',
      desc: 'An exhaustive portfolio spanning official apparel (Jack & Jones, Arrow, Monte Carlo, Adidas), high-performance tech, luxury drinkware, bespoke leatherware, and corporate office essentials.',
      Icon: Layers,
      highlight: '400+ Active Styles'
    },
    {
      step: '02',
      title: 'Complete branding and customization solutions',
      tagline: 'End-to-End Identity Placement',
      desc: 'Precision laser engraving, computerized textile embroidery, debossing, full-color UV printing, and custom rigid presentation packaging crafted to highlight your corporate identity.',
      Icon: Palette,
      highlight: 'Tailored Packaging'
    },
    {
      step: '03',
      title: 'Trusted brands with assured quality',
      tagline: '100% Guaranteed Authenticity',
      desc: 'Direct tie-ups with India’s most prestigious consumer and fashion brands. Every product is backed by manufacturer warranties and rigorous multi-stage quality inspections.',
      Icon: ShieldCheck,
      highlight: 'Verified Partners'
    },
    {
      step: '04',
      title: 'Competitive pricing and timely delivery',
      tagline: 'Supply Chain Efficiency',
      desc: 'Factory-direct wholesale economics ensuring unmatched cost-performance for bulk volumes, combined with expedited pan-India logistics for strict deadline adherence.',
      Icon: Clock,
      highlight: 'Zero-Delay Commitment'
    },
    {
      step: '05',
      title: 'Tailored solutions for businesses of every size',
      tagline: 'Scalable Enterprise Gifting',
      desc: 'Whether you require 25 VIP executive boardroom hampers or 10,000 pan-India employee onboarding kits, our concierge delivers bespoke programs custom-fit to your exact budget.',
      Icon: Briefcase,
      highlight: 'Flexible Scaling'
    }
  ];

  return (
    <div className="bg-white text-slate-800 min-h-screen font-sans selection:bg-[#0072B6] selection:text-white">
      {/* 1. Executive Hero Header */}
      <section className="relative py-16 sm:py-24 overflow-hidden border-b border-sky-100 bg-gradient-to-b from-[#F4F9FD] via-white to-[#EFF6FC]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-sky-200 bg-white text-[#0072B6] font-bold tracking-[0.22em] uppercase text-xs mb-6 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-[#0072B6]" />
            <span>Impressions Corporate Gifts | Enterprise Concierge</span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl font-extrabold text-[#0072B6] tracking-tight max-w-4xl mx-auto leading-tight">
            Architecting Impactful <br className="hidden sm:inline" />
            <span className="text-[#0072B6]">Corporate Brand Identity</span>
          </h1>

          <p className="text-slate-600 text-base sm:text-xl max-w-3xl mx-auto mt-5 leading-relaxed">
            Your trusted strategic partner for premium corporate gifting, customized branding, promotional merchandise, and business essentials across India.
          </p>

          {/* Overlapping Metrics Bar */}
          <Reveal className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mt-12 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#005691] via-[#0072B6] to-[#0284C7] text-white shadow-xl">
            <div>
              <div className="font-display text-2xl sm:text-4xl font-extrabold">
                <CountUpMetric end={50} suffix="K+" />
              </div>
              <div className="text-xs uppercase tracking-wider text-sky-100/85 font-semibold mt-1">
                Corporate Gifts Curated
              </div>
            </div>
            <div>
              <div className="font-display text-2xl sm:text-4xl font-extrabold">
                <CountUpMetric end={30} suffix="+" />
              </div>
              <div className="text-xs uppercase tracking-wider text-sky-100/85 font-semibold mt-1">
                Enterprise Clients
              </div>
            </div>
            <div>
              <div className="font-display text-2xl sm:text-4xl font-extrabold">
                <CountUpMetric end={100} suffix="%" />
              </div>
              <div className="text-xs uppercase tracking-wider text-sky-100/85 font-semibold mt-1">
                Authorized Warranty
              </div>
            </div>
            <div>
              <div className="font-display text-2xl sm:text-4xl font-extrabold">
                <CountUpMetric end={4000} suffix="+" />
              </div>
              <div className="text-xs uppercase tracking-wider text-sky-100/85 font-semibold mt-1">
                Pin Codes Served
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Official Narrative & Merchandising Showcase */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Showcase */}
            <div className="lg:col-span-5 relative">
              <div className="relative space-y-5">
                <div className="relative rounded-2xl overflow-hidden shadow-xl border border-sky-100 group">
                  <img
                    src="/images/banners/promo-executive-kits.png"
                    alt="Impressions Corporate Gifts Luxury Kit"
                    className="w-full h-72 sm:h-80 object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1E36]/85 via-transparent to-transparent flex items-end p-6">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-sky-200 bg-[#0072B6]/80 px-3 py-1 rounded-full border border-white/20 backdrop-blur-sm">
                        Curated Merchandise Kit
                      </span>
                      <p className="text-white text-xs mt-1.5 font-medium">
                        Bespoke flasks, leather journals, pens &amp; tech gear
                      </p>
                    </div>
                  </div>
                </div>

                <div className="relative rounded-2xl overflow-hidden shadow-lg border border-sky-100 group">
                  <img
                    src="/images/banners/promo-apparel.png"
                    alt="Corporate Apparel & Bags"
                    className="w-full h-56 sm:h-64 object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1E36]/85 via-transparent to-transparent flex items-end p-6">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-sky-200 bg-[#0072B6]/85 px-3 py-1 rounded-full border border-white/20 backdrop-blur-sm">
                        Executive Apparel &amp; Headwear
                      </span>
                      <p className="text-white text-xs mt-1.5 font-medium">
                        Embroidered polos, corporate caps &amp; tote bags
                      </p>
                    </div>
                  </div>
                </div>

                <div className="absolute -bottom-6 -right-4 sm:-right-6 bg-white/95 text-slate-900 p-5 rounded-2xl shadow-2xl border-2 border-[#0072B6]/30 max-w-[220px] backdrop-blur-md hidden sm:block">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-9 h-9 rounded-full bg-[#E1EFFA] border border-sky-200 text-[#0072B6] flex items-center justify-center shrink-0">
                      <Award className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold text-slate-900 leading-tight">
                      Verified Enterprise Quality
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    Zero compromise on fabrication, print fidelity, and presentation.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Narrative & Pillars */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 text-[#0072B6] font-extrabold text-xs uppercase tracking-[0.25em] mb-4">
                <span className="w-8 h-1 bg-[#0072B6] rounded-full"></span>
                <span>ABOUT US</span>
              </div>

              <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#0072B6] leading-tight mb-6">
                Strengthening Brand Identity Through{' '}
                <span className="text-[#0072B6]">Distinctive Corporate Essentials</span>
              </h2>

              <div className="relative pl-6 border-l-4 border-[#0072B6] mb-8 bg-[#F4F9FD] p-6 rounded-r-2xl border border-sky-100">
                <p className="text-slate-800 text-base sm:text-lg leading-relaxed">
                  &ldquo;At <strong className="text-[#0072B6] font-bold">Impressions Corporate Gifts</strong>, we provide premium corporate gifting, customized branding, promotional merchandise and business essentials that help organizations strengthen their brand identity. With a wide range of quality products, reliable customization, competitive pricing and timely delivery, we are your trusted partner for impactful corporate gifting solutions.&rdquo;
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {[
                  {
                    title: 'Premium Products & Essentials',
                    desc: 'Curated executive merchandise that conveys gratitude and commands lasting boardroom respect.',
                    Icon: Layers,
                    tone: 'bg-[#E1EFFA] border-sky-100 text-[#0072B6]'
                  },
                  {
                    title: 'Reliable Customization',
                    desc: 'Precision laser engraving, embroidery, and custom gift boxes aligned with strict corporate guidelines.',
                    Icon: Palette,
                    tone: 'bg-[#EFF6FC] border-sky-100 text-[#0072B6]'
                  },
                  {
                    title: 'Competitive B2B Pricing',
                    desc: 'Direct-tier enterprise volume pricing providing maximum budget optimization for procurement heads.',
                    Icon: Award,
                    tone: 'bg-[#EFF6FC] border-sky-100 text-[#0072B6]'
                  },
                  {
                    title: 'Timely Pan-India Delivery',
                    desc: 'Strict deadline governance with multi-location centralized or home delivery tracking.',
                    Icon: Truck,
                    tone: 'bg-[#E1EFFA] border-sky-100 text-[#0072B6]'
                  }
                ].map((card) => {
                  const Icon = card.Icon;
                  return (
                    <div
                      key={card.title}
                      className="p-5 rounded-2xl bg-[#F4F9FD]/70 border border-sky-100 hover:border-[#0072B6]/40 hover:shadow-xs transition-all"
                    >
                      <div className="flex items-start gap-3">
                        <div className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 mt-0.5 ${card.tone}`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900 text-sm mb-1">{card.title}</h4>
                          <p className="text-slate-600 text-xs leading-relaxed">{card.desc}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE US — 5-Pillar Value Elevation Framework */}
      <section className="py-20 sm:py-28 bg-[#F4F9FD] relative overflow-hidden border-t border-sky-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-2 text-[#0072B6] font-extrabold text-xs uppercase tracking-[0.25em] mb-3">
              <span className="w-8 h-0.5 bg-[#0072B6]"></span>
              <span>WHY CHOOSE US</span>
              <span className="w-8 h-0.5 bg-[#0072B6]"></span>
            </div>

            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#0072B6] tracking-tight">
              Our 5-Pillar <span className="text-[#0072B6]">Value Elevation Framework</span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto mt-4 leading-relaxed">
              Every corporate partnership is backed by our proven 5-step operational model, guaranteeing unmatched excellence from concept to final handshake.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 relative">
            {roadmapSteps.map((item, index) => {
              const StepIcon = item.Icon;
              const elevationStyles = [
                'lg:translate-y-8',
                'lg:translate-y-4',
                'lg:translate-y-0',
                'lg:-translate-y-4',
                'lg:-translate-y-8'
              ];
              const isPink = index % 2 === 1;

              return (
                <Reveal
                  key={item.step}
                  delay={index * 80}
                  className={`group relative rounded-2xl bg-white border border-sky-100 hover:border-[#0072B6] p-6 flex flex-col justify-between transition-all duration-500 shadow-sm hover:shadow-xl hover:-translate-y-3 ${elevationStyles[index]}`}
                >
                  <div className="flex items-center justify-between mb-6">
                    <span
                      className={`font-display text-3xl font-extrabold ${
                        isPink ? 'text-[#0072B6]' : 'text-[#0072B6]'
                      }`}
                    >
                      {item.step}
                    </span>

                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shadow-xs transition-all duration-300 ${
                        isPink
                          ? 'bg-[#EFF6FC] text-[#0072B6] group-hover:bg-[#0072B6] group-hover:text-white'
                          : 'bg-[#E1EFFA] text-[#0072B6] group-hover:bg-[#0072B6] group-hover:text-white'
                      }`}
                    >
                      <StepIcon className="w-5 h-5" />
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0072B6] block mb-2">
                      {item.tagline}
                    </span>

                    <h3 className="font-bold text-slate-900 text-base leading-snug mb-3 group-hover:text-[#0072B6] transition-colors">
                      {item.title}
                    </h3>

                    <p className="text-slate-600 text-xs leading-relaxed mb-6">{item.desc}</p>
                  </div>

                  <div className="pt-4 border-t border-sky-50 flex items-center justify-between">
                    <span className="text-[11px] font-bold text-slate-700 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0072B6]" />
                      <span>{item.highlight}</span>
                    </span>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-20 p-8 rounded-2xl bg-white border border-sky-100 shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4 text-center md:text-left">
              <div className="w-12 h-12 rounded-full bg-[#E1EFFA] border border-sky-200 text-[#0072B6] flex items-center justify-center shrink-0">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-display text-xl font-bold text-[#0072B6]">
                  Trusted by Over 30+ Multinational Conglomerates
                </h4>
                <p className="text-slate-600 text-xs mt-0.5">
                  Emerson, PolyWorks, Mahyco, Advanta, DongYang, H&amp;R Block, and leading Indian enterprises.
                </p>
              </div>
            </div>

            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#0072B6] to-[#0072B6] hover:opacity-95 text-white font-bold text-xs uppercase tracking-wider px-8 py-3.5 rounded-full transition-all duration-300 shadow-md shrink-0"
            >
              <span>Explore Full Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. CTA Desk */}
      <section className="py-20 bg-white border-t border-sky-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[#0072B6] font-extrabold text-xs uppercase tracking-[0.25em] block mb-3">
            Direct Concierge Desk
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#0072B6] mb-5">
            Ready to Elevate Your Corporate Gifting Program?
          </h2>
          <p className="text-slate-600 text-base max-w-2xl mx-auto mb-10 leading-relaxed">
            Contact our senior merchandising specialists to receive virtual mockups, custom volume tariffs, and physical sample boxes for your executive committee.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="/#enquire"
              className="bg-[#0072B6] hover:bg-[#005691] text-white px-9 py-4 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-lg flex items-center gap-2"
            >
              <span>Request Instant Bulk Proposal</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="https://wa.me/917620872092?text=Hello%20Impressions%20Team,%20we%20are%20looking%20for%20corporate%20gifting%20and%20customized%20merchandise%20solutions."
              target="_blank"
              rel="noreferrer"
              className="border-2 border-[#0072B6] text-[#0072B6] hover:bg-[#0072B6] hover:text-white px-8 py-4 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-2 shadow-xs"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Connect on WhatsApp Desk</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

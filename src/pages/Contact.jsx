import { Mail, Phone, MapPin, Send, MessageCircle, Clock, Sparkles, Instagram } from 'lucide-react';
import { trackLead, trackContact } from '../utils/metaPixel';

const Contact = () => {
  return (
    <div className="bg-gradient-to-b from-[#F4F9FD] via-white to-[#EFF6FC]/50 min-h-screen py-14 sm:py-20 font-sans selection:bg-[#0072B6] selection:text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#E1EFFA] bg-white text-[#0072B6] font-bold tracking-[0.22em] uppercase text-xs mb-4 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-[#0072B6]" />
            <span>Direct Corporate Desk</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#0072B6] mb-3 tracking-tight">
            Connect With Our <span className="text-[#0072B6]">Gifting Specialists</span>
          </h1>
          <p className="text-[#767676] text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Let&apos;s discuss your organization&apos;s custom branding, bulk gifting requirements, and exclusive enterprise volume tariffs.
          </p>
        </div>

        {/* Contact Container Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 bg-white rounded-3xl shadow-xl border border-[#E1EFFA] overflow-hidden">
          {/* Left Royal Purple Brand Column */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#0A1E36] via-[#005691] to-[#0072B6] p-8 sm:p-10 text-white flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#0072B6]/20 rounded-full blur-2xl pointer-events-none"></div>

            <div className="relative z-10">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#38BDF8] block mb-2">
                Corporate Headquarters
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold mb-4 font-display text-white">
                Impressions Corporate Gifts
              </h2>
              <p className="text-sky-100/85 text-xs sm:text-sm mb-8 leading-relaxed">
                Serving corporate enterprises, startups, and institutions with white-glove gifting and branding solutions across India.
              </p>

              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 text-[#38BDF8] flex items-center justify-center shrink-0 mr-4">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-white mb-0.5">
                      Corporate Office &amp; Experience Studio
                    </h3>
                    <p className="text-xs text-sky-100/85 leading-relaxed">
                      Chintamaninagar Ph1, Bibvewadi,
                      <br />
                      Pune, Maharashtra 411037
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 text-[#38BDF8] flex items-center justify-center shrink-0 mr-4">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-white mb-0.5">Direct Procurement Desk</h3>
                    <a
                      href="tel:+917620872092"
                      onClick={() => trackContact('Contact Page Phone', 'Contact')}
                      className="text-sm font-bold text-white hover:text-[#38BDF8] transition-colors block"
                    >
                      +91 76208 72092
                    </a>
                    <p className="text-[11px] text-sky-200/80 mt-0.5 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#38BDF8]" />
                      <span>Mon – Sat: 9:30 AM to 7:00 PM IST</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 text-[#38BDF8] flex items-center justify-center shrink-0 mr-4">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-white mb-0.5">Email Inquiries</h3>
                    <a
                      href="mailto:support@impressions.com"
                      className="text-xs text-sky-100/90 hover:text-[#38BDF8] transition-colors block"
                    >
                      support@impressions.com
                    </a>
                    <span className="text-[11px] text-sky-200/70">
                      Response within 2 business hours
                    </span>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 text-[#38BDF8] flex items-center justify-center shrink-0 mr-4">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-white mb-0.5">Instagram Showcase</h3>
                    <a
                      href="https://www.instagram.com/impressions_corp_gifts?utm_source=ig_web_button_share_sheet&dmpr=ZDNlZDc0MzIxNw=="
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => trackContact('Contact Page Instagram', 'Contact')}
                      className="text-xs text-sky-100/90 hover:text-[#38BDF8] transition-colors block"
                    >
                      @impressions_corp_gifts
                    </a>
                    <span className="text-[11px] text-sky-200/70">
                      Latest custom kits &amp; branding reels
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 pt-8 border-t border-white/15 mt-8">
              <span className="text-[11px] font-bold uppercase tracking-wider text-sky-200 block mb-2">
                Need Instant Volume Tariffs?
              </span>
              <a
                href="https://wa.me/917620872092?text=Hello%20Impressions%20Team,%20we%20are%20looking%20for%20corporate%20gifting%20and%20customized%20merchandise%20solutions."
                target="_blank"
                rel="noreferrer"
                onClick={() => trackContact('Contact Page WhatsApp', 'Contact')}
                className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-md cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Connect on VIP WhatsApp Desk</span>
              </a>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7 p-8 sm:p-12 bg-white flex flex-col justify-center">
            <div className="mb-6">
              <span className="text-xs uppercase tracking-wider font-extrabold text-[#005A94] block mb-1">
                Fast Response Form
              </span>
              <h2 className="text-2xl font-display font-extrabold text-[#0072B6]">
                Send Us an Executive Inquiry
              </h2>
              <p className="text-xs text-[#767676] mt-1">
                Fill in your details below and our corporate gifting manager will share tailored options.
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const fd = new FormData(e.target);
                const message = encodeURIComponent(
                  `Hello Impressions,\n\nName: ${fd.get('name')}\nEmail: ${fd.get('email')}\nPhone: ${fd.get('phone')}\n\nMessage:\n${fd.get('message')}`
                );
                trackLead('Contact Form Submission', {
                  name: fd.get('name'),
                  email: fd.get('email')
                });
                window.open(`https://wa.me/917620872092?text=${message}`, '_blank');
              }}
            >
              <div className="space-y-5">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-bold text-slate-700 mb-1.5">
                    Your Full Name *
                  </label>
                  <input
                    name="name"
                    type="text"
                    placeholder="e.g. Rahul Sharma"
                    className="w-full px-4 py-3 bg-[#F4F9FD]/60 border border-sky-100 rounded-xl focus:outline-none focus:border-[#0072B6] focus:bg-white text-slate-900 text-sm placeholder-slate-400 transition-colors"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-bold text-slate-700 mb-1.5">
                      Work Email *
                    </label>
                    <input
                      name="email"
                      type="email"
                      placeholder="name@company.com"
                      className="w-full px-4 py-3 bg-[#F4F9FD]/60 border border-sky-100 rounded-xl focus:outline-none focus:border-[#0072B6] focus:bg-white text-slate-900 text-sm placeholder-slate-400 transition-colors"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-bold text-slate-700 mb-1.5">
                      Contact Phone *
                    </label>
                    <input
                      name="phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 bg-[#F4F9FD]/60 border border-sky-100 rounded-xl focus:outline-none focus:border-[#0072B6] focus:bg-white text-slate-900 text-sm placeholder-slate-400 transition-colors"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-bold text-slate-700 mb-1.5">
                    Your Requirements / Message *
                  </label>
                  <textarea
                    name="message"
                    rows="4"
                    placeholder="Tell us about your gifting occasion, estimated units required, and preferred categories..."
                    className="w-full px-4 py-3 bg-[#F4F9FD]/60 border border-sky-100 rounded-xl focus:outline-none focus:border-[#0072B6] focus:bg-white text-slate-900 text-sm placeholder-slate-400 transition-colors"
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#0072B6] hover:bg-[#38BDF8] text-white font-bold text-xs py-4 px-6 rounded-full transition-all duration-300 shadow-md hover:shadow-xl uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Request Call Back</span>
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Google Maps Card */}
        <div className="mt-12 w-full h-80 sm:h-96 rounded-3xl overflow-hidden border border-sky-100 shadow-md relative bg-white">
          <iframe
            src="https://maps.google.com/maps?q=Chintamaninager%20Ph1,%20Bibvewadi,%20Pune,%20411037&t=&z=14&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Impressions Location"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Contact;

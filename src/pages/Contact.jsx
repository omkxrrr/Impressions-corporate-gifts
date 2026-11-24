import { Mail, Phone, MapPin, Send, MessageCircle, Clock, Sparkles } from 'lucide-react';
import { trackLead } from '../utils/metaPixel';

const Contact = () => {
  return (
    <div className="bg-gradient-to-b from-amber-50/60 via-white to-gray-50/50 min-h-screen py-16 sm:py-24 font-sans selection:bg-primary selection:text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-300 bg-amber-50 text-[#942024] font-bold tracking-[0.25em] uppercase text-xs mb-4 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Direct Corporate Desk</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-gray-950 mb-3 tracking-tight">
            Connect With Our Merchandising Specialists
          </h1>
          <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Let's discuss your organization's custom branding, bulk gifting requirements, and exclusive enterprise volume tariffs.
          </p>
        </div>

        {/* Contact Container Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 bg-white rounded-2xl shadow-xl border border-gray-200/90 overflow-hidden">
          
          {/* Left: Luxury Brand Info Column - Matches Brand Burgundy & Gold Theme */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#942024] via-[#851a1e] to-[#6d1316] p-8 sm:p-10 text-white flex flex-col justify-between relative overflow-hidden">
            {/* Ambient Gold Glow */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-amber-400/10 rounded-full blur-2xl pointer-events-none"></div>

            <div className="relative z-10">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-300 block mb-2">
                Corporate Headquarters
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold mb-4 font-serif text-white">
                Impressions Corporate Gifts
              </h2>
              <p className="text-white/80 text-xs sm:text-sm mb-8 leading-relaxed font-normal">
                Serving Fortune 500 multinationals, corporate enterprises, and institutions with white-glove gifting solutions across India.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 text-amber-300 flex items-center justify-center shrink-0 mr-4 shadow-2xs">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm text-amber-200 mb-0.5">Corporate Office &amp; Experience Studio</h3>
                    <p className="text-xs text-white/85 leading-relaxed">
                      Chintamaninagar Ph1, Bibvewadi,<br />
                      Pune, Maharashtra 411037
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 text-amber-300 flex items-center justify-center shrink-0 mr-4 shadow-2xs">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm text-amber-200 mb-0.5">Direct Procurement Desk</h3>
                    <a href="tel:+917620872092" className="text-sm font-bold text-white hover:text-amber-200 transition-colors block">
                      +91 76208 72092
                    </a>
                    <p className="text-[11px] text-white/70 mt-0.5 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-amber-300" />
                      <span>Mon - Sat: 9:30 AM to 7:00 PM IST</span>
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 text-amber-300 flex items-center justify-center shrink-0 mr-4 shadow-2xs">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm text-amber-200 mb-0.5">Email Inquiries</h3>
                    <a href="mailto:support@impressions.com" className="text-xs text-white/90 hover:text-amber-200 transition-colors block">
                      support@impressions.com
                    </a>
                    <span className="text-[11px] text-white/60">Response guaranteed within 2 business hours</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Callout */}
            <div className="relative z-10 pt-8 border-t border-white/15 mt-8">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-200 block mb-2">
                Need Instant Volume Tariffs?
              </span>
              <a 
                href="https://wa.me/917620872092?text=Hello%20Impressions%20Team,%20we%20are%20looking%20for%20corporate%20gifting%20and%20customized%20merchandise%20solutions." 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-[#1a4441] hover:bg-[#123330] text-white font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-md cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-emerald-300" />
                <span>Connect on VIP WhatsApp Desk</span>
              </a>
            </div>

          </div>

          {/* Right: The Inquiry Form */}
          <div className="lg:col-span-7 p-8 sm:p-12 bg-white flex flex-col justify-center">
            <div className="mb-6">
              <span className="text-xs uppercase tracking-wider font-bold text-[#942024] block mb-1">
                Fast Response Form
              </span>
              <h2 className="text-2xl font-serif font-bold text-gray-900">
                Send Us an Executive Inquiry
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                Fill in the details below and our corporate gifting manager will reach out with curated options.
              </p>
            </div>

            <form onSubmit={(e) => { 
              e.preventDefault(); 
              const fd = new FormData(e.target);
              const message = encodeURIComponent(`Hello Impressions,\n\nName: ${fd.get('name')}\nEmail: ${fd.get('email')}\nPhone: ${fd.get('phone')}\n\nMessage:\n${fd.get('message')}`);
              trackLead('Contact Form Submission', { name: fd.get('name'), email: fd.get('email') });
              window.open(`https://wa.me/917620872092?text=${message}`, '_blank');
            }}>
              <div className="space-y-5">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-bold text-gray-700 mb-1.5">
                    Your Full Name *
                  </label>
                  <input 
                    name="name" 
                    type="text" 
                    placeholder="e.g. Rahul Sharma"
                    className="w-full px-4 py-3 bg-gray-50/70 border border-gray-200 rounded-xl focus:outline-none focus:border-[#942024] focus:bg-white text-gray-900 text-sm placeholder-gray-400 transition-colors shadow-2xs" 
                    required 
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-bold text-gray-700 mb-1.5">
                      Work Email *
                    </label>
                    <input 
                      name="email" 
                      type="email" 
                      placeholder="name@company.com"
                      className="w-full px-4 py-3 bg-gray-50/70 border border-gray-200 rounded-xl focus:outline-none focus:border-[#942024] focus:bg-white text-gray-900 text-sm placeholder-gray-400 transition-colors shadow-2xs" 
                      required 
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-bold text-gray-700 mb-1.5">
                      Contact Phone *
                    </label>
                    <input 
                      name="phone" 
                      type="tel" 
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 bg-gray-50/70 border border-gray-200 rounded-xl focus:outline-none focus:border-[#942024] focus:bg-white text-gray-900 text-sm placeholder-gray-400 transition-colors shadow-2xs" 
                      required 
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-bold text-gray-700 mb-1.5">
                    Your Requirements / Message *
                  </label>
                  <textarea 
                    name="message" 
                    rows="4" 
                    placeholder="Tell us about the gifting occasion (Diwali, onboarding, annual gala), estimated units required, and preferred categories..."
                    className="w-full px-4 py-3 bg-gray-50/70 border border-gray-200 rounded-xl focus:outline-none focus:border-[#942024] focus:bg-white text-gray-900 text-sm placeholder-gray-400 transition-colors shadow-2xs" 
                    required
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-[#942024] hover:bg-[#7a181c] text-white font-bold text-xs py-4 px-6 rounded-xl transition-all duration-300 shadow-md hover:shadow-xl uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Submit Inquiry Request</span>
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>

        </div>

        {/* Google Maps Studio Card */}
        <div className="mt-12 w-full h-80 sm:h-96 rounded-2xl overflow-hidden border border-gray-200 shadow-md relative bg-white">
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

import { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../i18n';

export function Contact() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    consent: false,
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.consent) {
      alert('Пожалуйста, дайте согласие на обработку персональных данных');
      return;
    }
    setIsSubmitted(true);
    setFormData({ name: '', email: '', phone: '', message: '', consent: false });
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section 
      ref={sectionRef}
      id="contact" 
      className="relative py-24 lg:py-32 bg-[#C5C9C6] overflow-hidden"
    >
      {/* Concrete Silver background with subtle texture */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[#C5C9C6]"></div>
        <div className="absolute inset-0 opacity-[0.05]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}></div>
      </div>

      {/* Luminore Rust warm accent */}
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-[#D1642E]/10 rounded-full blur-[120px]"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div 
          className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Eyebrow */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-8 h-px bg-[#D1642E]"></div>
            <span 
              className="font-cinzel text-xs text-[#564C5B]"
              style={{ letterSpacing: '0.2em' }}
            >
              {t.contact.eyebrow}
            </span>
            <div className="w-8 h-px bg-[#D1642E]"></div>
          </div>

          {/* Headline - Cinzel with 3% tracking */}
          <h2 
            className="font-cinzel text-3xl md:text-4xl lg:text-5xl font-normal text-[#1B0D14] leading-[1.15] mb-6"
            style={{ letterSpacing: '0.03em' }}
          >
            {t.contact.headline1}<br />
            <span className="text-[#D1642E]">{t.contact.headline2}</span>
          </h2>

          <p className="font-body text-[#564C5B] text-lg leading-relaxed">
            {t.contact.description}
          </p>
        </div>

        <div 
          className={`grid lg:grid-cols-2 gap-12 lg:gap-16 transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Contact Info */}
          <div className="space-y-8">
            {/* Phone */}
            <div className="flex gap-5">
              <div className="w-12 h-12 bg-[#1B0D14] flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-[#D1642E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <h3 
                  className="font-cinzel text-sm text-[#1B0D14] mb-1"
                  style={{ letterSpacing: '0.05em' }}
                >
                  {t.contact.phone}
                </h3>
                <a href="tel:+421940600708" className="font-body text-[#564C5B] hover:text-[#D1642E] transition-colors">
                  +421 940 600 708
                </a>
                <p className="font-body text-sm text-[#564C5B]/70 mt-1">{t.contact.callHours}</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex gap-5">
              <div className="w-12 h-12 bg-[#1B0D14] flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-[#D1642E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h3 
                  className="font-cinzel text-sm text-[#1B0D14] mb-1"
                  style={{ letterSpacing: '0.05em' }}
                >
                  {t.contact.email}
                </h3>
                <a href="mailto:jewelry@luminore.eu" className="font-body text-[#564C5B] hover:text-[#D1642E] transition-colors">
                  jewelry@luminore.eu
                </a>
                <p className="font-body text-sm text-[#564C5B]/70 mt-1">{t.contact.responseTime}</p>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-6 border-t border-[#1B0D14]/10">
              <h3 
                className="font-cinzel text-sm text-[#1B0D14] mb-4"
                style={{ letterSpacing: '0.05em' }}
              >
                {t.contact.social}
              </h3>
              <div className="flex gap-3">
                {[
                  { name: 'Telegram', url: 'https://t.me/luminore_jewelry' },
                  { name: 'WhatsApp', url: 'https://wa.me/421940600708' },
                ].map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-[#1B0D14] flex items-center justify-center hover:bg-[#D1642E] transition-colors"
                    title={social.name}
                  >
                    <span className="text-[#C5C9C6] text-xs font-cinzel">{social.name[0]}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 shadow-xl shadow-[#1B0D14]/5 border border-[#1B0D14]/5">
            {isSubmitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto mb-6 bg-[#D1642E]/10 flex items-center justify-center">
                  <svg className="w-8 h-8 text-[#D1642E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 
                  className="font-cinzel text-2xl text-[#1B0D14] mb-2"
                  style={{ letterSpacing: '0.03em' }}
                >
                  {t.contact.successTitle}
                </h3>
                <p className="font-body text-[#564C5B]">{t.contact.successMessage}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 
                  className="font-cinzel text-xl text-[#1B0D14] mb-6"
                  style={{ letterSpacing: '0.03em' }}
                >
                  {t.contact.formTitle}
                </h3>

                {/* Name Field */}
                <div>
                  <label 
                    htmlFor="name" 
                    className="font-cinzel text-xs text-[#1B0D14] block mb-2"
                    style={{ letterSpacing: '0.05em' }}
                  >
                    {t.contact.name}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-[#C5C9C6]/30 border border-[#1B0D14]/10 font-body text-[#1B0D14] placeholder:text-[#564C5B]/50 focus:border-[#D1642E] focus:outline-none transition-colors"
                    placeholder={t.contact.namePlaceholder}
                  />
                </div>

                {/* Email Field */}
                <div>
                  <label 
                    htmlFor="email" 
                    className="font-cinzel text-xs text-[#1B0D14] block mb-2"
                    style={{ letterSpacing: '0.05em' }}
                  >
                    {t.contact.emailLabel}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-[#C5C9C6]/30 border border-[#1B0D14]/10 font-body text-[#1B0D14] placeholder:text-[#564C5B]/50 focus:border-[#D1642E] focus:outline-none transition-colors"
                    placeholder={t.contact.emailPlaceholder}
                  />
                </div>

                {/* Phone Field */}
                <div>
                  <label 
                    htmlFor="phone" 
                    className="font-cinzel text-xs text-[#1B0D14] block mb-2"
                    style={{ letterSpacing: '0.05em' }}
                  >
                    {t.contact.phoneLabel}
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#C5C9C6]/30 border border-[#1B0D14]/10 font-body text-[#1B0D14] placeholder:text-[#564C5B]/50 focus:border-[#D1642E] focus:outline-none transition-colors"
                    placeholder={t.contact.phonePlaceholder}
                  />
                </div>

                {/* Message Field */}
                <div>
                  <label 
                    htmlFor="message" 
                    className="font-cinzel text-xs text-[#1B0D14] block mb-2"
                    style={{ letterSpacing: '0.05em' }}
                  >
                    {t.contact.message}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-4 py-3 bg-[#C5C9C6]/30 border border-[#1B0D14]/10 font-body text-[#1B0D14] placeholder:text-[#564C5B]/50 focus:border-[#D1642E] focus:outline-none transition-colors resize-none"
                    placeholder={t.contact.messagePlaceholder}
                  />
                </div>

                {/* Legal Consent Checkbox */}
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="consent"
                    name="consent"
                    checked={formData.consent}
                    onChange={handleChange}
                    className="w-5 h-5 mt-0.5 border border-[#1B0D14]/30 bg-[#C5C9C6]/30 text-[#D1642E] focus:ring-[#D1642E] focus:ring-1 rounded-none cursor-pointer"
                  />
                  <label 
                    htmlFor="consent" 
                    className="font-body text-sm text-[#564C5B] leading-relaxed cursor-pointer"
                  >
                    {t.contact.consent}{' '}
                    <a href="#" className="text-[#D1642E] hover:underline">{t.contact.privacyPolicy}</a>
                  </label>
                </div>

                {/* Submit Button */}
                <button 
                  type="submit"
                  disabled={!formData.consent}
                  className={`w-full py-4 font-cinzel text-sm transition-all duration-300 ${
                    formData.consent 
                      ? 'bg-[#D1642E] text-white hover:bg-[#B85420]' 
                      : 'bg-[#C5C9C6] text-[#564C5B] cursor-not-allowed'
                  }`}
                  style={{ letterSpacing: '0.1em' }}
                >
                  {t.contact.submit}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

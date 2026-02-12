import { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../i18n';

const TELEGRAM_LINK = 'https://t.me/luminore_jewelry';
const WHATSAPP_LINK = 'https://wa.me/421940600708';

function DiamondIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 80 70"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Diamond outline - classic brilliant cut shape */}
      <polygon points="40,2 76,24 40,68 4,24" stroke="currentColor" strokeWidth="1.5" fill="none" />
      {/* Crown top edge */}
      <line x1="4" y1="24" x2="76" y2="24" stroke="currentColor" strokeWidth="1.2" />
      {/* Crown facets from top */}
      <line x1="40" y1="2" x2="24" y2="24" stroke="currentColor" strokeWidth="1" />
      <line x1="40" y1="2" x2="56" y2="24" stroke="currentColor" strokeWidth="1" />
      {/* Table facet */}
      <line x1="24" y1="24" x2="40" y2="15" stroke="currentColor" strokeWidth="0.7" opacity="0.6" />
      <line x1="56" y1="24" x2="40" y2="15" stroke="currentColor" strokeWidth="0.7" opacity="0.6" />
      <line x1="4" y1="24" x2="40" y2="15" stroke="currentColor" strokeWidth="0.5" opacity="0.4" />
      <line x1="76" y1="24" x2="40" y2="15" stroke="currentColor" strokeWidth="0.5" opacity="0.4" />
      {/* Pavilion main facets */}
      <line x1="24" y1="24" x2="40" y2="68" stroke="currentColor" strokeWidth="0.8" />
      <line x1="56" y1="24" x2="40" y2="68" stroke="currentColor" strokeWidth="0.8" />
      {/* Pavilion side facets */}
      <line x1="14" y1="24" x2="40" y2="55" stroke="currentColor" strokeWidth="0.5" opacity="0.4" />
      <line x1="66" y1="24" x2="40" y2="55" stroke="currentColor" strokeWidth="0.5" opacity="0.4" />
      {/* Sparkle lines */}
      <line x1="40" y1="0" x2="40" y2="2" stroke="currentColor" strokeWidth="1" opacity="0.6" />
      <line x1="33" y1="0" x2="35" y2="2" stroke="currentColor" strokeWidth="0.6" opacity="0.3" />
      <line x1="47" y1="0" x2="45" y2="2" stroke="currentColor" strokeWidth="0.6" opacity="0.3" />
    </svg>
  );
}

export function CTA() {
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [stepsVisible, setStepsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);
  const { t, language } = useLanguage();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStepsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.3 }
    );

    if (stepsRef.current) {
      observer.observe(stepsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message) {
      setIsSubmitted(true);
      setMessage('');
      setTimeout(() => setIsSubmitted(false), 3000);
    }
  };

  const steps = language === 'ru'
    ? [
        { icon: '01', title: 'Консультация', desc: 'Обсуждаем ваши идеи и пожелания' },
        { icon: '02', title: 'Дизайн', desc: 'Создаем эскиз вашего украшения' },
        { icon: '03', title: 'Создание', desc: 'Мастера воплощают замысел в жизнь' },
        { icon: '04', title: 'Доставка', desc: 'Бережная доставка в любую точку мира' },
      ]
    : [
        { icon: '01', title: 'Consultation', desc: 'We discuss your ideas and preferences' },
        { icon: '02', title: 'Design', desc: 'We create a sketch of your piece' },
        { icon: '03', title: 'Crafting', desc: 'Our masters bring the vision to life' },
        { icon: '04', title: 'Delivery', desc: 'Careful delivery anywhere in the world' },
      ];

  return (
    <section
      ref={sectionRef}
      id="custom-order"
      className="relative py-24 lg:py-32 bg-[#564C5B] overflow-hidden"
    >
      {/* Dusty Amethyst background with subtle texture */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[#564C5B]"></div>
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}></div>
      </div>

      {/* Deep shadows for depth */}
      <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-l from-[#1B0D14]/20 to-transparent"></div>
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-[#1B0D14]/20 to-transparent"></div>

      {/* Luminore Rust warm accent - Fire in Ice */}
      <div className="absolute top-1/2 left-1/3 w-[400px] h-[400px] bg-[#D1642E]/15 rounded-full blur-[120px]"></div>

      <div className="relative max-w-5xl mx-auto px-6 lg:px-8">
        {/* Animated Diamond + Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          {/* Diamond icon with pulse animation */}
          <div className="flex justify-center mb-8">
            <DiamondIcon
              className="w-14 h-14 text-[#D1642E] animate-[diamondPulse_3s_ease-in-out_infinite]"
            />
          </div>

          {/* Eyebrow */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-8 h-px bg-[#D1642E]"></div>
            <span
              className="font-cinzel text-xs text-white/70"
              style={{ letterSpacing: '0.2em' }}
            >
              {t.cta.eyebrow}
            </span>
            <div className="w-8 h-px bg-[#D1642E]"></div>
          </div>

          {/* Headline */}
          <h2
            className="font-cinzel text-3xl md:text-4xl lg:text-5xl font-normal text-white leading-[1.15] mb-6"
            style={{ letterSpacing: '0.03em' }}
          >
            {t.cta.headline1}<br />
            <span className="text-[#D1642E]">{t.cta.headline2}</span>
          </h2>

          {/* Description */}
          <p className="font-body text-lg text-white/80 leading-relaxed max-w-xl mx-auto">
            {t.cta.description}
          </p>
        </div>

        {/* Step-by-step process */}
        <div
          ref={stepsRef}
          className={`mb-16 transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4 relative">
            {/* Connecting line (desktop only) */}
            <div className="hidden md:block absolute top-10 left-[12.5%] right-[12.5%] h-px bg-[#D1642E]/30">
              <div
                className="h-full bg-[#D1642E] transition-all duration-[2000ms] ease-out"
                style={{ width: stepsVisible ? '100%' : '0%' }}
              ></div>
            </div>

            {steps.map((step, i) => (
              <div
                key={i}
                className="text-center relative transition-all duration-700"
                style={{
                  opacity: stepsVisible ? 1 : 0,
                  transform: stepsVisible ? 'translateY(0)' : 'translateY(20px)',
                  transitionDelay: `${i * 200}ms`,
                }}
              >
                {/* Step number circle */}
                <div className="w-20 h-20 mx-auto mb-4 border border-[#D1642E]/40 rounded-full flex items-center justify-center bg-[#564C5B] relative z-10">
                  <span
                    className="font-cinzel text-lg text-[#D1642E]"
                    style={{ letterSpacing: '0.05em' }}
                  >
                    {step.icon}
                  </span>
                </div>
                {/* Step title */}
                <h3
                  className="font-cinzel text-sm text-white mb-2"
                  style={{ letterSpacing: '0.1em' }}
                >
                  {step.title}
                </h3>
                {/* Step description */}
                <p className="font-body text-sm text-white/60 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Main card: form + messenger buttons */}
        <div
          className={`bg-white/10 backdrop-blur-sm p-8 md:p-12 lg:p-16 border border-white/10 transition-all duration-1000 delay-400 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="text-center space-y-8">
            {/* Benefits */}
            <div className="flex flex-wrap justify-center gap-8">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-[#D1642E] rounded-full"></div>
                <span className="font-body text-white/80">{t.cta.benefit1}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-[#D1642E] rounded-full"></div>
                <span className="font-body text-white/80">{t.cta.benefit2}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-[#D1642E] rounded-full"></div>
                <span className="font-body text-white/80">{t.cta.benefit3}</span>
              </div>
            </div>

            {/* Form */}
            {isSubmitted ? (
              <div className="py-8">
                <div className="w-16 h-16 mx-auto mb-4 bg-[#D1642E]/20 flex items-center justify-center">
                  <svg className="w-8 h-8 text-[#D1642E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p
                  className="font-cinzel text-xl text-white"
                  style={{ letterSpacing: '0.03em' }}
                >
                  {t.cta.success}
                </p>
                <p className="font-body text-white/70 mt-2">{t.cta.successMessage}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-lg mx-auto">
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.cta.placeholder}
                  required
                  rows={3}
                  className="w-full px-4 py-4 bg-white/10 border border-white/20 font-body text-white placeholder:text-white/50 focus:border-[#D1642E] focus:outline-none transition-colors resize-none"
                />
                <button
                  type="submit"
                  className="px-8 py-4 bg-[#D1642E] text-white font-cinzel text-sm hover:bg-[#B85420] transition-all duration-300"
                  style={{ letterSpacing: '0.1em' }}
                >
                  {t.cta.submit}
                </button>
              </form>
            )}

            {/* Divider */}
            <div className="flex items-center gap-4 max-w-lg mx-auto">
              <div className="flex-1 h-px bg-white/15"></div>
              <span className="font-body text-sm text-white/40">
                {language === 'ru' ? 'или напишите нам' : 'or message us directly'}
              </span>
              <div className="flex-1 h-px bg-white/15"></div>
            </div>

            {/* Messenger buttons */}
            <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <a
                href={TELEGRAM_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-3 px-6 py-4 border border-white/20 hover:border-[#29A9EB]/50 hover:bg-[#29A9EB]/10 transition-all duration-300 group"
              >
                <svg className="w-5 h-5 text-white/70 group-hover:text-[#29A9EB] transition-colors" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.479.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                </svg>
                <span className="font-cinzel text-sm text-white/80 group-hover:text-white transition-colors" style={{ letterSpacing: '0.05em' }}>
                  Telegram
                </span>
              </a>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-3 px-6 py-4 border border-white/20 hover:border-[#25D366]/50 hover:bg-[#25D366]/10 transition-all duration-300 group"
              >
                <svg className="w-5 h-5 text-white/70 group-hover:text-[#25D366] transition-colors" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
                </svg>
                <span className="font-cinzel text-sm text-white/80 group-hover:text-white transition-colors" style={{ letterSpacing: '0.05em' }}>
                  WhatsApp
                </span>
              </a>
            </div>

            {/* Small text */}
            <p className="font-body text-sm text-white/50">
              {t.cta.privacy}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

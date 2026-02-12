import { useEffect, useState, useCallback } from 'react';
import { useLanguage } from '../i18n';
import heroImage from '../../public/Hero2.jpg';

export function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const { t, language } = useLanguage();

  const handleScroll = useCallback(() => {
    setScrollY(window.scrollY);
  }, []);

  useEffect(() => {
    setIsVisible(true);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const top = element.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen bg-[#1B0D14] overflow-hidden">
      {/* Black Cherry background with subtle texture */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[#1B0D14]"></div>
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}></div>
      </div>

      {/* Chiaroscuro lighting - Dusty Amethyst shadows */}
      <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-l from-[#564C5B]/20 to-transparent"></div>
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-[#564C5B]/30 to-transparent"></div>

      {/* Fire in Ice - Luminore Rust warm glow with parallax */}
      <div
        className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-[#D1642E]/15 rounded-full blur-[150px] transition-none"
        style={{ transform: `translateY(${scrollY * -0.15}px)` }}
      ></div>
      <div
        className="absolute bottom-1/4 left-1/3 w-[300px] h-[300px] bg-[#D1642E]/10 rounded-full blur-[100px] transition-none"
        style={{ transform: `translateY(${scrollY * -0.08}px)` }}
      ></div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-20 lg:pt-40 lg:pb-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div 
            className={`space-y-10 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-px bg-[#D1642E]"></div>
              <span 
                className="font-cinzel text-xs text-[#C5C9C6]/70"
                style={{ letterSpacing: '0.2em' }}
              >
                {t.hero.eyebrow}
              </span>
            </div>

            {/* Headline */}
            <div>
              <h1 
                className="font-cinzel text-3xl md:text-4xl lg:text-5xl font-normal text-white leading-[1.2]"
                style={{ letterSpacing: '0.03em' }}
              >
                {t.hero.headline1}<br />
                <span className="text-[#D1642E]">{t.hero.headline2}</span><br />
                {t.hero.headline3}
              </h1>
            </div>

            {/* Value Proposition */}
            <p className="font-body text-lg text-[#C5C9C6]/80 leading-relaxed max-w-lg">
              {t.hero.description}
            </p>

            {/* Trust Signals */}
            <div className="flex flex-wrap items-center gap-8">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-[#D1642E] rounded-full"></div>
                <span className="font-body text-sm text-[#C5C9C6]/70">{t.hero.warranty}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-[#D1642E] rounded-full"></div>
                <span className="font-body text-sm text-[#C5C9C6]/70">{t.hero.certified}</span>
              </div>
            </div>

            {/* CTA Section */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => scrollToSection('products')}
                className="px-8 py-4 bg-[#D1642E] text-white font-cinzel text-sm transition-all duration-300 hover:bg-[#B85420] hover:shadow-lg hover:shadow-[#D1642E]/25"
                style={{ letterSpacing: '0.1em' }}
              >
                {t.hero.ctaPrimary}
              </button>
              <button 
                onClick={() => scrollToSection('custom-order')}
                className="px-8 py-4 border border-[#C5C9C6]/30 text-[#C5C9C6] font-cinzel text-sm hover:border-[#D1642E] hover:text-[#D1642E] transition-all duration-300"
                style={{ letterSpacing: '0.1em' }}
              >
                {t.hero.ctaSecondary}
              </button>
            </div>
          </div>

          {/* Right - Product Visual */}
          <div 
            className={`relative transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            {/* Main Image Container */}
            <div className="relative aspect-[4/5] bg-[#564C5B]/20 overflow-hidden border border-[#C5C9C6]/10">
              {/* Hero Image */}
              <img 
                src={heroImage} 
                alt="Luminire Jewelry" 
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Ice/cold environment texture */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#564C5B]/10 via-transparent to-[#1B0D14]/40"></div>
              
              {/* Frost texture */}
              <div className="absolute inset-0 opacity-10" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.6' numOctaves='5' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
              }}></div>

              {/* Chiaroscuro - dramatic side lighting */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#D1642E]/10 via-transparent to-[#1B0D14]/30"></div>
              
              {/* Cold reflection */}
              <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#C5C9C6]/5 to-transparent"></div>
              
              {/* Deep shadows */}
              <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-[#1B0D14]/60 to-transparent"></div>
            </div>

            {/* Floating card */}
            <div className="absolute -bottom-4 -left-4 bg-[#C5C9C6] p-5 shadow-2xl">
              <p 
                className="font-cinzel text-xs text-[#D1642E]"
                style={{ letterSpacing: '0.15em' }}
              >
                {language === 'ru' ? 'Бесплатно' : 'Free'}
              </p>
              <p className="font-body text-[#1B0D14] text-sm mt-1">
                {language === 'ru' ? 'консультация ювелира' : 'jewelry consultation'}
              </p>
            </div>

            {/* Decorative frame */}
            <div className="absolute -top-3 -right-3 w-32 h-32 border-t border-r border-[#D1642E]/30 pointer-events-none"></div>
          </div>
        </div>
      </div>

    </section>
  );
}

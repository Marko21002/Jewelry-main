import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../i18n';
const logoFullUrl = '/logo-full.png';

function AnimatedCounter({ end, suffix, label, duration = 2000, isVisible }: {
  end: number; suffix: string; label: string; duration?: number; isVisible: boolean;
}) {
  const [count, setCount] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!isVisible || hasAnimated.current) return;
    hasAnimated.current = true;
    const startTime = Date.now();
    const step = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutQuart for smooth deceleration
      const eased = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [isVisible, end, duration]);

  return (
    <div className="text-center">
      <div className="font-cinzel text-4xl md:text-5xl text-[#D1642E] mb-2" style={{ letterSpacing: '0.03em' }}>
        {count}{suffix}
      </div>
      <div className="font-body text-sm text-[#564C5B]" style={{ letterSpacing: '0.05em' }}>
        {label}
      </div>
    </div>
  );
}

export function About() {
  const { t, language } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [countersVisible, setCountersVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const countersRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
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
          setCountersVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.5 }
    );
    if (countersRef.current) observer.observe(countersRef.current);
    return () => observer.disconnect();
  }, []);

  const stats = language === 'ru'
    ? [
        { end: 500, suffix: '+', label: 'Довольных клиентов' },
        { end: 18, suffix: 'K', label: 'Золото высшей пробы' },
        { end: 100, suffix: '%', label: 'Сертификация IGI' },
        { end: 15, suffix: '+', label: 'Лет мастерства' },
      ]
    : [
        { end: 500, suffix: '+', label: 'Happy Clients' },
        { end: 18, suffix: 'K', label: 'Finest Gold Standard' },
        { end: 100, suffix: '%', label: 'IGI Certified' },
        { end: 15, suffix: '+', label: 'Years of Mastery' },
      ];

  return (
    <section 
      ref={sectionRef}
      id="about" 
      className="relative py-24 lg:py-32 bg-[#C5C9C6] overflow-hidden"
    >
      {/* Concrete Silver background with subtle texture */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[#C5C9C6]"></div>
        <div className="absolute inset-0 opacity-[0.05]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}></div>
      </div>

      {/* Soft suede texture overlay - materiality conflict */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='suede'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.04' numOctaves='5'/%3E%3CfeDiffuseLighting lighting-color='%23D1642E' surfaceScale='2'%3E%3CfeDistantLight azimuth='45' elevation='60'/%3E%3C/feDiffuseLighting%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23suede)'/%3E%3C/svg%3E")`,
      }}></div>

      {/* Shadows for depth */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#1B0D14]/10 to-transparent"></div>

      {/* Luminore Rust warm accents - Fire in Ice with parallax */}
      <div
        className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-[#D1642E]/15 rounded-full blur-[120px] transition-none"
        style={{ transform: `translateY(${(scrollY - 600) * -0.1}px)` }}
      ></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left - Visual */}
          <div 
            className={`relative order-2 lg:order-1 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            {/* Main Image - Master at work with dramatic lighting */}
            <div className="relative aspect-[4/5] bg-[#1B0D14] overflow-hidden border border-[#1B0D14]/10">
              {/* Cold environment with warm accent */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#564C5B]/30 via-[#1B0D14] to-[#1B0D14]"></div>
              
              {/* Texture */}
              <div className="absolute inset-0 opacity-15" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
              }}></div>

              {/* Logo watermark */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-12">
                  <img 
                    src={logoFullUrl} 
                    alt="" 
                    className="h-24 w-auto brightness-0 invert opacity-20"
                  />
                </div>
              </div>

              {/* Chiaroscuro lighting */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#1B0D14]/70 via-transparent to-[#D1642E]/10"></div>
              
              {/* Warm accent glow */}
              <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#D1642E]/20 blur-[80px]"></div>
            </div>

            {/* Decorative frame */}
            <div className="absolute -top-4 -left-4 w-32 h-32 border-t border-l border-[#D1642E]/30 pointer-events-none"></div>
          </div>

          {/* Right - Content */}
          <div 
            className={`order-1 lg:order-2 transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-px bg-[#D1642E]"></div>
              <span
                className="font-cinzel text-xs text-[#564C5B]"
                style={{ letterSpacing: '0.2em' }}
              >
                {t.about.eyebrow}
              </span>
            </div>

            {/* Headline - dark text on light background */}
            <h2
              className="font-cinzel text-3xl md:text-4xl lg:text-5xl font-normal text-[#1B0D14] leading-[1.15] mb-8"
              style={{ letterSpacing: '0.03em' }}
            >
              {t.about.headline1}<br />
              <span className="text-[#D1642E]">{t.about.headline2}</span>
            </h2>

            {/* Content - dark text on light background */}
            <div className="space-y-6 font-body text-[#564C5B] leading-relaxed">
              <p className="text-lg">
                {t.about.p1}
              </p>
              <p>
                {t.about.p2}
              </p>
              <p>
                {t.about.p3}
              </p>
            </div>
          </div>
        </div>

        {/* Animated Counters */}
        <div
          ref={countersRef}
          className={`mt-20 pt-16 border-t border-[#1B0D14]/10 transition-all duration-1000 ${
            countersVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {stats.map((stat, i) => (
              <AnimatedCounter
                key={i}
                end={stat.end}
                suffix={stat.suffix}
                label={stat.label}
                isVisible={countersVisible}
                duration={2000 + i * 200}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

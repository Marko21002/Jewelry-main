import { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../i18n';
const logoFullUrl = '/logo-full.png';

export function Footer() {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const footerRef = useRef<HTMLElement>(null);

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

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { id: 'about', label: t.nav?.about || 'О нас' },
    { id: 'products', label: t.nav?.collection || 'Коллекция' },
    { id: 'custom-order', label: t.nav?.consultation || 'Индивидуальный заказ' },
    { id: 'blog', label: t.nav?.blog || 'Блог' },
    { id: 'contact', label: t.nav?.contact || 'Контакты' },
  ];

  const infoLinks = [
    { key: 'delivery', label: t.footer.delivery },
    { key: 'warranty', label: t.footer.warranty },
    { key: 'care', label: t.footer.care },
    { key: 'privacy', label: t.footer.privacy },
  ];

  return (
    <footer 
      ref={footerRef}
      className="relative bg-[#1B0D14] overflow-hidden"
    >
      {/* Texture overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
      }}></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div 
          className={`grid md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Brand Column */}
          <div className="lg:col-span-1 space-y-6">
            <button 
              onClick={() => scrollToSection('hero')}
              className="block hover:opacity-80 transition-opacity"
            >
              <img 
                src={logoFullUrl} 
                alt="Luminire Jewelry" 
                className="h-12 w-auto brightness-0 invert"
              />
            </button>
            <p className="font-body text-[#C5C9C6]/70 text-sm leading-relaxed">
              {t.footer.description}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="space-y-6">
            <h4 
              className="font-cinzel text-sm text-white"
              style={{ letterSpacing: '0.1em' }}
            >
              {t.footer.navigation}
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button 
                    onClick={() => scrollToSection(link.id)}
                    className="font-body text-[#C5C9C6]/70 hover:text-[#D1642E] transition-colors text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>


          {/* Contact Column */}
          <div className="space-y-6">
            <h4
              className="font-cinzel text-sm text-white"
              style={{ letterSpacing: '0.1em' }}
            >
              {t.contact.eyebrow}
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="tel:+421940600708" className="font-body text-[#C5C9C6]/70 hover:text-[#D1642E] transition-colors text-sm">
                  +421 940 600 708
                </a>
              </li>
              <li>
                <a href="mailto:jewelry@luminore.eu" className="font-body text-[#C5C9C6]/70 hover:text-[#D1642E] transition-colors text-sm">
                  jewelry@luminore.eu
                </a>
              </li>
              <li>
                <a href="https://t.me/luminore_jewelry" target="_blank" rel="noopener noreferrer" className="font-body text-[#C5C9C6]/70 hover:text-[#D1642E] transition-colors text-sm">
                  Telegram
                </a>
              </li>
              <li>
                <a href="https://wa.me/421940600708" target="_blank" rel="noopener noreferrer" className="font-body text-[#C5C9C6]/70 hover:text-[#D1642E] transition-colors text-sm">
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div 
          className={`pt-8 border-t border-[#C5C9C6]/10 flex flex-col md:flex-row justify-between items-center gap-4 transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <p className="font-body text-[#C5C9C6]/50 text-sm">
            {t.footer.copyright}
          </p>
          <div className="flex gap-6">
            <a href="#" className="font-body text-[#C5C9C6]/50 hover:text-[#D1642E] transition-colors text-sm">
              {t.footer.terms}
            </a>
            <a href="#" className="font-body text-[#C5C9C6]/50 hover:text-[#D1642E] transition-colors text-sm">
              {t.footer.privacy}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

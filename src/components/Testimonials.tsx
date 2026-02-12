import { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../i18n';

interface Testimonial {
  name: string;
  nameEn: string;
  role: string;
  roleEn: string;
  text: string;
  textEn: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    name: 'Анна К.',
    nameEn: 'Anna K.',
    role: 'Обручальное кольцо',
    roleEn: 'Engagement Ring',
    text: 'Кольцо превзошло все ожидания. Бриллиант играет невероятно, а качество исполнения безупречно. Luminore создали именно то, о чем я мечтала.',
    textEn: 'The ring exceeded all expectations. The diamond sparkles incredibly, and the craftsmanship is flawless. Luminore created exactly what I dreamed of.',
    rating: 5,
  },
  {
    name: 'Михаил Д.',
    nameEn: 'Michael D.',
    role: 'Подарок на юбилей',
    roleEn: 'Anniversary Gift',
    text: 'Заказывал серьги для жены. Индивидуальный подход, прозрачность на каждом этапе и потрясающий результат. Жена была в восторге.',
    textEn: 'Ordered earrings for my wife. Personal approach, transparency at every stage, and a stunning result. My wife was thrilled.',
    rating: 5,
  },
  {
    name: 'Елена С.',
    nameEn: 'Elena S.',
    role: 'Коллекция украшений',
    roleEn: 'Jewelry Collection',
    text: 'Уже третье украшение от Luminore. Каждый раз — идеальное сочетание дизайна и качества. Лабораторные бриллианты ничем не уступают натуральным.',
    textEn: 'This is my third piece from Luminore. Every time — a perfect blend of design and quality. Lab-grown diamonds are every bit as beautiful as natural ones.',
    rating: 5,
  },
  {
    name: 'Дарья Л.',
    nameEn: 'Daria L.',
    role: 'Кольцо на заказ',
    roleEn: 'Custom Ring',
    text: 'Сделали кольцо по моему эскизу. Команда была невероятно внимательна к деталям. Результат — произведение искусства, которым я горжусь каждый день.',
    textEn: 'They made a ring from my sketch. The team was incredibly attentive to detail. The result is a work of art I am proud to wear every day.',
    rating: 5,
  },
];

const trustSignals = [
  { iconRu: 'IGI', iconEn: 'IGI', labelRu: 'Сертифицированные камни', labelEn: 'Certified Stones' },
  { iconRu: '♻', iconEn: '♻', labelRu: 'Устойчивая роскошь', labelEn: 'Sustainable Luxury' },
  { iconRu: '∞', iconEn: '∞', labelRu: 'Пожизненная гарантия', labelEn: 'Lifetime Warranty' },
  { iconRu: '✦', iconEn: '✦', labelRu: 'Бесконфликтные бриллианты', labelEn: 'Conflict-Free Diamonds' },
];

export function Testimonials() {
  const { language } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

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
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Auto-rotate
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setActiveIndex(prev => (prev + 1) % testimonials.length);
        setIsTransitioning(false);
      }, 300);
    }, 5000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, []);

  const goTo = (index: number) => {
    if (index === activeIndex) return;
    if (intervalRef.current) clearInterval(intervalRef.current);
    setIsTransitioning(true);
    setTimeout(() => {
      setActiveIndex(index);
      setIsTransitioning(false);
    }, 300);
    intervalRef.current = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setActiveIndex(prev => (prev + 1) % testimonials.length);
        setIsTransitioning(false);
      }, 300);
    }, 5000);
  };

  const current = testimonials[activeIndex];

  return (
    <section
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-[#1B0D14] overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[#1B0D14]"></div>
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}></div>
      </div>

      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D1642E]/8 rounded-full blur-[180px]"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Trust Signals Row */}
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-6 mb-20 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          {trustSignals.map((signal, i) => (
            <div
              key={i}
              className="text-center py-6 border border-[#C5C9C6]/10 hover:border-[#D1642E]/30 transition-all duration-500 group"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="font-cinzel text-2xl text-[#D1642E] mb-3 group-hover:scale-110 transition-transform duration-300">
                {language === 'ru' ? signal.iconRu : signal.iconEn}
              </div>
              <div className="font-body text-sm text-[#C5C9C6]/70" style={{ letterSpacing: '0.03em' }}>
                {language === 'ru' ? signal.labelRu : signal.labelEn}
              </div>
            </div>
          ))}
        </div>

        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 delay-200 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-8 h-px bg-[#D1642E]"></div>
            <span className="font-cinzel text-xs text-[#C5C9C6]/70" style={{ letterSpacing: '0.2em' }}>
              {language === 'ru' ? 'Отзывы' : 'Testimonials'}
            </span>
            <div className="w-8 h-px bg-[#D1642E]"></div>
          </div>
          <h2
            className="font-cinzel text-3xl md:text-4xl lg:text-5xl font-normal text-white leading-[1.15]"
            style={{ letterSpacing: '0.03em' }}
          >
            {language === 'ru' ? 'Что говорят ' : 'What Our '}
            <span className="text-[#D1642E]">{language === 'ru' ? 'наши клиенты' : 'Clients Say'}</span>
          </h2>
        </div>

        {/* Testimonial Card */}
        <div className={`max-w-3xl mx-auto transition-all duration-1000 delay-400 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="relative bg-[#564C5B]/10 border border-[#C5C9C6]/10 p-8 md:p-12">
            {/* Quote mark */}
            <div className="absolute top-6 left-8 font-cinzel text-6xl text-[#D1642E]/20 leading-none">"</div>

            {/* Content with fade transition */}
            <div className={`transition-all duration-300 ${isTransitioning ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'}`}>
              {/* Stars */}
              <div className="flex gap-1 mb-6 justify-center">
                {Array.from({ length: current.rating }).map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-[#D1642E]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>

              {/* Quote text */}
              <blockquote className="font-body text-xl md:text-2xl text-[#C5C9C6]/90 leading-relaxed text-center mb-8 italic">
                {language === 'ru' ? current.text : current.textEn}
              </blockquote>

              {/* Author */}
              <div className="text-center">
                <p className="font-cinzel text-white text-sm mb-1" style={{ letterSpacing: '0.1em' }}>
                  {language === 'ru' ? current.name : current.nameEn}
                </p>
                <p className="font-body text-[#D1642E] text-sm">
                  {language === 'ru' ? current.role : current.roleEn}
                </p>
              </div>
            </div>

            {/* Navigation dots */}
            <div className="flex justify-center gap-3 mt-8">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`transition-all duration-300 rounded-full ${
                    i === activeIndex
                      ? 'w-8 h-2 bg-[#D1642E]'
                      : 'w-2 h-2 bg-[#C5C9C6]/30 hover:bg-[#C5C9C6]/50'
                  }`}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

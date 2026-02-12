export type Language = 'ru' | 'en';

export interface Translations {
  nav: {
    about: string;
    collection: string;
    contact: string;
    blog: string;
    consultation: string;
  };
  hero: {
    eyebrow: string;
    headline1: string;
    headline2: string;
    headline3: string;
    description: string;
    warranty: string;
    certified: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  about: {
    eyebrow: string;
    headline1: string;
    headline2: string;
    p1: string;
    p2: string;
    p3: string;
  };
  products: {
    eyebrow: string;
    headline1: string;
    headline2: string;
    description: string;
    all: string;
    rings: string;
    earrings: string;
    pendants: string;
    bracelets: string;
    shown: string;
    of: string;
    items: string;
    item: string;
    itemsFew: string;
    noItems: string;
    showMore: string;
    hide: string;
    details: string;
    category: string;
    gemstoneType: string;
    allStones: string;
    labGrown: string;
    natural: string;
    priceRange: string;
    allPrices: string;
    priceUnder2000: string;
    price2000to3000: string;
    price3000to5000: string;
    priceOver5000: string;
  };
  product: {
    backToCatalog: string;
    specifications: string;
    material: string;
    stones: string;
    weight: string;
    size: string;
    telegram: string;
    whatsapp: string;
    orCall: string;
    related: string;
    relatedSuffix: string;
  };
  blog: {
    eyebrow: string;
    headline1: string;
    headline2: string;
    description: string;
    readTime: string;
    read: string;
  };
  cta: {
    eyebrow: string;
    headline1: string;
    headline2: string;
    description: string;
    benefit1: string;
    benefit2: string;
    benefit3: string;
    placeholder: string;
    submit: string;
    success: string;
    successMessage: string;
    privacy: string;
  };
  contact: {
    eyebrow: string;
    headline1: string;
    headline2: string;
    description: string;
    hours: string;
    phone: string;
    callHours: string;
    email: string;
    responseTime: string;
    social: string;
    formTitle: string;
    name: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    message: string;
    messagePlaceholder: string;
    consent: string;
    privacyPolicy: string;
    submit: string;
    successTitle: string;
    successMessage: string;
  };
  partners: {
    eyebrow: string;
    headline1: string;
    headline2: string;
    description: string;
    partnerDescription: string;
  };
  footer: {
    description: string;
    navigation: string;
    info: string;
    delivery: string;
    warranty: string;
    care: string;
    privacy: string;
    newsletter: string;
    newsletterDesc: string;
    subscribed: string;
    copyright: string;
    terms: string;
  };
}

export const translations: Record<Language, Translations> = {
  ru: {
    nav: {
      about: 'О нас',
      collection: 'Коллекция',
      contact: 'Контакты',
      blog: 'Блог',
      consultation: 'Индивидуальный заказ',
    },
    hero: {
      eyebrow: 'Премиум ювелирные украшения',
      headline1: 'Бриллиантовые украшения',
      headline2: 'высшего качества',
      headline3: 'по доступной цене',
      description: 'Индивидуальные украшения с драгоценными камнями любых размеров. Создаем вечную классику или уникальный дизайн — по вашему желанию.',
      warranty: 'Пожизненная гарантия',
      certified: 'Сертифицированные камни',
      ctaPrimary: 'Смотреть коллекцию',
      ctaSecondary: 'Индивидуальный заказ',
    },
    about: {
      eyebrow: 'Философия',
      headline1: 'Искусство',
      headline2: 'индивидуального выражения',
      p1: 'В Luminore мы верим, что истинная роскошь заключается не в ценниках, а в возможности выразить вашу уникальную сущность. Наши мастера создают эксклюзивные бриллиантовые украшения, которые передают вашу индивидуальную историю.',
      p2: 'В отличие от традиционных ювелиров, ограниченных ценами на натуральные бриллианты, достигающими сотен тысяч, мы предлагаем доступную элегантность. Индивидуальные дизайны, разработанные лично с вами, или вечная классика, которая никогда не выходит из моды.',
      p3: 'Название Luminore говорит о свете — о блеске, который дарит бриллиант, и об искорках в ваших глазах, когда вы получаете то, чего желает ваше сердце.',
    },
    products: {
      eyebrow: 'Каталог',
      headline1: 'Коллекция',
      headline2: 'украшений',
      description: 'Каждое изделие создано вручную с использованием лучших материалов и драгоценных камней',
      all: 'Все',
      rings: 'Кольца',
      earrings: 'Серьги',
      pendants: 'Подвески',
      bracelets: 'Браслеты',
      shown: 'Показано',
      of: 'из',
      items: 'товаров',
      item: 'товар',
      itemsFew: 'товара',
      noItems: 'Нет товаров в этой категории',
      showMore: 'Показать ещё',
      hide: 'Скрыть',
      details: 'Подробнее',
      category: 'Категория',
      gemstoneType: 'Тип камня',
      allStones: 'Все',
      labGrown: 'Лабораторные',
      natural: 'Натуральные',
      priceRange: 'Цена',
      allPrices: 'Все',
      priceUnder2000: 'До $2 000',
      price2000to3000: '$2 000 – $3 000',
      price3000to5000: '$3 000 – $5 000',
      priceOver5000: '$5 000+',
    },
    product: {
      backToCatalog: '← Назад в каталог',
      specifications: 'ХАРАКТЕРИСТИКИ',
      material: 'Материал',
      stones: 'Камни',
      weight: 'Вес',
      size: 'Размер',
      telegram: 'Написать в Telegram',
      whatsapp: 'Написать в WhatsApp',
      orCall: 'Или позвоните нам:',
      related: 'Похожие',
      relatedSuffix: 'изделия',
    },
    blog: {
      eyebrow: 'Блог',
      headline1: 'Полезные',
      headline2: 'статьи',
      description: 'Делимся экспертными знаниями о ювелирном искусстве, уходе за украшениями и последних модных трендах',
      readTime: 'чтения',
      read: 'Читать →',
    },
    cta: {
      eyebrow: 'Индивидуальный заказ',
      headline1: 'Закажите ваше',
      headline2: 'уникальное украшение',
      description: 'Создадим ювелирное украшение вашей мечты — любой дизайн, любой камень, любой размер. Расскажите нам о вашей идее.',
      benefit1: 'Любой дизайн и сложность',
      benefit2: 'Бриллианты любых размеров',
      benefit3: 'Бесплатная консультация',
      placeholder: 'Опишите ваше идеальное украшение...',
      submit: 'Отправить заявку',
      success: 'Заявка принята!',
      successMessage: 'Мы свяжемся с вами для обсуждения деталей',
      privacy: 'Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности',
    },
    contact: {
      eyebrow: 'Контакты',
      headline1: 'Свяжитесь с',
      headline2: 'нами',
      description: 'Запишитесь на бесплатную консультацию или задайте вопрос — мы с радостью поможем вам с выбором идеального украшения',
      hours: 'Ежедневно с 10:00 до 21:00',
      phone: 'Телефон',
      callHours: 'Звоните с 10:00 до 21:00',
      email: 'Email',
      responseTime: 'Отвечаем в течение 24 часов',
      social: 'Мы в соцсетях',
      formTitle: 'Отправить сообщение',
      name: 'Ваше имя',
      namePlaceholder: 'Иван Иванов',
      emailLabel: 'Email',
      emailPlaceholder: 'ivan@example.com',
      phoneLabel: 'Телефон',
      phonePlaceholder: '+7 (___) ___-__-__',
      message: 'Сообщение',
      messagePlaceholder: 'Расскажите о том, какое украшение вы ищете...',
      consent: 'Я согласен(на) на обработку моих',
      privacyPolicy: 'персональных данных',
      submit: 'Отправить сообщение',
      successTitle: 'Сообщение отправлено!',
      successMessage: 'Мы свяжемся с вами в ближайшее время',
    },
    partners: {
      eyebrow: 'Партнёры',
      headline1: 'Наши',
      headline2: 'партнёры',
      description: 'Мы гордимся сотрудничеством с лучшими представителями мира роскоши и утончённого вкуса',
      partnerDescription: 'Изысканный винный дом, объединяющий традиции виноделия с современным искусством гостеприимства',
    },
    footer: {
      description: 'Создаем уникальные ювелирные украшения премиум-класса. Каждое изделие — произведение искусства.',
      navigation: 'Навигация',
      info: 'Информация',
      delivery: 'Доставка и оплата',
      warranty: 'Гарантия и возврат',
      care: 'Уход за украшениями',
      privacy: 'Политика конфиденциальности',
      newsletter: 'Подписка',
      newsletterDesc: 'Получайте первыми информацию о новых коллекциях',
      subscribed: 'Вы подписаны!',
      copyright: '© 2026 Luminire Jewelry. Все права защищены.',
      terms: 'Пользовательское соглашение',
    },
  },
  en: {
    nav: {
      about: 'About',
      collection: 'Collection',
      contact: 'Contact',
      blog: 'Blog',
      consultation: 'Custom Order',
    },
    hero: {
      eyebrow: 'Premium Diamond Jewelry',
      headline1: 'Fine Diamond Jewelry',
      headline2: 'of the highest quality',
      headline3: 'at fair prices',
      description: 'Custom jewelry with precious stones of any size. We create timeless classics or unique designs — tailored to your wishes.',
      warranty: 'Lifetime Warranty',
      certified: 'Certified Stones',
      ctaPrimary: 'View Collection',
      ctaSecondary: 'Custom Order',
    },
    about: {
      eyebrow: 'Philosophy',
      headline1: 'The Art of',
      headline2: 'Individual Expression',
      p1: 'At Luminore, we believe true luxury lies not in price tags, but in the ability to express your unique essence. Our craftsmen create exclusive diamond jewelry that tells your personal story.',
      p2: 'Unlike traditional jewelers limited by natural diamond prices reaching hundreds of thousands, we offer accessible elegance. Custom designs developed personally with you, or timeless classics that never go out of style.',
      p3: 'The name Luminore speaks of light — the brilliance that a diamond gives, and the sparkle in your eyes when you receive what your heart desires.',
    },
    products: {
      eyebrow: 'Catalog',
      headline1: 'Jewelry',
      headline2: 'Collection',
      description: 'Each piece is handcrafted using the finest materials and precious stones',
      all: 'All',
      rings: 'Rings',
      earrings: 'Earrings',
      pendants: 'Pendants',
      bracelets: 'Bracelets',
      shown: 'Showing',
      of: 'of',
      items: 'items',
      item: 'item',
      itemsFew: 'items',
      noItems: 'No items in this category',
      showMore: 'Show More',
      hide: 'Show Less',
      details: 'Details',
      category: 'Category',
      gemstoneType: 'Stone Type',
      allStones: 'All',
      labGrown: 'Lab-Grown',
      natural: 'Natural',
      priceRange: 'Price',
      allPrices: 'All',
      priceUnder2000: 'Under $2,000',
      price2000to3000: '$2,000 – $3,000',
      price3000to5000: '$3,000 – $5,000',
      priceOver5000: '$5,000+',
    },
    product: {
      backToCatalog: '← Back to Catalog',
      specifications: 'SPECIFICATIONS',
      material: 'Material',
      stones: 'Stones',
      weight: 'Weight',
      size: 'Size',
      telegram: 'Message on Telegram',
      whatsapp: 'Message on WhatsApp',
      orCall: 'Or call us:',
      related: 'Similar',
      relatedSuffix: 'pieces',
    },
    blog: {
      eyebrow: 'Blog',
      headline1: 'Helpful',
      headline2: 'Articles',
      description: 'Sharing expert knowledge about jewelry art, jewelry care, and latest fashion trends',
      readTime: 'read',
      read: 'Read →',
    },
    cta: {
      eyebrow: 'Custom Order',
      headline1: 'Order Your',
      headline2: 'Custom Jewelry',
      description: 'We will create the jewelry of your dreams — any design, any stone, any size. Tell us about your idea.',
      benefit1: 'Any design & complexity',
      benefit2: 'Diamonds of any size & color',
      benefit3: 'Free consultation',
      placeholder: 'Describe your perfect piece of jewelry...',
      submit: 'Submit Request',
      success: 'Request Received!',
      successMessage: 'We will contact you to discuss the details',
      privacy: 'By clicking the button, you agree to the privacy policy',
    },
    contact: {
      eyebrow: 'Contact',
      headline1: 'Get in Touch',
      headline2: 'With Us',
      description: 'Schedule a free consultation or ask a question — we will be happy to help you choose the perfect piece of jewelry',
      hours: 'Daily from 10:00 AM to 9:00 PM',
      phone: 'Phone',
      callHours: 'Call us from 10:00 AM to 9:00 PM',
      email: 'Email',
      responseTime: 'We respond within 24 hours',
      social: 'Follow Us',
      formTitle: 'Send a Message',
      name: 'Your Name',
      namePlaceholder: 'John Smith',
      emailLabel: 'Email',
      emailPlaceholder: 'john@example.com',
      phoneLabel: 'Phone',
      phonePlaceholder: '+1 (___) ___-__-__',
      message: 'Message',
      messagePlaceholder: 'Tell us about the jewelry you are looking for...',
      consent: 'I agree to the processing of my',
      privacyPolicy: 'personal data',
      submit: 'Send Message',
      successTitle: 'Message Sent!',
      successMessage: 'We will contact you shortly',
    },
    partners: {
      eyebrow: 'Partners',
      headline1: 'Our',
      headline2: 'Partners',
      description: 'We work with the best in the industry',
      partnerDescription: 'An exquisite wine house combining winemaking traditions with the modern art of hospitality',
    },
    footer: {
      description: 'Creating unique premium jewelry. Each piece is a work of art.',
      navigation: 'Navigation',
      info: 'Information',
      delivery: 'Shipping & Payment',
      warranty: 'Warranty & Returns',
      care: 'Jewelry Care',
      privacy: 'Privacy Policy',
      newsletter: 'Newsletter',
      newsletterDesc: 'Be the first to know about new collections',
      subscribed: 'You are subscribed!',
      copyright: '© 2026 Luminire Jewelry. All rights reserved.',
      terms: 'Terms of Service',
    },
  },
};

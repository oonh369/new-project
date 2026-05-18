'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'ru' | 'kz';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  ru: {
    // Navigation
    'nav.home': 'Главная',
    'nav.logistics': 'Логистика',
    'nav.courses': 'Курсы',
    'nav.dashboard': 'Панель управления',
    'nav.login': 'Войти',
    'nav.register': 'Регистрация',
    'nav.logout': 'Выйти',
    
    // Home page
    'home.title': 'Добро пожаловать в',
    'home.subtitle': 'Современная платформа для управления логистикой и доставки. Эффективные решения для вашего бизнеса.',
    'home.start': 'Начать работу',
    'home.learnMore': 'Узнать больше',
    'home.features.title': 'Возможности AIZ Logistic',
    'home.features.subtitle': 'Комплексные решения для управления логистикой и доставкой',
    
    // Features
    'feature.logistics.title': 'Логистика',
    'feature.logistics.desc': 'Эффективное управление доставкой и отслеживанием заказов',
    'feature.logistics.create': 'Создание и управление заказами',
    'feature.logistics.tracking': 'Отслеживание в реальном времени',
    'feature.logistics.analytics': 'Аналитика и отчетность',
    'feature.logistics.goTo': 'Перейти к логистике',
    
    'feature.courses.title': 'Обучение',
    'feature.courses.desc': 'Курсы по продажам и работе с маркетплейсами',
    'feature.courses.basics': 'Основы продаж на Wildberries',
    'feature.courses.advanced': 'Продвинутые стратегии',
    'feature.courses.certificates': 'Сертификаты об окончании',
    'feature.courses.goTo': 'Перейти к курсам',
    
    'feature.analytics.title': 'Аналитика',
    'feature.analytics.desc': 'Детальная статистика и инсайты для роста бизнеса',
    'feature.analytics.reports': 'Отчеты по продажам',
    'feature.analytics.efficiency': 'Анализ эффективности',
    'feature.analytics.forecasting': 'Прогнозирование трендов',
    'feature.analytics.goTo': 'Перейти к аналитике',
    
    // Stats
    'stats.users': 'Активных пользователей',
    'stats.orders': 'Доставленных заказов',
    'stats.courses': 'Обучающих курсов',
    'stats.clients': 'Довольных клиентов',
    
    // CTA
    'cta.title': 'Готовы начать работу?',
    'cta.subtitle': 'Присоединяйтесь к предпринимателям, которые уже используют нашу платформу для роста своего бизнеса',
    'cta.register': 'Зарегистрироваться бесплатно',
    'cta.login': 'Войти в аккаунт',
    
    // Business info
    'business.title': 'Wildberries - ваш личный бизнес',
    'business.subtitle': 'Проверенные ниши и товары 🚀',
    'business.intro': 'Сәлем! Біз AIZ logistic. Мен Wildberries платформасы бойынша сарапшымын.',
    'business.offer': 'Біз сізді Wildberries-те сауда жасауға тегін оқытамыз.',
    'business.process': 'Тауарларды өзіміз тексеріп, сатып алып, жеткізіп береміз. Процесс — 100% ашық әрі түсінікті.',
    'business.requirements': 'Серіктес болу шарттары (Біз кімдерді іздейміз?):',
    'business.investment': 'Нақты мақсат пен қаражат. Айналымдағы ақшаға сенбейтін, дәл қазір инвестиция құюға дайын жандар.',
    'business.responsibility': 'Жауапкершілік. Біз өтінім қалдырғаннан кейін тек 2 рет хабарласамыз, сондықтан байланыста болуыңыз маңызды.',
    'business.deposit': 'Кепілдік жарна — 100 000 тг. Бұл сома консультацияға дейін төленеді және толығымен сіздің алғашқы тауарыңызды сатып алуға (закуп) жұмсалады.',
    'business.purpose': 'Бұл қадам тек нақты ниеті бар серіктестермен жұмыс істеу және бәсекелестікті тудырмас үшін құпия нишаларымызды қорғау мақсында жасалған',
    
    // Auth
    'auth.login.title': 'Вход в аккаунт',
    'auth.login.subtitle': 'Уже есть аккаунт? Войдите',
    'auth.register.title': 'Регистрация',
    'auth.register.subtitle': 'Нет аккаунта? Зарегистрируйтесь',
    'auth.email': 'Email',
    'auth.password': 'Пароль',
    'auth.name': 'Имя',
    'auth.confirmPassword': 'Подтвердите пароль',
    'auth.signIn': 'Войти',
    'auth.signUp': 'Зарегистрироваться',
    'auth.createAccount': 'Создать аккаунт',
    'auth.orRegister': 'Или',
    'auth.orLogin': 'Или',
    'auth.demoAccounts': 'Демо аккаунты',
    'auth.admin': 'Admin',
    'auth.user': 'User',
    'auth.allFields': 'Все поля обязательны для заполнения',
    'auth.passwordMismatch': 'Пароли не совпадают',
    'auth.invalidCredentials': 'Неверный email или пароль',
    'auth.serverError': 'Произошла ошибка',
    'auth.registrationSuccess': 'Регистрация успешна',
    'auth.userExists': 'Пользователь с таким email уже существует',
  },
  kz: {
    // Navigation
    'nav.home': 'Басты бет',
    'nav.logistics': 'Логистика',
    'nav.courses': 'Курстар',
    'nav.dashboard': 'Басқарулар тақтасы',
    'nav.login': 'Кіру',
    'nav.register': 'Тіркелу',
    'nav.logout': 'Шығу',
    
    // Home page
    'home.title': 'AIZ Logistic-ке қош келдіңіз',
    'home.subtitle': 'Жеткізу мен жеткізуді басқаруға арналған қазіргі платформа. Сіздің бизнесіңіз үшін тиімді шешімдер.',
    'home.start': 'Жұмысты бастау',
    'home.learnMore': 'Көбірек білу',
    'home.features.title': 'AIZ Logistic мүмкіндіктері',
    'home.features.subtitle': 'Логистиканы басқаруға және жеткізуге арналған кешенді шешімдер',
    
    // Features
    'feature.logistics.title': 'Логистика',
    'feature.logistics.desc': 'Тапсырыстарды басқарудың тиімді әдісі мен оларды қадағалау',
    'feature.logistics.create': 'Тапсырыстарды жасау және басқару',
    'feature.logistics.tracking': 'Шын уақыттағы қадағалау',
    'feature.logistics.analytics': 'Аналитика және есептер',
    'feature.logistics.goTo': 'Логистикаға өту',
    
    'feature.courses.title': 'Оқыту',
    'feature.courses.desc': 'Маркетплейстарда сату және жұмыс бойынша курстар',
    'feature.courses.basics': 'Wildberries-те сатудың негіздері',
    'feature.courses.advanced': 'Қосымша стратегиялар',
    'feature.courses.certificates': 'Аяқталу туралы сертификаттар',
    'feature.courses.goTo': 'Курстарға өту',
    
    'feature.analytics.title': 'Аналитика',
    'feature.analytics.desc': 'Бизнесіңізді өсіру үшін деталды статистика мен инсайттар',
    'feature.analytics.reports': 'Сату туралы есептер',
    'feature.analytics.efficiency': 'Эффективтілікті талдау',
    'feature.analytics.forecasting': 'Трендтерді болжау',
    'feature.analytics.goTo': 'Аналитикаға өту',
    
    // Stats
    'stats.users': 'Белсенді қолданушылар',
    'stats.orders': 'Жеткізілген тапсырыстар',
    'stats.courses': 'Оқыту курстары',
    'stats.clients': 'Қанаған клиенттер',
    
    // CTA
    'cta.title': 'Жұмысты бастауға дайырсыз ба?',
    'cta.subtitle': 'Өз бизнесіңізді өсіру үшін платформамызды қолданатын мыңдаған кәсіпкерлерге қосылыңыз',
    'cta.register': 'Тегін тіркелу',
    'cta.login': 'Аккаунтқа кіру',

    // Business info
    'business.title': 'Wildberries - ваш личный бизнес',
    'business.subtitle': 'Проверенные ниши и товары 🚀',
    'business.intro': 'Сәлем! Біз AIZ logistic. Мен Wildberries платформасы бойынша сарапшымын.',
    'business.offer': 'Біз сізді Wildberries-те сауда жасауға тегін оқытамыз.',
    'business.process': 'Тауарларды өзіміз тексеріп, сатып алып, жеткізіп береміз. Процесс — 100% ашық әрі түсінікті.',
    'business.requirements': 'Серіктес болу шарттары (Біз кімдерді іздейміз?):',
    'business.investment': 'Нақты мақсат пен қаражат. Айналымдағы ақшаға сенбейтін, дәл қазір инвестиция құюға дайын жандар.',
    'business.responsibility': 'Жауапкершілік. Біз өтінім қалдырғаннан кейін тек 2 рет хабарласамыз, сондықтан байланыста болуыңыз маңызды.',
    'business.deposit': 'Кепілдік жарна — 100 000 тг. Бұл сома консультацияға дейін төленеді және толығымен сіздің алғашқы тауарыңызды сатып алуға (закуп) жұмсалады.',
    'business.purpose': 'Бұл қадам тек нақты ниеті бар серіктестермен жұмыс істеу және бәсекелестікті тудырмас үшін құпия нишаларымызды қорғау мақсында жасалған',
    
    // Auth
    'auth.login.title': 'Аккаунтқа кіру',
    'auth.login.subtitle': 'Аккаунтыңыз бар ма? Кіріңіз',
    'auth.register.title': 'Тіркелу',
    'auth.register.subtitle': 'Аккаунтыңыз жоқ па? Тіркеліңіз',
    'auth.email': 'Email',
    'auth.password': 'Құпия сөз',
    'auth.name': 'Аты',
    'auth.confirmPassword': 'Құпия сөзді растау',
    'auth.signIn': 'Кіру',
    'auth.signUp': 'Тіркелу',
    'auth.createAccount': 'Аккаунт жасау',
    'auth.orRegister': 'Немесе',
    'auth.orLogin': 'Немесе',
    'auth.demoAccounts': 'Демо аккауттар',
    'auth.admin': 'Әкімші',
    'auth.user': 'Қолданушы',
    'auth.allFields': 'Барлық өрістерді толтыру керек',
    'auth.passwordMismatch': 'Құпия сөздер сәйкес емес',
    'auth.invalidCredentials': 'Email немесе құпия сөз қате',
    'auth.serverError': 'Қате орындалды',
    'auth.registrationSuccess': 'Тіркелу сәтті өтті',
    'auth.userExists': 'Ондай email-мен қолданушы бар',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('ru');

  const t = (key: string): string => {
    return translations[language as keyof typeof translations]?.[key as keyof typeof translations.ru] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

'use client';

import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/components/ui';
import { Button } from '@/shared/components/ui';
import { ROUTES } from '@/shared/constants';
import { useLanguage } from '@/contexts/LanguageContext';
import ChatBot from '@/shared/components/ChatBotNew';

export default function HomePage() {
  const { t } = useLanguage();
  
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="glass rounded-3xl overflow-hidden relative">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-100/50 to-transparent"></div>
            <div className="p-12 relative z-10 md:w-2/3">
              <h1 className="text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
                {t('home.title')} <br/>
                <span className="brand-gradient-text">AIZ Logistic</span>
              </h1>
              <p className="text-xl text-slate-600 mb-10 leading-relaxed">
                {t('home.subtitle')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href={ROUTES.DASHBOARD}>
                  <Button className="brand-gradient hover-lift px-8 py-4 text-white font-semibold rounded-xl shadow-brand-lg">
                    {t('home.start')}
                  </Button>
                </Link>
                <Link href={ROUTES.COURSES}>
                  <Button variant="outline" className="px-8 py-4 font-semibold rounded-xl border-2 hover-lift">
                    {t('home.learnMore')}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              {t('home.features.title')}
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              {t('home.features.subtitle')}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Логистика */}
            <div className="glass p-8 rounded-2xl hover-lift">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6 text-blue-600">
                <span className="text-2xl">🚚</span>
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">{t('feature.logistics.title')}</h3>
              <p className="text-slate-600 mb-4">
                {t('feature.logistics.desc')}
              </p>
              <ul className="space-y-2 mb-6 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>{t('feature.logistics.create')}</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>{t('feature.logistics.tracking')}</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>{t('feature.logistics.analytics')}</span>
                </li>
              </ul>
              <Link href={ROUTES.LOGISTICS}>
                <Button className="w-full brand-gradient hover-lift text-white font-semibold rounded-xl shadow-brand">
                  {t('feature.logistics.goTo')}
                </Button>
              </Link>
            </div>

            {/* Курсы */}
            <div className="glass p-8 rounded-2xl hover-lift">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-6 text-green-600">
                <span className="text-2xl">📚</span>
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Обучение</h3>
              <p className="text-slate-600 mb-4">
                Курсы по продажам и работе с маркетплейсами
              </p>
              <ul className="space-y-2 mb-6 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Основы продаж на Wildberries</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Продвинутые стратегии</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Сертификаты об окончании</span>
                </li>
              </ul>
              <Link href={ROUTES.COURSES}>
                <Button className="w-full brand-gradient hover-lift text-white font-semibold rounded-xl shadow-brand">
                  Перейти к курсам
                </Button>
              </Link>
            </div>

            {/* Аналитика */}
            <div className="glass p-8 rounded-2xl hover-lift">
              <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mb-6 text-amber-600">
                <span className="text-2xl">📊</span>
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Аналитика</h3>
              <p className="text-slate-600 mb-4">
                Детальная статистика и инсайты для роста бизнеса
              </p>
              <ul className="space-y-2 mb-6 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Отчеты по продажам</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Анализ эффективности</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Прогнозирование трендов</span>
                </li>
              </ul>
              <Link href={ROUTES.DASHBOARD}>
                <Button className="w-full brand-gradient hover-lift text-white font-semibold rounded-xl shadow-brand">
                  Перейти к аналитике
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="glass rounded-3xl p-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold brand-gradient-text mb-2">250+</div>
                <div className="text-slate-600">{t('stats.users')}</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-green-600 mb-2">5000+</div>
                <div className="text-slate-600">Доставленных заказов</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-purple-600 mb-2">20+</div>
                <div className="text-slate-600">Обучающих курсов</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-amber-600 mb-2">98%</div>
                <div className="text-slate-600">Довольных клиентов</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="glass rounded-3xl overflow-hidden relative">
            <div className="absolute top-0 right-0 w-1/2 h-full brand-gradient opacity-10"></div>
            <div className="p-12 relative z-10 text-center">
              <h2 className="text-4xl font-bold text-slate-900 mb-6">
                Готовы начать работу?
              </h2>
              <p className="text-xl text-slate-600 mb-10 max-w-3xl mx-auto leading-relaxed">
                Присоединяйтесь к тысячам предпринимателей, которые уже используют нашу платформу для роста своего бизнеса
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href={ROUTES.REGISTER}>
                  <Button className="brand-gradient hover-lift px-8 py-4 text-white font-semibold rounded-xl shadow-brand-lg">
                    Зарегистрироваться бесплатно
                  </Button>
                </Link>
                <Link href={ROUTES.LOGIN}>
                  <Button variant="outline" className="px-8 py-4 font-semibold rounded-xl border-2 hover-lift">
                    Войти в аккаунт
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Business Information Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="glass rounded-3xl p-12">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-slate-900 mb-4">
                {t('business.title')}
              </h2>
              <p className="text-2xl text-slate-600 mb-8">
                {t('business.subtitle')}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div className="text-lg text-slate-700 leading-relaxed">
                  <p className="mb-4">{t('business.intro')}</p>
                  <p className="mb-4">{t('business.offer')}</p>
                  <p className="mb-4">{t('business.process')}</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-white/50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-slate-800 mb-4">
                    {t('business.requirements')}
                  </h3>
                  <ul className="space-y-4 text-slate-700">
                    <li className="flex items-start gap-3">
                      <span className="text-green-500 mt-1">✓</span>
                      <span>{t('business.investment')}</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-green-500 mt-1">✓</span>
                      <span>{t('business.responsibility')}</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-green-500 mt-1">✓</span>
                      <span>{t('business.deposit')}</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-brand-50 rounded-xl p-6 border border-brand-200">
                  <p className="text-slate-700 leading-relaxed">
                    {t('business.purpose')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* ChatBot */}
      <ChatBot />
    </div>
  );
}

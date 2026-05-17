'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';
import { cn } from '@/shared/utils';
import { ROUTES } from '@/shared/constants';
import { useLanguage } from '@/contexts/LanguageContext';
import LanguageSwitcher from '@/shared/components/LanguageSwitcher';

export default function Navigation() {
  const pathname = usePathname();
  const { data: session, status } = useSession();
  const { t } = useLanguage();

  const navigationItems = [
    { name: t('nav.home'), href: ROUTES.HOME, icon: '🏠' },
    { name: t('nav.logistics'), href: ROUTES.LOGISTICS, icon: '🚚' },
    { name: t('nav.courses'), href: ROUTES.COURSES, icon: '📚' },
    { name: t('nav.dashboard'), href: ROUTES.DASHBOARD, icon: '📊' },
  ];

  const handleLogout = () => {
    signOut({ callbackUrl: '/' });
  };

  return (
    <nav className="glass sticky top-0 z-50 border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Link href="/" className="text-xl font-bold brand-gradient-text">
              AIZ Logistic
            </Link>
            
            <div className="hidden md:flex space-x-2">
              {navigationItems.map((item) => {
                const isActive = pathname === item.href || 
                  (item.href !== '/' && pathname.startsWith(item.href));
                
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-medium transition-all hover-lift",
                      isActive
                        ? "brand-gradient text-white shadow-brand"
                        : "text-slate-600 hover:text-slate-900 hover:bg-white/50"
                    )}
                  >
                    <span>{item.icon}</span>
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {status === 'loading' ? (
              <div className="animate-pulse h-8 w-20 bg-white/50 rounded-xl"></div>
            ) : session ? (
              <div className="flex items-center space-x-3">
                <div className="hidden sm:flex items-center space-x-2 px-3 py-2 rounded-xl bg-white/30">
                  <div className="w-6 h-6 bg-brand-gradient rounded-full flex items-center justify-center text-white text-xs font-bold">
                    {session.user?.name?.[0]?.toUpperCase()}
                  </div>
                  <span className="text-sm font-medium text-slate-700">
                    {session.user?.name}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-white/50 transition-all hover-lift"
                >
                  Выйти
                </button>
              </div>
            ) : (
              <>
                <LanguageSwitcher />
                <a
                  href="https://wa.me/77777984803"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl text-sm font-medium text-green-600 hover:text-green-700 hover:bg-green-50 transition-all hover-lift border border-green-200"
                >
                  WhatsApp
                </a>
                <Link
                  href={ROUTES.LOGIN}
                  className="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-white/50 transition-all hover-lift"
                >
                  {t('nav.login')}
                </Link>
                <Link
                  href={ROUTES.REGISTER}
                  className="brand-gradient text-white px-4 py-2 rounded-xl text-sm font-medium shadow-brand hover-lift"
                >
                  {t('nav.register')}
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/components/ui';
import { Course } from '@/shared/types';

// Mock data - будет заменено на реальные данные из API
const mockCourses: Course[] = [
  {
    id: 1,
    title: "Основы продаж на Wildberries",
    description: "Изучите базовые принципы продаж на одной из крупнейших маркетплейсов России. Научитесь создавать карточки товаров и оптимизировать продажи.",
    level: "beginner",
    durationHours: 8,
    thumbnailUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=200&fit=crop",
    isFree: true,
    createdAt: new Date("2024-01-15"),
  },
  {
    id: 2,
    title: "Продвинутые стратегии продаж",
    description: "Углубленное изучение маркетплейса и оптимизация продаж. Анализ конкурентов и продвижение товаров.",
    level: "advanced",
    durationHours: 12,
    thumbnailUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=200&fit=crop",
    isFree: false,
    createdAt: new Date("2024-02-01"),
  },
  {
    id: 3,
    title: "Работа с поставщиками",
    description: "Как находить надежных поставщиков и выстраивать долгосрочные отношения. Контроль качества и логистика.",
    level: "intermediate",
    durationHours: 10,
    thumbnailUrl: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=400&h=200&fit=crop",
    isFree: false,
    createdAt: new Date("2024-02-15"),
  },
  {
    id: 4,
    title: "Маркетинг и продвижение",
    description: "Эффективные маркетинговые стратегии для Wildberries. Работа с отзывами и рейтингами.",
    level: "intermediate",
    durationHours: 6,
    thumbnailUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=200&fit=crop",
    isFree: false,
    createdAt: new Date("2024-03-01"),
  },
    {
    id: 6,
    title: "Аналитика данных",
    description: "Работа с аналитикой Wildberries. Принятие решений на основе данных и метрик.",
    level: "advanced",
    durationHours: 10,
    thumbnailUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=200&fit=crop",
    isFree: false,
    createdAt: new Date("2024-04-01"),
  },
  {
    id: 7,
    title: "Упаковка и брендинг",
    description: "Создание привлекательной упаковки и брендирование товаров. Психология покупателя.",
    level: "beginner",
    durationHours: 4,
    thumbnailUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=200&fit=crop",
    isFree: true,
    createdAt: new Date("2024-04-15"),
  },
  {
    id: 8,
    title: "Клиентский сервис",
    description: "Обслуживание клиентов на Wildberries. Работа с возвратами и жалобами.",
    level: "beginner",
    durationHours: 6,
    thumbnailUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop",
    isFree: true,
    createdAt: new Date("2024-05-01"),
  },
  {
    id: 9,
    title: "SEO оптимизация",
    description: "Оптимизация карточек товаров для поиска. Ключевые слова и описания.",
    level: "intermediate",
    durationHours: 8,
    thumbnailUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=200&fit=crop",
    isFree: false,
    createdAt: new Date("2024-05-15"),
  },
  {
    id: 10,
    title: "Логистика и доставка",
    description: "Организация логистики и доставки товаров на склады Wildberries. Оптимизация затрат.",
    level: "advanced",
    durationHours: 12,
    thumbnailUrl: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=400&h=200&fit=crop",
    isFree: false,
    createdAt: new Date("2024-06-01"),
  },
  {
    id: 11,
    title: "Фотография товаров",
    description: "Профессиональная фотография товаров для маркетплейсов. Свет и композиция.",
    level: "beginner",
    durationHours: 6,
    thumbnailUrl: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&h=200&fit=crop",
    isFree: true,
    createdAt: new Date("2024-06-15"),
  },
  {
    id: 12,
    title: "Юридические аспекты",
    description: "Правовые вопросы работы на маркетплейсах. Налоги и отчетность.",
    level: "intermediate",
    durationHours: 8,
    thumbnailUrl: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&h=200&fit=crop",
    isFree: false,
    createdAt: new Date("2024-07-01"),
  },
];

export default function CoursesPage() {
  const [showModal, setShowModal] = useState(false);

  const handleCourseClick = () => {
    setShowModal(true);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Курсы</h1>
        <p className="text-gray-600">Обучающие материалы по продажам на Wildberries</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockCourses.map((course) => (
          <div key={course.id} onClick={handleCourseClick}>
            <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
            <CardHeader>
              <div className="aspect-video bg-gray-200 rounded-md mb-4 overflow-hidden relative">
                <img 
                  src={course.thumbnailUrl} 
                  alt={course.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
                {/* Бейдж "Скоро" в верхнем углу */}
                <div className="absolute top-2 left-2 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                  СКОРО
                </div>
              </div>
              <CardTitle className="text-lg">{course.title}</CardTitle>
              <CardDescription>{course.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <span>Уровень: {course.level}</span>
                <span>{course.durationHours} часов</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                  Скоро доступно
                </span>
              </div>
            </CardContent>
            </Card>
          </div>
        ))}
      </div>

      {/* Модальное окно */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Доступно после регистрации</h2>
            <p className="text-gray-600 mb-6">
              Для доступа к курсам необходимо зарегистрироваться на платформе. 
              После регистрации вы получите доступ ко всем обучающим материалам.
            </p>
            <div className="flex gap-4">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Закрыть
              </button>
              <button
                onClick={() => {
                  // Здесь можно добавить переход на страницу регистрации
                  setShowModal(false);
                }}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Зарегистрироваться
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

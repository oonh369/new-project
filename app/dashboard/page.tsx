'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/components/ui';
import { Button } from '@/shared/components/ui';

export default function DashboardPage() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Панель управления</h1>
        <p className="text-gray-600">Обзор вашей активности на платформе</p>
      </div>

      {/* Кнопка создать заказ */}
      <div className="flex justify-center mb-8">
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white text-lg font-bold rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-200"
        >
          <span className="text-2xl">📦</span>
          Создать свой заказ
        </button>
      </div>

      {/* Статистика */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Активные заказы</CardTitle>
            <span className="text-2xl">🚚</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">
              +2 от прошлого месяца
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Пройденные уроки</CardTitle>
            <span className="text-2xl">📚</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24</div>
            <p className="text-xs text-muted-foreground">
              +8 за эту неделю
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Сертификаты</CardTitle>
            <span className="text-2xl">🏆</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">
              1 в процессе
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Экономия</CardTitle>
            <span className="text-2xl">💰</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₽15,420</div>
            <p className="text-xs text-muted-foreground">
              +12% от прошлого месяца
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Последние заказы */}
        <Card>
          <CardHeader>
            <CardTitle>Последние заказы</CardTitle>
            <CardDescription>
              Ваши недавние логистические операции
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { id: '#1003', route: 'Москва → Казань', status: 'Доставлен', time: '2 часа назад' },
                { id: '#1002', route: 'Санкт-Петербург → Новосибирск', status: 'В пути', time: '1 день назад' },
                { id: '#1001', route: 'Екатеринбург → Ростов', status: 'Ожидает отправки', time: '2 дня назад' },
              ].map((order) => (
                <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h4 className="font-medium">{order.id}</h4>
                    <p className="text-sm text-gray-500">{order.route}</p>
                  </div>
                  <div className="text-right">
                    <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${
                      order.status === 'Доставлен' 
                        ? 'bg-green-100 text-green-800'
                        : order.status === 'В пути'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {order.status}
                    </span>
                    <p className="text-sm text-gray-500 mt-1">{order.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4">
              Все заказы
            </Button>
          </CardContent>
        </Card>

        {/* Прогресс обучения */}
        <Card>
          <CardHeader>
            <CardTitle>Прогресс обучения</CardTitle>
            <CardDescription>
              Ваши текущие курсы и достижения
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { title: 'Основы продаж на Wildberries', progress: 75, status: 'В процессе' },
                { title: 'Продвинутые стратегии', progress: 30, status: 'В процессе' },
                { title: 'Аналитика продаж', progress: 100, status: 'Завершен' },
              ].map((course, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <h4 className="font-medium text-sm">{course.title}</h4>
                    <span className="text-xs text-gray-500">{course.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                  <p className="text-xs text-gray-500">{course.status}</p>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4">
              Все курсы
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Быстрые действия */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Быстрые действия</CardTitle>
          <CardDescription>
            Часто используемые функции
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-auto p-4 flex flex-col gap-2">
              <span className="text-2xl">📦</span>
              <span className="text-sm">Создать заказ</span>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex flex-col gap-2">
              <span className="text-2xl">📚</span>
              <span className="text-sm">Новый курс</span>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex flex-col gap-2">
              <span className="text-2xl">📊</span>
              <span className="text-sm">Отчеты</span>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex flex-col gap-2">
              <span className="text-2xl">⚙️</span>
              <span className="text-sm">Настройки</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Модальное окно регистрации */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl">
            <div className="text-center mb-6">
              <span className="text-5xl">🔒</span>
              <h2 className="text-2xl font-bold text-gray-900 mt-4 mb-2">Доступно после регистрации</h2>
              <p className="text-gray-600">
                Для создания заказа необходимо зарегистрироваться на платформе. 
                После регистрации вы сможете создавать и отслеживать заказы.
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 px-4 py-3 bg-gray-100 text-gray-800 font-medium rounded-xl hover:bg-gray-200 transition-colors"
              >
                Закрыть
              </button>
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 px-4 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-colors"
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

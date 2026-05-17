'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/components/ui';
import { Button } from '@/shared/components/ui';
import OrderForm, { OrderData } from '@/shared/components/logistics/OrderForm';
import OrderList from '@/shared/components/logistics/OrderList';
import RouteMap from '@/shared/components/logistics/RouteMap';

export default function LogisticsPage() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleOrderCreated = () => {
    // Триггер обновления списка заказов
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Логистика</h1>
        <p className="text-gray-600">Управление логистическими операциями и доставкой</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Форма создания заказа */}
        <div className="lg:col-span-1">
          <OrderForm onSubmit={handleOrderCreated} />
        </div>

        {/* Список заказов */}
        <div className="lg:col-span-2">
          <OrderList userId="1" refreshTrigger={refreshTrigger} />
        </div>
      </div>

      {/* Дополнительные функции */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              📋 Отследить заказ
            </CardTitle>
            <CardDescription>
              Проверьте статус вашего заказа
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full">Отследить</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              📊 Аналитика
            </CardTitle>
            <CardDescription>
              Просмотр статистики и отчетов
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full">Аналитика</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              📍 Калькулятор
            </CardTitle>
            <CardDescription>
              Расчет стоимости доставки
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full">Рассчитать</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              📞 Поддержка
            </CardTitle>
            <CardDescription>
              Связаться с поддержкой
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full">Написать</Button>
          </CardContent>
        </Card>
      </div>

      {/* Route Map */}
      <div className="mt-8">
        <RouteMap />
      </div>
    </div>
  );
}

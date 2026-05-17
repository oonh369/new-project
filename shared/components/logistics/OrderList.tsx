'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/components/ui';
import { Button } from '@/shared/components/ui';
import { LogisticsData } from '@/shared/types';
import { getStatusColor, formatDate } from '@/shared/utils';

interface OrderListProps {
  userId?: string;
  refreshTrigger?: number;
}

export default function OrderList({ userId, refreshTrigger }: OrderListProps) {
  const [orders, setOrders] = useState<LogisticsData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchOrders();
  }, [userId, refreshTrigger]);

  const fetchOrders = async () => {
    try {
      setIsLoading(true);
      const url = userId ? `/api/logistics?userId=${userId}` : '/api/logistics';
      const response = await fetch(url);
      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Не удалось загрузить заказы');
      } else {
        setOrders(data.data || []);
      }
    } catch (error) {
      setError('Произошла ошибка при загрузке заказов');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (orderId: string) => {
    if (!confirm('Вы уверены, что хотите удалить этот заказ?')) {
      return;
    }

    try {
      const response = await fetch(`/api/logistics/${orderId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        const data = await response.json();
        alert(data.error || 'Не удалось удалить заказ');
      } else {
        setOrders(prev => prev.filter(order => order.id !== orderId));
      }
    } catch (error) {
      alert('Произошла ошибка при удалении заказа');
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending': return 'Ожидание';
      case 'in_progress': return 'В процессе';
      case 'completed': return 'Завершено';
      case 'cancelled': return 'Отменено';
      default: return status;
    }
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-1/4 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="text-red-600 text-center">{error}</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Заказы</CardTitle>
        <CardDescription>
          Ваши логистические заказы
        </CardDescription>
      </CardHeader>
      <CardContent>
        {orders.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            У вас пока нет заказов
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="font-medium">Заказ #{order.id}</h4>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(order.status)}`}>
                      {getStatusText(order.status)}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                    <div>
                      <span className="font-medium">Тип:</span> {order.cargoType}
                    </div>
                    <div>
                      <span className="font-medium">Вес:</span> {order.weight} кг
                    </div>
                    <div>
                      <span className="font-medium">Направление:</span> {order.destination}
                    </div>
                  </div>
                  {order.trackingId && (
                    <div className="text-sm text-gray-500 mt-1">
                      <span className="font-medium">Трекинг:</span> {order.trackingId}
                    </div>
                  )}
                  <div className="text-xs text-gray-400 mt-2">
                    Создан: {formatDate(order.createdAt)}
                  </div>
                </div>
                <div className="flex items-center gap-2 ml-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => alert(`Трекинг: ${order.trackingId || 'Не назначен'}`)}
                  >
                    Отследить
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDelete(order.id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    Удалить
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

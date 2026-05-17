'use client';

import { useState } from 'react';
import { Button } from '@/shared/components/ui';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/components/ui';

interface OrderFormProps {
  onSubmit?: (data: OrderData) => void;
}

export interface OrderData {
  cargoType: string;
  weight: string;
  destination: string;
}

export default function OrderForm({ onSubmit }: OrderFormProps) {
  const [formData, setFormData] = useState<OrderData>({
    cargoType: '',
    weight: '',
    destination: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // Валидация
      if (!formData.cargoType || !formData.weight || !formData.destination) {
        setError('Все поля обязательны для заполнения');
        setIsLoading(false);
        return;
      }

      const weight = parseFloat(formData.weight);
      if (isNaN(weight) || weight <= 0) {
        setError('Вес должен быть положительным числом');
        setIsLoading(false);
        return;
      }

      // Отправка данных
      const response = await fetch('/api/logistics', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          weight,
          userId: '1', // Временно, будет заменено на ID из сессии
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Произошла ошибка при создании заказа');
      } else {
        if (onSubmit) {
          onSubmit(data.data);
        }
        // Сброс формы
        setFormData({
          cargoType: '',
          weight: '',
          destination: '',
        });
      }
    } catch (error) {
      setError('Произошла ошибка при создании заказа');
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Создать новый заказ</CardTitle>
        <CardDescription>
          Заполните форму для создания логистического заказа
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md text-sm">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="cargoType" className="block text-sm font-medium text-gray-700 mb-2">
              Тип груза
            </label>
            <select
              id="cargoType"
              name="cargoType"
              value={formData.cargoType}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              required
            >
              <option value="">Выберите тип груза</option>
              <option value="Электроника">Электроника</option>
              <option value="Одежда">Одежда</option>
              <option value="Книги">Книги</option>
              <option value="Мебель">Мебель</option>
              <option value="Продукты">Продукты</option>
              <option value="Прочее">Прочее</option>
            </select>
          </div>

          <div>
            <label htmlFor="weight" className="block text-sm font-medium text-gray-700 mb-2">
              Вес (кг)
            </label>
            <input
              id="weight"
              name="weight"
              type="number"
              step="0.1"
              min="0.1"
              value={formData.weight}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="5.5"
              required
            />
          </div>

          <div>
            <label htmlFor="destination" className="block text-sm font-medium text-gray-700 mb-2">
              Пункт назначения
            </label>
            <input
              id="destination"
              name="destination"
              type="text"
              value={formData.destination}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="Москва, Санкт-Петербург, Новосибирск..."
              required
            />
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={isLoading}
          >
            {isLoading ? 'Создание...' : 'Создать заказ'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

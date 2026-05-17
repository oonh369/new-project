'use client';

import { useEffect, useRef, useState } from 'react';

interface RoutePoint {
  id: number;
  name: string;
  lat: number;
  lng: number;
  description: string;
  type: 'start' | 'transit' | 'end';
}

export default function RouteMap() {
  const mapRef = useRef<HTMLDivElement>(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [currentPoint, setCurrentPoint] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // 6 точек маршрута Москва-Китай
  const routePoints: RoutePoint[] = [
    {
      id: 1,
      name: 'Москва',
      lat: 55.7558,
      lng: 37.6173,
      description: 'Отправка грузов',
      type: 'start'
    },
    {
      id: 2,
      name: 'Казань',
      lat: 55.8304,
      lng: 49.0661,
      description: 'Транзитный центр',
      type: 'transit'
    },
    {
      id: 3,
      name: 'Екатеринбург',
      lat: 56.8389,
      lng: 60.6057,
      description: 'Уральский хаб',
      type: 'transit'
    },
    {
      id: 4,
      name: 'Новосибирск',
      lat: 55.0084,
      lng: 82.9357,
      description: 'Сибирский хаб',
      type: 'transit'
    },
    {
      id: 5,
      name: 'Иркутск',
      lat: 52.2870,
      lng: 104.3050,
      description: 'Байкальский транзит',
      type: 'transit'
    },
    {
      id: 6,
      name: 'Пекин',
      lat: 39.9042,
      lng: 116.4074,
      description: 'Конечная точка',
      type: 'end'
    }
  ];

  useEffect(() => {
    if (mapRef.current && !mapLoaded) {
      // Создаем интерактивную карту с использованием iframe и OpenStreetMap
      const iframe = document.createElement('iframe');
      iframe.setAttribute('width', '100%');
      iframe.setAttribute('height', '400');
      iframe.setAttribute('frameborder', '0');
      iframe.setAttribute('scrolling', 'no');
      iframe.setAttribute('marginheight', '0');
      iframe.setAttribute('marginwidth', '0');
      
      // Создаем URL для OpenStreetMap с маркерами для всех точек
      const markers = routePoints.map(point => `${point.lat},${point.lng}`).join('&marker=');
      const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=20,30,140,70&layer=mapnik&marker=${markers}`;
      
      iframe.setAttribute('src', mapUrl);
      iframe.setAttribute('class', 'rounded-lg border border-gray-300');
      
      mapRef.current.appendChild(iframe);
      setMapLoaded(true);
    }
  }, [mapLoaded]);

  useEffect(() => {
    if (isAnimating) {
      const interval = setInterval(() => {
        setCurrentPoint((prev) => {
          if (prev >= routePoints.length - 1) {
            setIsAnimating(false);
            return 0;
          }
          return prev + 1;
        });
      }, 2000); // Каждые 2 секунды переходим к следующей точке

      return () => clearInterval(interval);
    }
  }, [isAnimating]);

  const startAnimation = () => {
    setCurrentPoint(0);
    setIsAnimating(true);
  };

  const getPointIcon = (type: 'start' | 'transit' | 'end') => {
    switch (type) {
      case 'start': return '🇷🇺';
      case 'end': return '🇨🇳';
      default: return '📍';
    }
  };

  return (
    <div className="w-full bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Маршрут доставки: Москва → Китай</h3>
      
      {/* Интерактивная карта с анимацией */}
      <div className="relative border-4 border-gray-800 rounded-xl overflow-hidden shadow-2xl">
        <div 
          ref={mapRef} 
          className="w-full h-96"
        />
        
                        
        {/* Анимированная машина - позиция снизу */}
        <div className="absolute bottom-2 left-2 bg-white border-2 border-gray-800 rounded-lg shadow-lg p-2">
          <div className="flex items-center gap-2">
            <span className="text-xl animate-bounce">🚛</span>
            <div className="text-xs">
              <div className="font-bold text-gray-800">Текущая позиция:</div>
              <div className="text-blue-600 font-semibold">{routePoints[currentPoint].name}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Кнопка управления анимацией */}
      <div className="mb-6 flex justify-center">
        <button
          onClick={startAnimation}
          disabled={isAnimating}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          {isAnimating ? 'Анимация идет...' : 'Запустить анимацию маршрута'}
        </button>
      </div>

      {/* Точки маршрута с подсветкой текущей */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
        {routePoints.map((point, index) => (
          <div 
            key={point.id} 
            className={`text-center p-3 rounded-lg transition-all ${
              index === currentPoint && isAnimating
                ? 'bg-blue-100 border-2 border-blue-500 shadow-lg'
                : index < currentPoint && isAnimating
                ? 'bg-green-50 border-2 border-green-500'
                : 'bg-gray-50 border-2 border-gray-200'
            }`}
          >
            <div className="text-2xl mb-2">
              {index === currentPoint && isAnimating ? (
                <span className="animate-bounce">🚛</span>
              ) : (
                getPointIcon(point.type)
              )}
            </div>
            <div className="font-semibold text-sm">{point.name}</div>
            <div className="text-xs text-gray-600">{point.description}</div>
            {index === currentPoint && isAnimating && (
              <div className="text-xs text-blue-600 mt-1 font-semibold">
                Текущая точка
              </div>
            )}
            {index < currentPoint && isAnimating && (
              <div className="text-xs text-green-600 mt-1 font-semibold">
                ✓ Пройдено
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Прогресс анимации */}
      {isAnimating && (
        <div className="mb-6">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Прогресс маршрута</span>
            <span>{currentPoint + 1} из {routePoints.length}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="h-2 rounded-full bg-blue-600 transition-all duration-500"
              style={{ width: `${((currentPoint + 1) / routePoints.length) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* Информация о маршруте */}
      <div className="bg-gray-50 rounded-lg p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="text-center">
            <div className="text-2xl mb-1">📏</div>
            <div className="font-semibold">Общее расстояние</div>
            <div className="text-gray-600">~6,500 км</div>
          </div>
          <div className="text-center">
            <div className="text-2xl mb-1">⏱️</div>
            <div className="font-semibold">Время в пути</div>
            <div className="text-gray-600">12-18 дней</div>
          </div>
          <div className="text-center">
            <div className="text-2xl mb-1">🚛</div>
            <div className="font-semibold">Транспорт</div>
            <div className="text-gray-600">Ж/Д + Авто</div>
          </div>
        </div>
      </div>

      {/* Детальная информация о точках */}
      <div className="mt-6">
        <h4 className="font-semibold text-gray-800 mb-3">Детальный маршрут:</h4>
        <div className="space-y-2">
          {routePoints.map((point, index) => (
            <div 
              key={point.id} 
              className={`flex items-center gap-3 p-2 rounded transition-all ${
                index === currentPoint && isAnimating
                  ? 'bg-blue-100 border-2 border-blue-500'
                  : index < currentPoint && isAnimating
                  ? 'bg-green-50 border-2 border-green-500'
                  : 'bg-gray-50'
              }`}
            >
              <span className="text-lg">
                {index === currentPoint && isAnimating ? (
                  <span className="animate-bounce">🚛</span>
                ) : (
                  getPointIcon(point.type)
                )}
              </span>
              <div className="flex-1">
                <div className="font-medium">{point.name}</div>
                <div className="text-sm text-gray-600">{point.description}</div>
              </div>
              {index < routePoints.length - 1 && (
                <div className="text-sm text-blue-600">
                  ~{1000 + index * 800} км
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

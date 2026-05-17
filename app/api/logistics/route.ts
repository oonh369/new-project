import { NextRequest, NextResponse } from 'next/server';
import { LogisticsData } from '@/shared/types';

// Mock data - временные данные, будут заменены на базу данных
const mockLogisticsData: LogisticsData[] = [
  {
    id: "1",
    userId: "1",
    cargoType: "Электроника",
    weight: 5.5,
    destination: "Санкт-Петербург",
    status: "completed",
    createdAt: new Date("2024-01-15"),
  },
  {
    id: "2", 
    userId: "1",
    cargoType: "Одежда",
    weight: 2.3,
    destination: "Москва",
    status: "in_progress",
    createdAt: new Date("2024-01-20"),
  },
  {
    id: "3",
    userId: "2", 
    cargoType: "Книги",
    weight: 1.8,
    destination: "Новосибирск",
    status: "pending",
    createdAt: new Date("2024-01-25"),
  },
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const status = searchParams.get('status');
    const id = searchParams.get('id');

    if (id) {
      const item = mockLogisticsData.find(d => d.id === id);
      if (!item) {
        return NextResponse.json(
          { error: 'Заказ не найден' },
          { status: 404 }
        );
      }
      return NextResponse.json({ data: item });
    }

    let filteredData = mockLogisticsData;
    
    if (userId) {
      filteredData = filteredData.filter(d => d.userId === userId);
    }
    
    if (status) {
      filteredData = filteredData.filter(d => d.status === status);
    }

    return NextResponse.json({ data: filteredData });
  } catch (error) {
    return NextResponse.json(
      { error: 'Внутренняя ошибка сервера' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Валидация входных данных
    const { userId, cargoType, weight, destination } = body;
    
    if (!userId || !cargoType || !weight || !destination) {
      return NextResponse.json(
        { error: 'Все поля обязательны для заполнения' },
        { status: 400 }
      );
    }

    // Создание нового заказа (временно в памяти)
    const newOrder: LogisticsData = {
      id: (mockLogisticsData.length + 1).toString(),
      userId,
      cargoType,
      weight: parseFloat(weight),
      destination,
      status: 'pending',
      trackingId: `TRK${Date.now()}`,
      createdAt: new Date(),
    };

    mockLogisticsData.push(newOrder);

    return NextResponse.json({ data: newOrder }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Внутренняя ошибка сервера' },
      { status: 500 }
    );
  }
}

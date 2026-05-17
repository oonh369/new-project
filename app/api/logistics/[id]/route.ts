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
    trackingId: "TRK1641234567890",
    createdAt: new Date("2024-01-15"),
  },
  {
    id: "2", 
    userId: "1",
    cargoType: "Одежда",
    weight: 2.3,
    destination: "Москва",
    status: "in_progress",
    trackingId: "TRK1641234567891",
    createdAt: new Date("2024-01-20"),
  },
  {
    id: "3",
    userId: "2", 
    cargoType: "Книги",
    weight: 1.8,
    destination: "Новосибирск",
    status: "pending",
    trackingId: "TRK1641234567892",
    createdAt: new Date("2024-01-25"),
  },
];

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const order = mockLogisticsData.find(d => d.id === id);

    if (!order) {
      return NextResponse.json(
        { error: 'Заказ не найден' },
        { status: 404 }
      );
    }

    return NextResponse.json({ data: order });
  } catch (error) {
    return NextResponse.json(
      { error: 'Внутренняя ошибка сервера' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    
    const orderIndex = mockLogisticsData.findIndex(d => d.id === id);
    
    if (orderIndex === -1) {
      return NextResponse.json(
        { error: 'Заказ не найден' },
        { status: 404 }
      );
    }

    // Обновление заказа
    const updatedOrder = {
      ...mockLogisticsData[orderIndex],
      ...body,
      id,
    };

    mockLogisticsData[orderIndex] = updatedOrder;

    return NextResponse.json({ data: updatedOrder });
  } catch (error) {
    return NextResponse.json(
      { error: 'Внутренняя ошибка сервера' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const orderIndex = mockLogisticsData.findIndex(d => d.id === id);
    
    if (orderIndex === -1) {
      return NextResponse.json(
        { error: 'Заказ не найден' },
        { status: 404 }
      );
    }

    mockLogisticsData.splice(orderIndex, 1);

    return NextResponse.json({ message: 'Заказ удален' });
  } catch (error) {
    return NextResponse.json(
      { error: 'Внутренняя ошибка сервера' },
      { status: 500 }
    );
  }
}

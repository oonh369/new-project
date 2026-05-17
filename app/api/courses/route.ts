import { NextRequest, NextResponse } from 'next/server';
import { Course } from '@/shared/types';

// Mock data - временные данные, будут заменены на базу данных
const mockCourses: Course[] = [
  {
    id: 1,
    title: "Основы продаж на Wildberries",
    description: "Изучите базовые принципы продаж на одной из крупнейших маркетплейсов России",
    level: "beginner",
    durationHours: 8,
    thumbnailUrl: "/images/courses/wb-basics.jpg",
    isFree: true,
    createdAt: new Date("2024-01-15"),
  },
  {
    id: 2,
    title: "Продвинутые стратегии продаж",
    description: "Углубленное изучение маркетплейса и оптимизация продаж",
    level: "advanced",
    durationHours: 12,
    thumbnailUrl: "/images/courses/wb-advanced.jpg",
    isFree: false,
    createdAt: new Date("2024-02-01"),
  },
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (id) {
      const course = mockCourses.find(c => c.id === parseInt(id));
      if (!course) {
        return NextResponse.json(
          { error: 'Курс не найден' },
          { status: 404 }
        );
      }
      return NextResponse.json({ data: course });
    }

    return NextResponse.json({ data: mockCourses });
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
    const { title, description, level, durationHours, isFree } = body;
    
    if (!title) {
      return NextResponse.json(
        { error: 'Название курса обязательно' },
        { status: 400 }
      );
    }

    // Создание нового курса (временно в памяти)
    const newCourse: Course = {
      id: Math.max(...mockCourses.map(c => c.id)) + 1,
      title,
      description,
      level,
      durationHours,
      isFree: isFree || false,
      createdAt: new Date(),
    };

    mockCourses.push(newCourse);

    return NextResponse.json({ data: newCourse }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Внутренняя ошибка сервера' },
      { status: 500 }
    );
  }
}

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

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const courseId = parseInt(id);
    const course = mockCourses.find(c => c.id === courseId);

    if (!course) {
      return NextResponse.json(
        { error: 'Курс не найден' },
        { status: 404 }
      );
    }

    return NextResponse.json({ data: course });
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
    const courseId = parseInt(id);
    const body = await request.json();
    
    const courseIndex = mockCourses.findIndex(c => c.id === courseId);
    
    if (courseIndex === -1) {
      return NextResponse.json(
        { error: 'Курс не найден' },
        { status: 404 }
      );
    }

    // Обновление курса
    const updatedCourse = {
      ...mockCourses[courseIndex],
      ...body,
      id: courseId,
    };

    mockCourses[courseIndex] = updatedCourse;

    return NextResponse.json({ data: updatedCourse });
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
    const courseId = parseInt(id);
    const courseIndex = mockCourses.findIndex(c => c.id === courseId);
    
    if (courseIndex === -1) {
      return NextResponse.json(
        { error: 'Курс не найден' },
        { status: 404 }
      );
    }

    mockCourses.splice(courseIndex, 1);

    return NextResponse.json({ message: 'Курс удален' });
  } catch (error) {
    return NextResponse.json(
      { error: 'Внутренняя ошибка сервера' },
      { status: 500 }
    );
  }
}

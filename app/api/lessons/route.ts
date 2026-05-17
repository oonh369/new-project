import { NextRequest, NextResponse } from 'next/server';
import { Lesson } from '@/shared/types';

// Mock data - временные данные, будут заменены на базу данных
const mockLessons: Lesson[] = [
  {
    id: 1,
    courseId: 1,
    title: "Введение в Wildberries",
    content: "Обзор платформы и ее возможностей",
    videoUrl: "https://example.com/video1",
    order: 1,
    durationMinutes: 45,
    createdAt: new Date("2024-01-15"),
  },
  {
    id: 2,
    courseId: 1,
    title: "Регистрация и настройка профиля",
    content: "Пошаговая инструкция по регистрации",
    videoUrl: "https://example.com/video2",
    order: 2,
    durationMinutes: 30,
    createdAt: new Date("2024-01-16"),
  },
  {
    id: 3,
    courseId: 1,
    title: "Создание первой карточки товара",
    content: "Как правильно оформить товар",
    videoUrl: "https://example.com/video3",
    order: 3,
    durationMinutes: 60,
    createdAt: new Date("2024-01-17"),
  },
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const courseId = searchParams.get('courseId');
    const id = searchParams.get('id');

    if (id) {
      const lesson = mockLessons.find(l => l.id === parseInt(id));
      if (!lesson) {
        return NextResponse.json(
          { error: 'Урок не найден' },
          { status: 404 }
        );
      }
      return NextResponse.json({ data: lesson });
    }

    let filteredLessons = mockLessons;
    
    if (courseId) {
      filteredLessons = mockLessons.filter(l => l.courseId === parseInt(courseId));
    }

    return NextResponse.json({ data: filteredLessons });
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
    const { courseId, title, content, videoUrl, order, durationMinutes } = body;
    
    if (!courseId || !title) {
      return NextResponse.json(
        { error: 'ID курса и название урока обязательны' },
        { status: 400 }
      );
    }

    // Создание нового урока (временно в памяти)
    const newLesson: Lesson = {
      id: Math.max(...mockLessons.map(l => l.id)) + 1,
      courseId: parseInt(courseId),
      title,
      content,
      videoUrl,
      order: order || mockLessons.filter(l => l.courseId === parseInt(courseId)).length + 1,
      durationMinutes,
      createdAt: new Date(),
    };

    mockLessons.push(newLesson);

    return NextResponse.json({ data: newLesson }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Внутренняя ошибка сервера' },
      { status: 500 }
    );
  }
}

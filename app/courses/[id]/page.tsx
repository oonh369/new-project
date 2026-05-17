import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/components/ui';
import { Button } from '@/shared/components/ui';
import { Course, Lesson, Module } from '@/shared/types';
import { formatDuration } from '@/shared/utils';

const mockCourse: Course = {
  id: 1,
  title: "Основы продаж на Wildberries",
  description: "Изучите базовые принципы продаж на Wildberries",
  level: "beginner",
  durationHours: 8,
  thumbnailUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=200&fit=crop",
  isFree: true,
  createdAt: new Date("2024-01-15"),
};

const mockModules: Module[] = [
  {
    id: 1,
    title: "Модуль 1: Основы Wildberries",
    description: "Знакомство с платформой",
    lessons: [
      {
        id: 1,
        courseId: 1,
        title: "Введение в Wildberries",
        content: "Обзор платформы",
        videoUrl: "https://www.youtube.com/watch?v=wb_intro",
        order: 1,
        durationMinutes: 45,
        isCompleted: true,
        createdAt: new Date("2024-01-15"),
      },
      {
        id: 2,
        courseId: 1,
        title: "Регистрация",
        content: "Пошаговая регистрация",
        videoUrl: "https://www.youtube.com/watch?v=wb_register",
        order: 2,
        durationMinutes: 30,
        isCompleted: true,
        createdAt: new Date("2024-01-16"),
      },
    ]
  }
];

export default async function CoursePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const courseId = parseInt(id);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        {/* Изображение курса */}
        <div className="aspect-video bg-gray-200 rounded-lg mb-6 overflow-hidden">
          <img 
            src={mockCourse.thumbnailUrl}
            alt={mockCourse.title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
        
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{mockCourse.title}</h1>
        <p className="text-gray-600 text-lg">{mockCourse.description}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Модули курса</h2>
          
          {mockModules.map((module) => (
            <Card key={module.id} className="mb-6">
              <CardHeader>
                {/* Добавляем изображение модуля */}
                <div className="aspect-video bg-gray-200 rounded-md mb-4 overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1554224154-260325c05891?w=400&h=200&fit=crop"
                    alt={module.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardTitle>{module.title}</CardTitle>
                <CardDescription>{module.description}</CardDescription>
              </CardHeader>
              <CardContent>
                {module.lessons.map((lesson: Lesson) => (
                  <div key={lesson.id} className="flex items-center justify-between p-4 border-b">
                    <div>
                      <h4 className="font-medium">{lesson.title}</h4>
                      <p className="text-sm text-gray-500">{lesson.content}</p>
                    </div>
                    <Button size="sm">
                      {lesson.isCompleted ? 'Пройдено' : 'Смотреть'}
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Прогресс</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">50%</div>
                <p className="text-sm text-gray-600">1 из 2 уроков пройдено</p>
              </div>
              <Button className="w-full mt-4">Продолжить обучение</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

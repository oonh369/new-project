import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/components/ui';
import { Button } from '@/shared/components/ui';
import { Course, Lesson, Module } from '@/shared/types';
import { formatDuration } from '@/shared/utils';

// Mock data - будет заменено на реальные данные из API
const mockCourse: Course = {
  id: 1,
  title: "Основы продаж на Wildberries",
  description: "Изучите базовые принципы продаж на одной из крупнейших маркетплейсов России.",
  level: "beginner",
  durationHours: 8,
  thumbnailUrl: "/images/courses/wb-basics.jpg",
  isFree: true,
  createdAt: new Date("2024-01-15"),
};

const mockModules: Module[] = [
  {
    id: 1,
    title: "Модуль 1: Основы Wildberries",
    description: "Знакомство с платформой и базовые принципы работы",
    lessons: [
      {
        id: 1,
        courseId: 1,
        title: "Введение в Wildberries",
        content: "Обзор платформы и ее возможностей",
        videoUrl: "https://www.youtube.com/watch?v=wb_intro",
        order: 1,
        durationMinutes: 45,
        isCompleted: true,
        createdAt: new Date("2024-01-15"),
      },
      {
        id: 2,
        courseId: 1,
        title: "Регистрация и настройка профиля",
        content: "Пошаговая инструкция по регистрации",
        videoUrl: "https://www.youtube.com/watch?v=wb_register",
        order: 2,
        durationMinutes: 30,
        isCompleted: true,
        createdAt: new Date("2024-01-16"),
      },
      {
        id: 3,
        courseId: 1,
        title: "Создание первой карточки товара",
        content: "Как правильно оформить товар",
        videoUrl: "https://www.youtube.com/watch?v=wb_card",
        order: 3,
        durationMinutes: 60,
        isCompleted: false,
        createdAt: new Date("2024-01-17"),
      },
    ]
  },
  {
    id: 2,
    title: "Модуль 2: Работа с товарами",
    description: "Глубокое погружение в работу с карточками товаров",
    lessons: [
      {
        id: 4,
        courseId: 1,
        title: "Поиск и анализ ниш",
        content: "Как найти прибыльные ниши на Wildberries",
        videoUrl: "https://www.youtube.com/watch?v=wb_niches",
        order: 4,
        durationMinutes: 90,
        isCompleted: false,
        createdAt: new Date("2024-01-18"),
      },
      {
        id: 5,
        courseId: 1,
        title: "Оптимизация карточек товаров",
        content: "Улучшение конверсии карточек",
        videoUrl: "https://www.youtube.com/watch?v=wb_optimize",
        order: 5,
        durationMinutes: 75,
        isCompleted: false,
        createdAt: new Date("2024-01-19"),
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
        <div className="aspect-video bg-gray-200 rounded-lg mb-6 flex items-center justify-center">
          <span className="text-gray-400">Видео курса</span>
        </div>
        
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{mockCourse.title}</h1>
            <p className="text-gray-600 text-lg">{mockCourse.description}</p>
          </div>
          <div className="text-right">
            <span className="px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
              {mockCourse.isFree ? 'Бесплатный' : 'Платный'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4 text-sm text-gray-500">
          <span>Уровень: {mockCourse.level}</span>
          <span>•</span>
          <span>{mockCourse.durationHours} часов</span>
          <span>•</span>
          <span>{mockModules.reduce((acc, module) => acc + module.lessons.length, 0)} уроков</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Модули курса</h2>
          
          <div className="space-y-6">
            {mockModules.map((module) => (
              <Card key={module.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-brand-gradient text-white rounded-full flex items-center justify-center font-bold">
                      {module.id}
                    </div>
                    {module.title}
                  </CardTitle>
                  <CardDescription>{module.description}</CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {module.lessons.map((lesson: Lesson) => (
                      <div key={lesson.id} className="flex items-center justify-between p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                        <div className="flex items-center gap-4">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                            lesson.isCompleted 
                              ? 'bg-green-100 text-green-600' 
                              : 'bg-gray-200 text-gray-600'
                          }`}>
                            {lesson.isCompleted ? '✓' : lesson.order}
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-900">{lesson.title}</h4>
                            <p className="text-sm text-gray-500">{lesson.content}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-sm text-gray-500">
                            {formatDuration(lesson.durationMinutes ?? 0)}
                          </span>
                          <Button 
                            size="sm" 
                            variant={lesson.isCompleted ? "secondary" : "outline"}
                            className={lesson.isCompleted ? "cursor-not-allowed" : ""}
                          >
                            {lesson.isCompleted ? 'Пройдено' : 'Смотреть'}
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Прогресс обучения</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center space-y-4">
                <div className="text-3xl font-bold text-brand-600">50%</div>
                <p className="text-sm text-gray-600">2 из 5 уроков пройдено</p>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="h-2 rounded-full bg-brand-gradient" style={{ width: '50%' }} />
                </div>
              </div>
              
              <Button className="w-full mt-6" size="lg">
                {mockCourse.isFree ? 'Продолжить обучение' : 'Купить курс'}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

'use client';

import { Module } from '@/shared/types';

interface ProgressMapProps {
  modules: Module[];
}

export default function ProgressMap({ modules }: ProgressMapProps) {
  const totalLessons = modules.reduce((acc, module) => acc + module.lessons.length, 0);
  const completedLessons = modules.reduce((acc, module) => 
    acc + module.lessons.filter(lesson => lesson.isCompleted).length, 0
  );
  const overallProgress = Math.round((completedLessons / totalLessons) * 100);

  return (
    <div className="space-y-6">
      {/* Общий прогресс */}
      <div className="text-center">
        <div className="relative w-32 h-32 mx-auto mb-4">
          <div className="w-full h-full rounded-full border-8 border-gray-200 flex items-center justify-center bg-white shadow-lg">
            <div className="text-2xl font-bold text-gray-900">{overallProgress}%</div>
          </div>
        </div>
        <p className="text-sm text-gray-600">Общий прогресс курса</p>
      </div>

      {/* Прогресс по модулям */}
      <div className="space-y-4">
        <h4 className="font-semibold text-gray-900">Прогресс по модулям:</h4>
        {modules.map((module) => {
          const moduleCompletedLessons = module.lessons.filter(l => l.isCompleted).length;
          const moduleTotalLessons = module.lessons.length;
          const moduleProgress = Math.round((moduleCompletedLessons / moduleTotalLessons) * 100);
          
          return (
            <div key={module.id} className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-medium">{module.title.split(':')[1]}</span>
                <span className="text-gray-600">{moduleCompletedLessons}/{moduleTotalLessons}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-500 ${
                    moduleProgress === 0 ? 'bg-gray-300' : 'bg-brand-gradient'
                  }`}
                  style={{ width: `${moduleProgress}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Статистика */}
      <div className="pt-4 border-t">
        <div className="grid grid-cols-2 gap-4 text-center">
          <div className="p-4 bg-green-50 rounded-xl">
            <div className="text-2xl font-bold text-green-600">{completedLessons}</div>
            <div className="text-sm text-gray-600">Пройдено уроков</div>
          </div>
          <div className="p-4 bg-blue-50 rounded-xl">
            <div className="text-2xl font-bold text-blue-600">{totalLessons - completedLessons}</div>
            <div className="text-sm text-gray-600">Осталось уроков</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Shared utility functions
import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const cn = (...inputs: ClassValue[]) => {
  return twMerge(clsx(inputs));
};

export const formatDate = (date: Date | string): string => {
  const d = new Date(date);
  return d.toLocaleDateString('ru-RU');
};

export const formatDuration = (minutes: number): string => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return hours > 0 ? `${hours}ч ${mins}м` : `${mins}м`;
};

export const formatWeight = (weight: number): string => {
  return `${weight} кг`;
};

export const getCourseLevelText = (level?: string): string => {
  switch (level) {
    case 'beginner':
      return 'Начальный';
    case 'intermediate':
      return 'Средний';
    case 'advanced':
      return 'Продвинутый';
    default:
      return 'Не указан';
  }
};

export const getStatusColor = (status: string): string => {
  switch (status.toLowerCase()) {
    case 'completed':
    case 'завершено':
      return 'text-green-600';
    case 'in_progress':
    case 'в процессе':
      return 'text-blue-600';
    case 'pending':
    case 'ожидание':
      return 'text-yellow-600';
    case 'cancelled':
    case 'отменено':
      return 'text-red-600';
    default:
      return 'text-gray-600';
  }
};

export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
};

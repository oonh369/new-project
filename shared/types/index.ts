// Shared TypeScript types for the unified platform

export interface User {
  id: string;
  email: string;
  name?: string;
  createdAt: Date;
}

export interface Course {
  id: number;
  title: string;
  description?: string;
  level?: 'beginner' | 'intermediate' | 'advanced';
  durationHours?: number;
  thumbnailUrl?: string;
  isFree: boolean;
  createdAt: Date;
}

export interface Lesson {
  id: number;
  courseId: number;
  title: string;
  content: string;
  videoUrl?: string;
  order: number;
  durationMinutes?: number;
  isCompleted?: boolean;
  createdAt: Date;
}

export interface Module {
  id: number;
  title: string;
  description: string;
  lessons: Lesson[];
}

export interface Progress {
  id: number;
  userId: string;
  lessonId: number;
  completed: boolean;
  completedAt?: Date;
}

export interface LogisticsData {
  id: string;
  userId: string;
  cargoType: string;
  weight: number;
  destination: string;
  status: string;
  trackingId?: string;
  createdAt: Date;
}

export interface ApiResponse<T = any> {
  data?: T;
  error?: string;
  message?: string;
}

// Application constants

export const API_ENDPOINTS = {
  COURSES: '/api/courses',
  LESSONS: '/api/lessons',
  PROGRESS: '/api/progress',
  LOGISTICS: '/api/logistics',
  AUTH: '/api/auth',
} as const;

export const COURSE_LEVELS = {
  BEGINNER: 'beginner',
  INTERMEDIATE: 'intermediate',
  ADVANCED: 'advanced',
} as const;

export const LOGISTICS_STATUSES = {
  PENDING: 'pending',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
} as const;

export const ROUTES = {
  HOME: '/',
  DASHBOARD: '/dashboard',
  LOGISTICS: '/logistics',
  COURSES: '/courses',
  COURSE_DETAIL: '/courses/[id]',
  LESSON: '/lesson/[id]',
  LOGIN: '/login',
  REGISTER: '/register',
} as const;


export enum View {
  NEW_COURSE = 'NEW_COURSE',
  MY_COURSES = 'MY_COURSES',
  SETTINGS = 'SETTINGS',
}

export interface UserProfile {
  uid: string;
  email: string | null;
  name: string | null;
  avatarUrl: string | null;
  role?: string;
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
  active?: boolean;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnailUrl?: string;
  status: 'draft' | 'published';
  createdAt: any; // Firestore Timestamp
  userId: string;
  duration?: string;
  modulesCount?: number;
  category?: string;
}

// Phase 2: Generation Types

export type DifficultyLevel = 'Beginner' | 'Expert' | 'Advanced';
export type CourseDuration = '30 min' | '60 min' | '120 min';
export type Region = 'Bahrain' | 'KSA' | 'Global';
export type Language = 'Arabic White Dialect' | 'English' | 'Spanish';

export interface CourseFormData {
  topic: string;
  jobTitle: string;
  industry: string;
  websiteUrl: string;
  objective: string;
  difficulty: DifficultyLevel;
  duration: CourseDuration;
  language: Language;
  region: Region;
}

export type LessonType = 'Video' | 'Podcast' | 'Interactive Article' | 'Quiz' | 'Exam';

export interface Lesson {
  id: string; // Added for React keys and editing
  lesson_title: string;
  description?: string; // Added for editor context
  type: LessonType;
  duration_approx: string;
  isLocked?: boolean; // For Quizzes and Exams that cannot be deleted
}

export interface Module {
  id: string; // Added for React keys
  module_title: string;
  lessons: Lesson[];
}

export interface CourseStructure {
  course_title: string;
  modules: Module[];
}

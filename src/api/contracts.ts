import type { Post, Project, Tutorial } from '@/types';

/** Proyecciones que devuelve la API: el listado no viaja con el cuerpo completo. */

export type ProjectListItem = Omit<Project, 'body'>;
export type ProjectDetail = Project;

export type TutorialListItem = Omit<Tutorial, 'body'>;
export interface TutorialDetail extends TutorialListItem {
  /** Cuerpo en markdown (recortado si el tutorial es premium y el plan no alcanza). */
  body: string;
  /** true si el contenido completo requiere un plan superior. */
  locked: boolean;
  requiredPlan?: 'free' | 'pro' | 'team';
}

export type PostListItem = Omit<Post, 'body'>;
export type PostDetail = Post;

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface NewsletterPayload {
  email: string;
}

export interface QueryParams {
  q?: string;
  tag?: string;
  level?: string;
  platform?: string;
  featured?: boolean;
  page?: number;
  pageSize?: number;
  sort?: 'recent' | 'popular' | 'az';
}

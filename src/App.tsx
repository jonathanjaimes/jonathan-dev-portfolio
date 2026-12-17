import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { Layout } from '@/components/layout/Layout';
import { LocaleProvider } from '@/features/i18n/LocaleContext';
import { AboutPage } from '@/pages/AboutPage';
import { BlogPage } from '@/pages/BlogPage';
import { ContactPage } from '@/pages/ContactPage';
import { HomePage } from '@/pages/HomePage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { PostDetailPage } from '@/pages/PostDetailPage';
import { ProjectDetailPage } from '@/pages/ProjectDetailPage';
import { ProjectsPage } from '@/pages/ProjectsPage';
import { TutorialDetailPage } from '@/pages/TutorialDetailPage';
import { TutorialsPage } from '@/pages/TutorialsPage';

export function App() {
  return (
    <ErrorBoundary>
      <LocaleProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="proyectos" element={<ProjectsPage />} />
              <Route path="proyectos/:slug" element={<ProjectDetailPage />} />
              <Route path="tutoriales" element={<TutorialsPage />} />
              <Route path="tutoriales/:slug" element={<TutorialDetailPage />} />
              <Route path="blog" element={<BlogPage />} />
              <Route path="blog/:slug" element={<PostDetailPage />} />
              <Route path="sobre-mi" element={<AboutPage />} />
              <Route path="contacto" element={<ContactPage />} />

              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </LocaleProvider>
    </ErrorBoundary>
  );
}

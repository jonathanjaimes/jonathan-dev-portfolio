import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { Layout } from '@/components/layout/Layout';
import { AuthProvider } from '@/features/auth/AuthProvider';
import { ProtectedRoute } from '@/features/auth/ProtectedRoute';
import { LocaleProvider } from '@/features/i18n/LocaleContext';
import { AboutPage } from '@/pages/AboutPage';
import { BlogPage } from '@/pages/BlogPage';
import { ContactPage } from '@/pages/ContactPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { HomePage } from '@/pages/HomePage';
import { LoginPage } from '@/pages/LoginPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { PostDetailPage } from '@/pages/PostDetailPage';
import { PricingPage } from '@/pages/PricingPage';
import { ProjectDetailPage } from '@/pages/ProjectDetailPage';
import { ProjectsPage } from '@/pages/ProjectsPage';
import { RegisterPage } from '@/pages/RegisterPage';
import { TutorialDetailPage } from '@/pages/TutorialDetailPage';
import { TutorialsPage } from '@/pages/TutorialsPage';

export function App() {
  return (
    <ErrorBoundary>
      <LocaleProvider>
        <BrowserRouter>
          <AuthProvider>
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
              <Route path="precios" element={<PricingPage />} />
              <Route path="contacto" element={<ContactPage />} />
              <Route path="login" element={<LoginPage />} />
              <Route path="registro" element={<RegisterPage />} />

              {/* Rutas privadas del área de suscriptores */}
              <Route element={<ProtectedRoute />}>
                <Route path="dashboard" element={<DashboardPage />} />
              </Route>

              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
          </AuthProvider>
        </BrowserRouter>
      </LocaleProvider>
    </ErrorBoundary>
  );
}

import { Link } from 'react-router-dom';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export function NotFoundPage() {
  useDocumentTitle('Página no encontrada');

  return (
    <div className="shell flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-mono text-6xl font-bold text-react-400">404</p>
      <h1 className="mt-6 text-2xl sm:text-3xl">Esta pantalla no existe</h1>
      <p className="mt-3 max-w-md text-sm leading-7 text-mist-400">
        Puede que el enlace esté roto o que hayas llegado por una ruta antigua. Desde aquí tienes
        varios caminos de vuelta.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/" className="btn-primary">
          Volver al inicio
        </Link>
        <Link to="/proyectos" className="btn-ghost">
          Ver proyectos
        </Link>
        <Link to="/blog" className="btn-subtle">
          Leer el blog
        </Link>
      </div>
    </div>
  );
}

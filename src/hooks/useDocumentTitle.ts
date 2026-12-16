import { useEffect } from 'react';

const BASE_TITLE = 'Jonathan Jaimes — Senior Frontend & React Native Developer';

/** Mantiene el título del documento sincronizado con la ruta actual. */
export function useDocumentTitle(title?: string): void {
  useEffect(() => {
    document.title = title ? `${title} · Jonathan Jaimes` : BASE_TITLE;
    return () => {
      document.title = BASE_TITLE;
    };
  }, [title]);
}

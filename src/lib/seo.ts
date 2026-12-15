import { useEffect } from 'react';

export function usePageMeta(title: string | null, description?: string) {
  useEffect(() => {
    const base = 'URMPL — United Raw Material Pte. Ltd.';
    document.title = title ? `${title} | ${base}` : `${base} | International Trading & Indenting`;
    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'description');
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', description);
    }
  }, [title, description]);
}

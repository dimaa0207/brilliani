import { useEffect } from 'react';

// Sets a per-page <title> so each route is distinct for SEO (audit fix S1).
export default function useTitle(title) {
  useEffect(() => {
    const base = 'BRILLANI';
    document.title = title ? `${title} — ${base}` : `${base} — Жіночий одяг`;
  }, [title]);
}

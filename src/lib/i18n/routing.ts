// Pure URL/language rules. No imports, so `node --test` can load it directly.
type Locale = 'es-ES' | 'en-US';

export function localeFromPath(pathname: string): Locale | null {
  const segment = pathname.split('/')[1];
  if (segment === 'es') return 'es-ES';
  if (segment === 'en') return 'en-US';
  return null;
}

// Where `/` sends a visitor: saved choice, then the browser's preferred es/en, then Spanish.
export function rootTarget(cookieHeader: string | null, acceptLanguage: string | null): '/es' | '/en' {
  const saved = cookieHeader?.match(/(?:^|;)\s*locale=(es-ES|en-US)\s*(?:;|$)/)?.[1];
  if (saved) return saved === 'en-US' ? '/en' : '/es';

  const preferred = (acceptLanguage ?? '')
    .split(',')
    .map((entry) => {
      const [tag, ...params] = entry.trim().toLowerCase().split(';');
      const q = params.map((p) => p.trim()).find((p) => p.startsWith('q='));
      return { language: tag.split('-')[0], q: q ? Number(q.slice(2)) || 0 : 1 };
    })
    .filter((e) => (e.language === 'es' || e.language === 'en') && e.q > 0)
    .sort((a, b) => b.q - a.q)[0];

  return preferred?.language === 'en' ? '/en' : '/es';
}

// Old locale-prefixed URLs (/es-ES, /en-US/...) and their current equivalent.
export function legacyTarget(pathname: string): string | null {
  const match = pathname.match(/^\/(es-ES|en-US)(\/.*)?$/);
  if (!match) return null;
  return `/${match[1].slice(0, 2)}${match[2] ?? ''}`;
}

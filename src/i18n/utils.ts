import { ui, defaultLang } from './ui';

export function getLangFromUrl(url?: URL | null) {
  // Be defensive: Astro.url can be undefined in some render contexts.
  if (!url || !url.pathname) return defaultLang;

  // Split path and take first non-empty segment as potential lang (e.g. '/fi/...')
  const parts = url.pathname.split('/').filter(Boolean);
  const lang = parts.length > 0 ? parts[0] : defaultLang;

  if (lang in ui) return lang as keyof typeof ui;
  return defaultLang;
}

export function useTranslations(lang: keyof typeof ui) {
  return function t(key: keyof (typeof ui)[typeof defaultLang] | string | undefined) {
    if (!key) return '';
    const langPack = (ui as any)[lang] || (ui as any)[defaultLang];
    const fallbackPack = (ui as any)[defaultLang];
    // Try lang pack first, then fallback, else empty string
    return (
      (langPack && langPack[key as keyof typeof langPack]) ??
      (fallbackPack && fallbackPack[key as keyof typeof fallbackPack]) ??
      ''
    );
  };
}

export function getLocalizedPath(path: string, lang: string) {
  // Normalize path
  if (!path) path = '/';
  if (!path.startsWith('/')) path = '/' + path;

  // Remove any existing language prefix (e.g. '/fi', '/sv') to avoid duplicating it
  const parts = path.split('/').filter(Boolean);
  if (parts.length > 0 && parts[0] in ui) {
    parts.shift();
  }
  const cleaned = '/' + parts.join('/');

  if (lang === defaultLang) return cleaned === '/' ? '/' : cleaned;
  return cleaned === '/' ? `/${lang}` : `/${lang}${cleaned}`;
}

export function getAlternateLanguages(currentPath: string, currentLang: string) {
  // Use getLocalizedPath to ensure we don't duplicate language segments
  return Object.keys(ui).map(lang => ({
    lang,
    href: getLocalizedPath(currentPath, lang),
    label:
      (ui[lang as keyof typeof ui] as any)['lang.name'] || ui[lang as keyof typeof ui]['nav.home'],
  }));
}

import { ui, defaultLang } from './ui';

export function getLangFromUrl(url: URL) {
  const [, lang] = url.pathname.split('/');
  if (lang in ui) return lang as keyof typeof ui;
  return defaultLang;
}

export function useTranslations(lang: keyof typeof ui) {
  return function t(key: keyof typeof ui[typeof defaultLang]) {
    return ui[lang][key] || ui[defaultLang][key];
  }
}

export function getLocalizedPath(path: string, lang: string) {
  if (lang === defaultLang) return path;
  return `/${lang}${path}`;
}

export function getAlternateLanguages(currentPath: string, currentLang: string) {
  const basePath = currentLang === defaultLang 
    ? currentPath 
    : currentPath.replace(`/${currentLang}`, '');
  
  return Object.keys(ui).map(lang => ({
    lang,
    href: lang === defaultLang ? basePath : `/${lang}${basePath}`,
    label: ui[lang as keyof typeof ui]['nav.home'] // Using a common key for language name
  }));
}

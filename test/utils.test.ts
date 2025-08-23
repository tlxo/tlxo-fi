import { describe, it, expect } from 'vitest';
import { getLocalizedPath, getAlternateLanguages } from '../src/i18n/utils';

describe('getLocalizedPath', () => {
  it('returns root for default lang', () => {
    expect(getLocalizedPath('/', 'en')).toBe('/');
  });

  it('adds lang prefix for nested paths', () => {
    expect(getLocalizedPath('/portfolio', 'fi')).toBe('/fi/portfolio');
  });

  it('does not duplicate lang prefix if already present', () => {
    expect(getLocalizedPath('/fi/portfolio', 'fi')).toBe('/fi/portfolio');
    expect(getLocalizedPath('/sv/blog', 'sv')).toBe('/sv/blog');
  });

  it('switches lang prefix from one to another', () => {
    expect(getLocalizedPath('/fi/portfolio', 'sv')).toBe('/sv/portfolio');
  });

  it('handles missing leading slash', () => {
    expect(getLocalizedPath('portfolio', 'fi')).toBe('/fi/portfolio');
  });

  it('removes trailing slashes', () => {
    expect(getLocalizedPath('/portfolio/', 'sv')).toBe('/sv/portfolio');
  });

  it('preserves query strings and hashes', () => {
    expect(getLocalizedPath('/blog?ref=home', 'fi')).toBe('/fi/blog?ref=home');
    expect(getLocalizedPath('/blog#top', 'sv')).toBe('/sv/blog#top');
  });

  it('handles root path switching', () => {
    expect(getLocalizedPath('/', 'fi')).toBe('/fi');
    expect(getLocalizedPath('/fi', 'en')).toBe('/');
    expect(getLocalizedPath('/fi/', 'sv')).toBe('/sv');
  });
});

describe('getAlternateLanguages', () => {
  it('returns alternate languages with correct hrefs', () => {
    const alternates = getAlternateLanguages('/portfolio', 'en');
    const hrefs = alternates.map(a => a.href).sort();
    expect(hrefs).toContain('/portfolio');
    expect(hrefs).toContain('/fi/portfolio');
    expect(hrefs).toContain('/sv/portfolio');
  });
});

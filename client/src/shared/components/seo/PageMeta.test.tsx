import { render } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { PrivatePageMeta } from './PrivatePageMeta';
import { PublicPageMeta } from './PublicPageMeta';

const metaContent = (selector: string) =>
  document.head.querySelector(selector)?.getAttribute('content');

describe('page meta', () => {
  test('a public page puts the store name first and can be indexed', () => {
    render(<PublicPageMeta title="Guitarras" description="Todas elas." path="/instrumentos" />);

    expect(document.title).toBe('SilverHand · Guitarras');
    expect(metaContent('meta[property="og:title"]')).toBe('SilverHand · Guitarras');
    expect(metaContent('meta[property="og:image"]')).toMatch(/^http.+\/og-image\.jpg$/);
    expect(metaContent('meta[name="robots"]')).toBeUndefined();
  });

  test('a private page names its section and stays out of search engines', () => {
    render(<PrivatePageMeta title="Pedidos" section="Painel" />);

    expect(document.title).toBe('SilverHand Painel · Pedidos');
    expect(metaContent('meta[name="robots"]')).toBe('noindex');
  });

  test('replaces the static tags of index.html', () => {
    document.head.innerHTML =
      '<title data-static-meta>Estático</title><meta name="description" content="Estática" data-static-meta />';

    render(<PublicPageMeta title="Guitarras" description="Todas elas." path="/instrumentos" />);

    expect(document.head.querySelectorAll('title')).toHaveLength(1);
    expect(document.head.querySelectorAll('meta[name="description"]')).toHaveLength(1);
    expect(metaContent('meta[name="description"]')).toBe('Todas elas.');
  });
});

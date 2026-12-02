import { describe, expect, it } from 'vitest';
import { getSafeExternalHref, getSafeImageSrc, isSafeInternalPath } from './url';

describe('url security helpers', () => {
  it('allows only safe internal paths', () => {
    expect(isSafeInternalPath('/pricing')).toBe(true);
    expect(isSafeInternalPath('//evil.com')).toBe(false);
  });

  it('blocks unsafe image hosts', () => {
    expect(
      getSafeImageSrc('https://evil.example/x.png', 'https://picsum.photos/seed/x/10/10'),
    ).toBe('https://picsum.photos/seed/x/10/10');
    expect(
      getSafeImageSrc('https://picsum.photos/seed/ok/10/10', 'https://picsum.photos/seed/x/10/10'),
    ).toContain('picsum.photos');
  });

  it('blocks unsafe external hrefs', () => {
    expect(getSafeExternalHref('javascript:alert(1)')).toBeNull();
    expect(getSafeExternalHref('https://www.instagram.com/arena')).toContain('instagram.com');
    expect(getSafeExternalHref('https://maps.app.goo.gl/dBNs3dCLAmXDdsjf7')).toContain(
      'maps.app.goo.gl',
    );
    expect(getSafeExternalHref('https://wa.me/923354570812')).toContain('wa.me');
  });
});

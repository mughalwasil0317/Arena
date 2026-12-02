import { describe, expect, it } from 'vitest';
import { escapeHtml, sanitizeHtml, sanitizeText } from './sanitize';

describe('sanitizeHtml', () => {
  it('removes script tags', () => {
    const dirty = '<img src=x onerror=alert(1) /><script>alert(1)</script><b>ok</b>';
    const clean = sanitizeHtml(dirty);
    expect(clean).not.toContain('script');
    expect(clean).not.toContain('onerror');
    expect(clean).toContain('<b>ok</b>');
  });
});

describe('sanitizeText', () => {
  it('strips all html tags', () => {
    expect(sanitizeText('<b>Arena</b>')).toBe('Arena');
  });
});

describe('escapeHtml', () => {
  it('escapes dangerous characters', () => {
    expect(escapeHtml(`<a href="x">'`)).toBe('&lt;a href=&quot;x&quot;&gt;&#39;');
  });
});

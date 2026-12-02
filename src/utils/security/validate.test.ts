import { describe, expect, it } from 'vitest';
import {
  clampString,
  isSafeHttpsUrl,
  isStrongPassword,
  isValidEmail,
  stripControlChars,
} from './validate';

describe('isValidEmail', () => {
  it('accepts valid emails', () => {
    expect(isValidEmail('user@arena.dev')).toBe(true);
  });

  it('rejects invalid emails', () => {
    expect(isValidEmail('not-an-email')).toBe(false);
  });
});

describe('isSafeHttpsUrl', () => {
  it('allows https urls only', () => {
    expect(isSafeHttpsUrl('https://api.arena.dev/v1')).toBe(true);
    expect(isSafeHttpsUrl('http://api.arena.dev/v1')).toBe(false);
    expect(isSafeHttpsUrl('javascript:alert(1)')).toBe(false);
  });
});

describe('password and string helpers', () => {
  it('validates strong passwords', () => {
    expect(isStrongPassword('Weak')).toBe(false);
    expect(isStrongPassword('Str0ng!Passw0rd')).toBe(true);
  });

  it('clamps and strips control characters', () => {
    expect(stripControlChars('a\u0000b')).toBe('ab');
    expect(clampString('  hello world  ', 5)).toBe('hello');
  });
});

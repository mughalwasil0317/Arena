const ALLOWED_IMAGE_HOSTS = new Set([
  'picsum.photos',
  'images.unsplash.com',
  'placehold.co',
]);

const ALLOWED_EXTERNAL_HOSTS = new Set([
  'instagram.com',
  'www.instagram.com',
  'tiktok.com',
  'www.tiktok.com',
  'facebook.com',
  'www.facebook.com',
  'youtube.com',
  'www.youtube.com',
  'x.com',
  'twitter.com',
  'maps.google.com',
  'www.google.com',
  'maps.app.goo.gl',
  'wa.me',
  'api.whatsapp.com',
]);

export function isSafeInternalPath(path: string): boolean {
  return path.startsWith('/') && !path.startsWith('//') && !path.includes('\\');
}

export function getSafeImageSrc(src: string, fallback: string): string {
  if (src.startsWith('/') && !src.startsWith('//')) return src;
  if (src.startsWith('data:image/')) return src;

  try {
    const url = new URL(src);
    if (url.protocol !== 'https:') return fallback;
    if (!ALLOWED_IMAGE_HOSTS.has(url.hostname)) return fallback;
    return url.toString();
  } catch {
    return fallback;
  }
}

export function getSafeExternalHref(href: string): string | null {
  try {
    const url = new URL(href);
    if (url.protocol !== 'https:') return null;
    if (!ALLOWED_EXTERNAL_HOSTS.has(url.hostname)) return null;
    return url.toString();
  } catch {
    return null;
  }
}

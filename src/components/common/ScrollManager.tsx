import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const HEADER_OFFSET_PX = 112;

function scrollToHash(hash: string, behavior: ScrollBehavior = 'smooth') {
  const id = hash.replace(/^#/, '');
  if (!id) {
    window.scrollTo({ top: 0, left: 0, behavior });
    return false;
  }

  const el = document.getElementById(id);
  if (!el) return false;

  const top = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET_PX;
  window.scrollTo({ top: Math.max(0, top), left: 0, behavior });
  return true;
}

/** Nested routes always open at top; hash links land on the target section. */
export function ScrollManager() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      return undefined;
    }

    const behavior: ScrollBehavior = pathname === '/' ? 'smooth' : 'auto';
    let tries = 0;

    const tryScroll = () => {
      const done = scrollToHash(hash, tries === 0 ? behavior : 'auto');
      tries += 1;
      if (!done && tries < 12) {
        window.setTimeout(tryScroll, 50);
      }
    };

    const frame = window.requestAnimationFrame(tryScroll);
    return () => window.cancelAnimationFrame(frame);
  }, [pathname, hash, key]);

  return null;
}

export function scrollToSectionId(sectionId: string, behavior: ScrollBehavior = 'smooth') {
  scrollToHash(`#${sectionId}`, behavior);
}

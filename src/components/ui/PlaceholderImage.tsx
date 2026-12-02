import { useMemo, useState } from 'react';
import { cn } from '@/utils/cn';
import { PLACEHOLDER_IMAGE } from '@/constants';
import { getSafeImageSrc } from '@/utils/security/url';
import { sanitizeText } from '@/utils/security';

export interface PlaceholderImageProps {
  seed?: string;
  src?: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
}

export function PlaceholderImage({
  seed = 'arena51',
  src,
  alt,
  className,
  width = 1200,
  height = 800,
}: PlaceholderImageProps) {
  const generated = `https://picsum.photos/seed/${encodeURIComponent(seed)}/${width}/${height}`;
  const safeSrc = useMemo(
    () => getSafeImageSrc(src ?? generated, PLACEHOLDER_IMAGE),
    [generated, src],
  );
  const [failed, setFailed] = useState(false);
  const safeAlt = sanitizeText(alt);

  return (
    <div className={cn('arena-media-frame relative overflow-hidden bg-arena-panel', className)}>
      {!failed ? (
        <img
          src={safeSrc}
          alt={safeAlt}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="arena-media-theme absolute inset-0 h-full w-full object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <div
          className="flex h-full w-full items-center justify-center bg-gradient-to-br from-arena-panel to-black text-sm uppercase tracking-[0.2em] text-arena-neon/70"
          role="img"
          aria-label={safeAlt}
        >
          Arena 51
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/20" />
    </div>
  );
}

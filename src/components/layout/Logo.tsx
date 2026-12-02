import { cn } from '@/utils/cn';
import { SafeLink } from '@/components/ui';
import { BRAND } from '@/features/landing/data/landingContent';
import { APP_ROUTES, SECTION_IDS } from '@/constants';
import arenaLogoHorizontal from '@/assets/brand/arena-logo-horizontal.png';
import arenaLogoVertical from '@/assets/brand/arena-logo-vertical.png';

interface LogoProps {
  className?: string;
  compact?: boolean;
  /** Horizontal for header/nav; vertical for footer/hero brand blocks */
  variant?: 'horizontal' | 'vertical';
}

export function Logo({
  className,
  compact = false,
  variant = 'horizontal',
}: LogoProps) {
  const isVertical = variant === 'vertical';
  const src = isVertical ? arenaLogoVertical : arenaLogoHorizontal;

  return (
    <SafeLink
      href={`${APP_ROUTES.home}#${SECTION_IDS.home}`}
      className={cn('group inline-flex items-center', className)}
      aria-label={`${BRAND.name} home`}
    >
      <img
        src={src}
        alt={BRAND.name}
        width={isVertical ? 220 : 420}
        height={isVertical ? 144 : 92}
        decoding="async"
        className={cn(
          'arena-logo-img h-auto w-auto select-none object-contain object-left',
          isVertical
            ? compact
              ? 'max-h-16 max-w-[120px] sm:max-h-20'
              : 'max-h-20 max-w-[140px] sm:max-h-24 md:max-h-32 md:max-w-[180px]'
            : compact
              ? 'max-h-9 max-w-[200px] sm:max-h-10 sm:max-w-[230px]'
              : 'max-h-10 max-w-[min(52vw,210px)] sm:max-h-11 sm:max-w-[240px] md:max-h-12 md:max-w-[300px] lg:max-h-14 lg:max-w-[330px]',
        )}
      />
    </SafeLink>
  );
}

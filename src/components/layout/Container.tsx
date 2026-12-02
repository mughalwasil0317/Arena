import type { ElementType, PropsWithChildren } from 'react';
import { cn } from '@/utils/cn';

interface ContainerProps extends PropsWithChildren {
  className?: string;
  as?: ElementType;
}

/** Wide page rail — keeps content near the edges without huge side gaps. */
export function Container({
  children,
  className,
  as: Tag = 'div',
}: ContainerProps) {
  return (
    <Tag
      className={cn(
        'mx-auto w-full max-w-[1680px] px-4 sm:px-5 md:px-8 xl:px-10',
        className,
      )}
    >
      {children}
    </Tag>
  );
}

import type { AnchorHTMLAttributes, PropsWithChildren } from 'react';
import { cn } from '@/utils/cn';
import { getSafeExternalHref, isSafeInternalPath } from '@/utils/security/url';

interface SafeLinkProps
  extends PropsWithChildren,
    Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  href: string;
  external?: boolean;
}

export function SafeLink({
  href,
  external = false,
  children,
  className,
  ...props
}: SafeLinkProps) {
  if (!external) {
    if (!isSafeInternalPath(href) && !href.startsWith('#')) {
      return (
        <span className={cn('cursor-not-allowed opacity-50', className)}>{children}</span>
      );
    }

    return (
      <a href={href} className={className} {...props}>
        {children}
      </a>
    );
  }

  const safeHref = getSafeExternalHref(href);
  if (!safeHref) {
    return (
      <span className={cn('cursor-not-allowed opacity-50', className)}>{children}</span>
    );
  }

  return (
    <a
      href={safeHref}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
      {...props}
    >
      {children}
    </a>
  );
}

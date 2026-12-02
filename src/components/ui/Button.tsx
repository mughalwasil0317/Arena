import type { ButtonHTMLAttributes } from 'react';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/utils/cn';

type ButtonVariant = 'primary' | 'outline' | 'ghost' | 'link';
type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  showArrow?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-arena-neon text-black hover:bg-arena-brand-peach shadow-[0_0_24px_rgba(255,131,41,0.28)]',
  outline:
    'border border-arena-neon/80 bg-transparent text-arena-neon hover:bg-arena-neon/10',
  ghost: 'bg-transparent text-white hover:bg-white/5',
  link: 'bg-transparent px-0 text-arena-neon hover:text-arena-brand-peach',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-xs tracking-[0.14em]',
  md: 'px-5 py-2.5 text-sm tracking-[0.16em]',
  lg: 'px-7 py-3 text-base tracking-[0.18em]',
};

export function Button({
  className,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  showArrow = false,
  disabled,
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full font-body font-semibold uppercase transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-arena-neon/60 disabled:cursor-not-allowed disabled:opacity-60',
        variantClasses[variant],
        variant !== 'link' && sizeClasses[size],
        className,
      )}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      {...props}
    >
      {isLoading ? 'Loading…' : children}
      {showArrow && !isLoading ? <ArrowRight className="h-4 w-4" aria-hidden /> : null}
    </button>
  );
}

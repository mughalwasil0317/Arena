import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

export interface HeroBookButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string;
}

/**
 * Figma Book Now:
 * - round left + soft blunt tip (Q curve, not needle point)
 * - separate chevron AFTER the button with gap
 */
export function HeroBookButton({
  label = 'Book Now',
  className,
  type = 'button',
  ...props
}: HeroBookButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'group relative inline-flex h-[48px] w-[240px] shrink-0 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-arena-neon/60 disabled:cursor-not-allowed disabled:opacity-60 sm:h-[52px] sm:w-[270px] md:h-[58px] md:w-[300px]',
        className,
      )}
      {...props}
    >
      <svg
        viewBox="0 0 300 58"
        className="absolute inset-0 h-full w-full drop-shadow-[0_0_14px_rgba(255,131,41,0.35)]"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        {/* Soft tip body */}
        <path
          d="M29 6
             H166
             L200 18.5
             Q214 29 200 39.5
             L166 52
             H29
             C14 52 6 43 6 29
             C6 15 14 6 29 6
             Z"
          className="fill-[#ff8329] transition-[fill] duration-200 group-hover:fill-[#ffa96b]"
        />

        {/* Arrow design AFTER button — thick soft chevron with gap */}
        <path
          d="M230 15.5 L258 29 L230 42.5"
          fill="none"
          className="stroke-[#ff8329] transition-[stroke] duration-200 group-hover:stroke-[#ffa96b]"
          strokeWidth="8.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <span className="relative z-[1] flex w-[60%] items-center justify-center gap-2.5 font-body text-sm font-bold uppercase tracking-[0.16em] text-black md:text-[15px]">
        {label}
        <svg
          viewBox="0 0 16 16"
          className="h-[15px] w-[15px] stroke-current"
          fill="none"
          aria-hidden
        >
          <path
            d="M2.5 8h9M9.2 4.8 12.8 8l-3.6 3.2"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </button>
  );
}

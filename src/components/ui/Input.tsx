import { forwardRef, type InputHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, id, autoComplete = 'off', ...props }, ref) => {
    const inputId = id ?? props.name;

    return (
      <label className="flex w-full flex-col gap-1.5 text-sm text-white/80">
        {label ? <span className="font-medium uppercase tracking-[0.08em]">{label}</span> : null}
        <input
          ref={ref}
          id={inputId}
          autoComplete={autoComplete}
          spellCheck={false}
          className={cn(
            'rounded-md border border-white/15 bg-black/40 px-3 py-2 text-white outline-none transition focus:border-arena-neon/60 focus:ring-2 focus:ring-arena-neon/20',
            error && 'border-red-500 focus:border-red-500 focus:ring-red-500/20',
            className,
          )}
          {...props}
        />
        {error ? (
          <span className="text-xs text-red-400" role="alert">
            {error}
          </span>
        ) : null}
      </label>
    );
  },
);

Input.displayName = 'Input';

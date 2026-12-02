import { X } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface ComingSoonDialogProps {
  open: boolean;
  platform: string;
  onClose: () => void;
}

export function ComingSoonDialog({ open, platform, onClose }: ComingSoonDialogProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="coming-soon-title"
      onClick={onClose}
      onKeyDown={(event) => {
        if (event.key === 'Escape') onClose();
      }}
    >
      <div
        className="relative w-full max-w-md rounded-2xl border border-arena-neon/40 bg-arena-panel p-6 shadow-[0_0_40px_rgba(255,131,41,0.12)]"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-arena-neon/50 hover:text-arena-neon"
          aria-label="Close"
        >
          <X className="h-4 w-4" aria-hidden />
        </button>

        <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-arena-neon">
          Coming Soon
        </p>
        <h2
          id="coming-soon-title"
          className="mt-2 font-display text-xl font-bold uppercase tracking-[0.08em] text-white"
        >
          {platform}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-white/75">
          These accounts will be added very soon by the development team.
        </p>

        <Button variant="outline" size="sm" className="mt-6" onClick={onClose}>
          Got it
        </Button>
      </div>
    </div>
  );
}

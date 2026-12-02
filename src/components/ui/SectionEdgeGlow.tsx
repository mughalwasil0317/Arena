import { cn } from '@/utils/cn';

export type SectionEdgeDirection = 'forward' | 'reverse';
export type SectionEdgePlacement = 'top' | 'bottom';

interface SectionEdgeGlowProps {
  direction?: SectionEdgeDirection;
  placement?: SectionEdgePlacement;
  className?: string;
}

export function SectionEdgeGlow({
  direction = 'forward',
  placement = 'bottom',
  className,
}: SectionEdgeGlowProps) {
  return (
    <div
      aria-hidden
      className={cn(
        'section-edge-glow',
        placement === 'bottom' ? 'section-edge-glow--bottom' : 'section-edge-glow--top',
        direction === 'forward' ? 'section-edge-glow--forward' : 'section-edge-glow--reverse',
        className,
      )}
    >
      <span className="section-edge-glow__line" />
      <span className="section-edge-glow__bloom" />
    </div>
  );
}

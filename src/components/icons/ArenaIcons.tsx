import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

export function SteeringIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="2.2" />
      <path d="M12 3.2v4.3M5.2 15.8l3.4-2M18.8 15.8l-3.4-2" />
    </svg>
  );
}

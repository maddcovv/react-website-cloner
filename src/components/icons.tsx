// Extracted SVG icons from target site
// Populated by clone-website skill — Phase 2: Foundation
// Each icon is a React component accepting standard SVG props.

import type { SVGProps } from 'react'

export type IconProps = SVGProps<SVGSVGElement> & {
  size?: number
}

// Placeholder until recon extracts real icons.
// The skill replaces this file with extracted SVGs during Phase 2.
export function PlaceholderIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M12 8v8M8 12h8" />
    </svg>
  )
}

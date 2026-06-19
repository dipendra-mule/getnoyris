export function Brain({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 4a4 4 0 0 1 4 4c0 1.5-.8 2.8-2 3.5V14a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-2.5c-1.2-.7-2-2-2-3.5a4 4 0 0 1 4-4z" />
      <path d="M8 9c-1.5 0-3 1-3 3s1.5 3 3 3" />
      <path d="M16 9c1.5 0 3 1 3 3s-1.5 3-3 3" />
      <path d="M9 17v2a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-2" />
    </svg>
  )
}

export function Microscope({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 22h12" />
      <path d="M10 22V6a4 4 0 0 1 4-4" />
      <path d="M14 22V6" />
      <path d="M10 10h4" />
      <circle cx="14" cy="14" r="4" />
      <path d="M17 17l3 3" />
    </svg>
  )
}

export function Ruler({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 14l4-4" />
      <path d="M8 10l4-4" />
      <path d="M12 6l4-4" />
      <path d="M2 20l20-20" />
      <path d="M14 18l4-4" />
      <path d="M18 14l4-4" />
      <path d="M6 22l4-4" />
    </svg>
  )
}

export function Diamond({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 22 12 12 22 2 12" />
    </svg>
  )
}

export function CircleSlash({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="4" y1="4" x2="20" y2="20" />
    </svg>
  )
}

export function SquareFill({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" fill="currentColor" opacity="0.3" />
      <rect x="3" y="3" width="18" height="18" rx="2" />
    </svg>
  )
}

export function Triangle({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 22 22 2 22" />
    </svg>
  )
}

export function Bullet({ size = 6, color = '#7ec95a' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 6 6" fill={color}>
      <circle cx="3" cy="3" r="3" />
    </svg>
  )
}

export function LeakIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 8v4" />
      <path d="M12 16h.01" />
    </svg>
  )
}

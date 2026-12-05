import { useId } from 'react'

/** Logigo mark: an L-shaped route ending at an amber destination point. */
export function LogoMark({ className = 'size-9' }) {
  const gradientId = useId()
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2563EB" />
          <stop offset="1" stopColor="#102A43" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="13" fill={`url(#${gradientId})`} />
      <path
        d="M15 13v16a6 6 0 0 0 6 6h12"
        stroke="#fff"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="33" cy="17" r="5" fill="#F59E0B" />
    </svg>
  )
}

export default function Logo({ light = false, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark />
      <span
        className={`text-xl font-extrabold tracking-[0.14em] ${light ? 'text-white' : 'text-navy'}`}
      >
        LOGI<span className="text-royal">GO</span>
      </span>
    </span>
  )
}

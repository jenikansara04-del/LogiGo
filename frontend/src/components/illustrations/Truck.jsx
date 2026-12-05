/**
 * Side-view Logigo cargo truck, drawn facing right in a 160×72 box.
 * Use inside an <svg> and position with a transform.
 */
export default function Truck({ transform, cargo = '#2563EB', label = true }) {
  return (
    <g transform={transform}>
      <ellipse cx="80" cy="70" rx="78" ry="4" fill="#000" opacity="0.25" />
      {/* cargo box */}
      <rect x="0" y="0" width="104" height="54" rx="6" fill={cargo} />
      <rect x="0" y="0" width="104" height="54" rx="6" fill="url(#truck-sheen)" />
      <rect x="0" y="38" width="104" height="6" fill="#F59E0B" />
      {label && (
        <text
          x="14"
          y="27"
          fill="#fff"
          fontSize="13"
          fontWeight="800"
          letterSpacing="2"
          fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
        >
          LOGIGO
        </text>
      )}
      {/* cab */}
      <path d="M108 14h24c3 0 5 1 6.5 3l14 18c1 1.3 1.5 2.8 1.5 4.4V54h-46z" fill="#F8FAFC" />
      <path d="M114 19h17l10.5 14H114z" fill="#93C5FD" />
      <path d="M114 19h6l-3 14h-3z" fill="#fff" opacity="0.5" />
      <rect x="146" y="42" width="8" height="5" rx="1.5" fill="#F59E0B" />
      <rect x="120" y="38" width="10" height="2.5" rx="1.25" fill="#CBD5E1" />
      {/* chassis + wheels */}
      <rect x="-2" y="52" width="160" height="7" rx="3.5" fill="#0A1C2E" />
      {[26, 64, 132].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="62" r="10" fill="#0A1C2E" />
          <circle cx={cx} cy="62" r="4.5" fill="#94A3B8" />
        </g>
      ))}
    </g>
  )
}

/** Gradient used by <Truck>; include once per <svg>. */
export function TruckDefs() {
  return (
    <linearGradient id="truck-sheen" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#fff" stopOpacity="0.22" />
      <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
      <stop offset="1" stopColor="#000" stopOpacity="0.12" />
    </linearGradient>
  )
}

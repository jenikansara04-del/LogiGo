import Truck, { TruckDefs } from './Truck.jsx'

const networkNodes = [
  [92, 120],
  [210, 84],
  [330, 132],
  [520, 96],
  [560, 250],
  [250, 220],
  [96, 250],
]

const networkLinks = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [2, 5],
  [5, 6],
  [0, 6],
  [5, 4],
]

/**
 * Hero scene: distribution centre, Logigo truck and an optimised route to a
 * GPS-pinned destination over a stylised city map.
 */
export default function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 600 540"
      className="h-full w-full"
      role="img"
      aria-label="A Logigo truck leaving a distribution centre on an optimised route to a pinned delivery location"
    >
      <defs>
        <linearGradient id="hero-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#163552" />
          <stop offset="1" stopColor="#0A1C2E" />
        </linearGradient>
        <radialGradient id="hero-glow" cx="0.78" cy="0.3" r="0.55">
          <stop offset="0" stopColor="#2563EB" stopOpacity="0.45" />
          <stop offset="1" stopColor="#2563EB" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hero-glow-amber" cx="0.2" cy="0.85" r="0.45">
          <stop offset="0" stopColor="#F59E0B" stopOpacity="0.18" />
          <stop offset="1" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>
        <pattern id="hero-grid" width="30" height="30" patternUnits="userSpaceOnUse">
          <path d="M30 0H0V30" fill="none" stroke="#fff" strokeOpacity="0.05" />
        </pattern>
        <linearGradient id="wh-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F8FAFC" />
          <stop offset="1" stopColor="#DCE5F0" />
        </linearGradient>
        <TruckDefs />
        <clipPath id="hero-clip">
          <rect width="600" height="540" rx="32" />
        </clipPath>
      </defs>

      <g clipPath="url(#hero-clip)">
        <rect width="600" height="540" fill="url(#hero-bg)" />
        <rect width="600" height="540" fill="url(#hero-grid)" />
        <rect width="600" height="540" fill="url(#hero-glow)" />
        <rect width="600" height="540" fill="url(#hero-glow-amber)" />

        {/* city blocks */}
        {[
          [40, 40, 120, 60],
          [190, 40, 110, 30],
          [360, 30, 90, 70],
          [470, 150, 100, 50],
          [140, 160, 80, 40],
          [300, 180, 110, 50],
          [40, 300, 90, 40],
          [420, 270, 150, 40],
        ].map(([x, y, w, h]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx="8" fill="#fff" opacity="0.035" />
        ))}

        {/* roads */}
        <g stroke="#fff" strokeOpacity="0.06" strokeWidth="16" strokeLinecap="round" fill="none">
          <path d="M0 140H600" />
          <path d="M440 0V540" />
          <path d="M0 262C140 262 200 250 300 250S520 236 600 236" />
        </g>

        {/* delivery network */}
        <g stroke="#93C5FD" strokeOpacity="0.28" strokeWidth="1.2" strokeDasharray="3 5">
          {networkLinks.map(([a, b]) => (
            <line
              key={`${a}-${b}`}
              x1={networkNodes[a][0]}
              y1={networkNodes[a][1]}
              x2={networkNodes[b][0]}
              y2={networkNodes[b][1]}
            />
          ))}
        </g>
        {networkNodes.map(([cx, cy]) => (
          <g key={`${cx}-${cy}`}>
            <circle cx={cx} cy={cy} r="7" fill="#2563EB" opacity="0.25" />
            <circle cx={cx} cy={cy} r="3.5" fill="#93C5FD" />
          </g>
        ))}

        {/* highway */}
        <rect x="0" y="428" width="600" height="56" fill="#0A1C2E" opacity="0.55" />
        <path d="M0 456H600" stroke="#fff" strokeOpacity="0.25" strokeWidth="2" strokeDasharray="18 16" />

        {/* optimised route */}
        <path
          id="hero-route"
          d="M150 446H318C400 446 392 340 446 318C500 296 478 214 470 176"
          fill="none"
          stroke="#F59E0B"
          strokeOpacity="0.22"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M150 446H318C400 446 392 340 446 318C500 296 478 214 470 176"
          fill="none"
          stroke="#F59E0B"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray="10 14"
          className="animate-dash"
        />

        {/* waypoint */}
        <circle cx="446" cy="318" r="10" fill="#0A1C2E" stroke="#F59E0B" strokeWidth="3" />
        <circle cx="446" cy="318" r="3.5" fill="#F59E0B" />

        {/* distribution centre */}
        <g transform="translate(26 318)">
          <path d="M0 48L72 12L144 48V128H0Z" fill="url(#wh-wall)" />
          <path
            d="M-6 50L72 8L150 50"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="54" y="30" width="36" height="9" rx="2" fill="#2563EB" />
          {[14, 58, 102].map((x) => (
            <g key={x}>
              <rect x={x} y="66" width="30" height="62" rx="3" fill="#B6C4D6" />
              {[74, 84, 94, 104, 114].map((y) => (
                <rect key={y} x={x + 3} y={y} width="24" height="2" rx="1" fill="#8DA0B8" />
              ))}
            </g>
          ))}
          <rect x="0" y="126" width="144" height="4" fill="#8DA0B8" />
        </g>

        {/* truck */}
        <Truck transform="translate(178 380)" />

        {/* destination pin */}
        <g transform="translate(470 176)">
          <circle r="14" fill="#F59E0B" opacity="0.5" className="animate-ping-slow origin-center [transform-box:fill-box]" />
          <circle r="30" fill="none" stroke="#F59E0B" strokeOpacity="0.25" />
          <circle r="48" fill="none" stroke="#F59E0B" strokeOpacity="0.12" />
          <path
            d="M0 0C-4 -10 -20 -22 -20 -38A20 20 0 0 1 20 -38C20 -22 4 -10 0 0Z"
            fill="#F59E0B"
          />
          <circle cy="-38" r="8" fill="#102A43" />
        </g>

        {/* secondary pickup pin */}
        <g transform="translate(210 84)">
          <path d="M0 0C-3 -7 -13 -15 -13 -25A13 13 0 0 1 13 -25C13 -15 3 -7 0 0Z" fill="#2563EB" />
          <circle cy="-25" r="5" fill="#fff" />
        </g>
      </g>
    </svg>
  )
}

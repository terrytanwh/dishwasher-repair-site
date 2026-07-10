export default function DishwasherIllustration({
  className,
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 400 420"
      className={className}
      role="img"
      aria-label="Illustration of a commercial hood-type dishwasher"
    >
      {/* steam */}
      <path
        d="M140 70 C130 55, 150 45, 140 30"
        stroke="#7dd3fc"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
        opacity="0.8"
      />
      <path
        d="M180 65 C170 48, 192 38, 182 20"
        stroke="#38bdf8"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
        opacity="0.9"
      />
      <path
        d="M220 70 C210 55, 230 45, 220 30"
        stroke="#7dd3fc"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
        opacity="0.8"
      />

      {/* hood */}
      <path
        d="M60 130 C60 95, 100 78, 180 78 C260 78, 300 95, 300 130 Z"
        fill="#0369a1"
      />
      <rect x="55" y="122" width="250" height="22" rx="8" fill="#0c4a6e" />

      {/* body */}
      <rect
        x="50"
        y="140"
        width="260"
        height="220"
        rx="14"
        fill="#e2e8f0"
        stroke="#94a3b8"
        strokeWidth="2"
      />

      {/* control panel */}
      <rect x="255" y="158" width="42" height="90" rx="8" fill="#cbd5e1" />
      <circle cx="276" cy="176" r="7" fill="#0ea5e9" />
      <circle cx="276" cy="198" r="7" fill="#22c55e" />
      <circle cx="276" cy="220" r="7" fill="#f59e0b" />

      {/* door / window */}
      <rect
        x="72"
        y="164"
        width="164"
        height="150"
        rx="10"
        fill="#ffffff"
        stroke="#94a3b8"
        strokeWidth="2"
      />
      <rect
        x="90"
        y="182"
        width="128"
        height="90"
        rx="8"
        fill="#e0f2fe"
        stroke="#7dd3fc"
        strokeWidth="2"
      />
      {/* rack lines inside window */}
      <line x1="100" y1="200" x2="208" y2="200" stroke="#7dd3fc" strokeWidth="4" />
      <line x1="100" y1="220" x2="208" y2="220" stroke="#7dd3fc" strokeWidth="4" />
      <line x1="100" y1="240" x2="208" y2="240" stroke="#7dd3fc" strokeWidth="4" />
      {/* plates */}
      <circle cx="120" cy="290" r="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
      <circle cx="150" cy="294" r="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
      <circle cx="180" cy="290" r="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />

      {/* handle */}
      <rect x="72" y="230" width="10" height="40" rx="4" fill="#64748b" />

      {/* base / legs */}
      <rect x="60" y="360" width="20" height="24" rx="4" fill="#64748b" />
      <rect x="280" y="360" width="20" height="24" rx="4" fill="#64748b" />
      <rect x="30" y="384" width="300" height="10" rx="5" fill="#cbd5e1" />

      {/* water droplets */}
      <circle cx="330" cy="300" r="7" fill="#38bdf8" opacity="0.8" />
      <circle cx="345" cy="330" r="5" fill="#7dd3fc" opacity="0.7" />
      <circle cx="20" cy="320" r="6" fill="#7dd3fc" opacity="0.7" />
    </svg>
  );
}

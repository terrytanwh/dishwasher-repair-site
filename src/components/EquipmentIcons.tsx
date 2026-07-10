export function UndercounterIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Undercounter dishwasher icon">
      <rect x="10" y="15" width="100" height="10" rx="3" fill="#0369a1" />
      <rect x="20" y="30" width="80" height="70" rx="8" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
      <rect x="32" y="42" width="56" height="46" rx="6" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="2" />
      <circle cx="60" cy="65" r="3" fill="#0ea5e9" />
      <rect x="20" y="100" width="80" height="8" rx="2" fill="#64748b" />
    </svg>
  );
}

export function HoodTypeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Hood-type dishwasher icon">
      <path d="M18 40 C18 24, 36 16, 60 16 C84 16, 102 24, 102 40 Z" fill="#0369a1" />
      <rect x="16" y="40" width="88" height="60" rx="10" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
      <rect x="28" y="50" width="46" height="40" rx="6" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="2" />
      <circle cx="88" cy="58" r="5" fill="#22c55e" />
      <circle cx="88" cy="72" r="5" fill="#f59e0b" />
      <rect x="16" y="100" width="88" height="8" rx="2" fill="#64748b" />
    </svg>
  );
}

export function ConveyorIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Rack conveyor dishwasher icon">
      <rect x="8" y="34" width="104" height="46" rx="10" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
      <rect x="20" y="44" width="80" height="26" rx="4" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="2" />
      <circle cx="34" cy="57" r="6" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
      <circle cx="60" cy="57" r="6" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
      <circle cx="86" cy="57" r="6" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
      <path d="M96 90 L106 96 L96 102" fill="none" stroke="#0ea5e9" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="12" y1="96" x2="94" y2="96" stroke="#0ea5e9" strokeWidth="4" strokeLinecap="round" strokeDasharray="2 8" />
      <circle cx="30" cy="86" r="6" fill="#64748b" />
      <circle cx="90" cy="86" r="6" fill="#64748b" />
    </svg>
  );
}

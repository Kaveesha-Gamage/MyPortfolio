import type { ProjectVisual } from "@/data/projects";

/**
 * Drawn illustrations used where no real screenshot exists.
 * They depict the kind of system, not actual screens, and are labelled as illustrations.
 */
export function ProjectArt({ visual, className }: { visual: ProjectVisual; className?: string }) {
  const stroke = "#a69991";
  const dim = "#d4c9bb";
  return (
    <svg viewBox="0 0 400 260" className={className} aria-hidden focusable={false} preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id={`g-${visual}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#9d604b" />
          <stop offset="100%" stopColor="#543d35" />
        </linearGradient>
      </defs>
      {visual === "mobile" && (
        <g>
          <rect x="140" y="20" width="120" height="220" rx="20" fill="#eae5dc" stroke={stroke} />
          <rect x="152" y="46" width="96" height="26" rx="6" fill={dim} />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x="152" y={84 + i * 32} width="96" height="24" rx="6" fill="#ded6ca" stroke={i === 1 ? `url(#g-${visual})` : dim} />
              <circle cx="164" cy={96 + i * 32} r="4" fill={i === 1 ? "#543d35" : "#a69991"} />
              <rect x="174" y={93 + i * 32} width={40 + (i % 2) * 18} height="6" rx="3" fill="#a69991" />
            </g>
          ))}
          <path d="M60 120h50M290 120h50" stroke={stroke} strokeDasharray="4 6" />
          <rect x="30" y="102" width="34" height="36" rx="6" fill="#eae5dc" stroke={stroke} />
          <path d="M38 114h18M38 122h18M38 130h12" stroke="#9d604b" strokeOpacity=".7" />
          <circle cx="352" cy="120" r="16" fill="#eae5dc" stroke={stroke} />
          <path d="M344 120h16M352 112v16" stroke="#543d35" strokeOpacity=".7" transform="rotate(45 352 120)" />
        </g>
      )}
      {visual === "api" && (
        <g>
          <rect x="40" y="96" width="70" height="68" rx="12" fill="#eae5dc" stroke={stroke} />
          <rect x="62" y="112" width="26" height="40" rx="5" fill="none" stroke="#9d604b" strokeOpacity=".7" />
          <rect x="160" y="70" width="100" height="120" rx="14" fill="#eae5dc" stroke={`url(#g-${visual})`} />
          <path d="M195 112v-8a15 15 0 0 1 30 0v8" fill="none" stroke="#543d35" />
          <rect x="188" y="112" width="44" height="34" rx="6" fill={dim} stroke="#543d35" />
          <path d="M210 124v10" stroke="#272421" />
          <rect x="300" y="60" width="70" height="40" rx="8" fill="#eae5dc" stroke={stroke} />
          <rect x="300" y="160" width="70" height="40" rx="8" fill="#eae5dc" stroke={stroke} />
          <path d="M110 130h50M260 110l40-30M260 150l40 30" stroke={stroke} strokeDasharray="4 5" />
          <text x="335" y="84" textAnchor="middle" fontSize="11" className="fill-earth font-mono">idp</text>
          <text x="335" y="184" textAnchor="middle" fontSize="11" className="fill-earth font-mono">devices</text>
          <text x="210" y="172" textAnchor="middle" fontSize="11" className="fill-earth font-mono">JWT</text>
        </g>
      )}
      {visual === "platform" && (
        <g>
          {[
            { x: 30, label: "mobile" },
            { x: 150, label: "api" },
            { x: 270, label: "rag" },
          ].map((b, i) => (
            <g key={b.label}>
              <rect x={b.x} y="70" width="100" height="120" rx="14" fill="#eae5dc" stroke={i === 2 ? `url(#g-${visual})` : stroke} />
              {[0, 1, 2].map((r) => (
                <rect key={r} x={b.x + 14} y={92 + r * 22} width={72 - r * 14} height="8" rx="4" fill={r === 0 ? "#a69991" : dim} />
              ))}
              <text x={b.x + 50} y="174" textAnchor="middle" fontSize="11" className="fill-earth font-mono">{b.label}</text>
            </g>
          ))}
          <path d="M130 130h20M250 130h20" stroke="#9d604b" strokeOpacity=".6" />
          <g transform="translate(296 200)">
            {[0, 1, 2, 3, 4].map((i) => (
              <circle key={i} cx={i * 12} cy={18} r="3" fill={i % 2 ? "#543d35" : "#9d604b"} opacity={0.4 + i * 0.12} />
            ))}
          </g>
        </g>
      )}
      {visual === "research" && (
        <g>
          <path d="M20 200 C 80 196, 120 192, 160 188 S 220 120, 240 70 S 280 186, 330 190 L 380 192" fill="none" stroke={`url(#g-${visual})`} strokeWidth="2" />
          <path d="M20 200 C 90 198, 150 196, 380 194" fill="none" stroke={stroke} strokeDasharray="4 6" />
          <rect x="214" y="40" width="54" height="170" rx="6" fill="#543d35" fillOpacity=".07" stroke="#543d35" strokeOpacity=".35" />
          <path d="M20 220h360" stroke={dim} />
          {Array.from({ length: 10 }).map((_, i) => (
            <path key={i} d={`M${38 + i * 36} 220v6`} stroke={dim} />
          ))}
        </g>
      )}
      {visual === "pos" && (
        <g>
          <rect x="40" y="40" width="200" height="180" rx="14" fill="#eae5dc" stroke={stroke} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={i} x={56 + (i % 3) * 60} y={60 + Math.floor(i / 3) * 60} width="48" height="48" rx="8" fill={dim} stroke={i === 4 ? "#9d604b" : "none"} />
          ))}
          <rect x="260" y="40" width="100" height="180" rx="14" fill="#eae5dc" stroke={`url(#g-${visual})`} />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x="274" y={62 + i * 22} width={56 - (i % 2) * 16} height="8" rx="4" fill="#a69991" />
          ))}
          <rect x="274" y="180" width="72" height="24" rx="8" fill="#9d604b" fillOpacity=".2" />
        </g>
      )}
      {visual === "board" && (
        <g>
          {[0, 1, 2].map((c) => (
            <g key={c}>
              <rect x={30 + c * 120} y="40" width="104" height="180" rx="12" fill="#eae5dc" stroke={stroke} />
              {[0, 1, 2].slice(0, 3 - (c === 2 ? 1 : 0)).map((r) => (
                <rect key={r} x={40 + c * 120} y={56 + r * 52} width="84" height="40" rx="8" fill={dim} stroke={c === 1 && r === 0 ? `url(#g-board)` : "none"} />
              ))}
            </g>
          ))}
        </g>
      )}
      {visual === "workflow" && (
        <g>
          {[
            { x: 30, t: "apply" },
            { x: 150, t: "review" },
            { x: 270, t: "notify" },
          ].map((s, i) => (
            <g key={s.t}>
              <rect x={s.x} y="100" width="100" height="60" rx="30" fill="#eae5dc" stroke={i === 1 ? `url(#g-workflow)` : stroke} />
              <text x={s.x + 50} y="135" textAnchor="middle" fontSize="12" className="fill-earth font-mono">{s.t}</text>
            </g>
          ))}
          <path d="M130 130h20M250 130h20" stroke="#9d604b" strokeOpacity=".7" />
        </g>
      )}
      {visual === "tasks" && (
        <g>
          <rect x="120" y="24" width="160" height="212" rx="20" fill="#eae5dc" stroke={stroke} />
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <rect x="136" y={52 + i * 34} width="16" height="16" rx="4" fill="none" stroke={i < 2 ? "#9d604b" : "#a69991"} />
              {i < 2 && <path d={`M139 ${60 + i * 34}l3 3 6-7`} stroke="#9d604b" fill="none" />}
              <rect x="160" y={56 + i * 34} width={70 - (i % 3) * 12} height="8" rx="4" fill={i < 2 ? dim : "#a69991"} />
              {i === 2 && <path d="M256 58l3 6 6 1-4.5 4 1 6-5.5-3-5.5 3 1-6-4.5-4 6-1z" transform={`translate(0 ${i * 34 - 2})`} fill="#543d35" fillOpacity=".7" />}
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}

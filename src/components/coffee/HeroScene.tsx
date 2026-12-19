import { ScrollHint } from "./ScrollHint";
import type { ThemeMode } from "./useTheme";

const STARS: Array<[number, number, number, number]> = [
  [290, 92, 1.6, 0], [340, 120, 1.2, 0.8], [392, 84, 1.8, 1.5], [440, 130, 1.2, 2.2], [496, 96, 1.5, 0.4],
  [312, 168, 1.1, 1.1], [468, 176, 1.4, 2.6], [372, 150, 1.0, 1.9], [520, 150, 1.2, 0.6],
];
const BIRDS: Array<[number, number]> = [[340, 112], [362, 100], [384, 116]];
const SKYLINE: Array<[number, number, number]> = [[268, 28, 54], [300, 36, 78], [340, 26, 44], [370, 40, 96], [414, 30, 60], [448, 38, 70], [490, 30, 48]];

/**
 * Cena de abertura do Coffee Time: janela, balcão, barista e máquina de café.
 * Ilustração provisória em vetor; cada peça tem uma classe .art-* (styles.css) cujas cores vêm dos
 * tokens --art-*, então o MESMO desenho vira Dia ou Noite só trocando o tema.
 * Quando as ilustrações finais chegarem, troque este arquivo (ou suas camadas) por imagens.
 */
export function HeroScene({ mode }: { mode: ThemeMode }) {
  return (
    <div className="relative h-[clamp(200px,min(54vh,40vw),520px)] w-full overflow-hidden border-b border-border">
      <svg viewBox="0 0 1200 430" preserveAspectRatio="xMidYMax slice" role="img" className="absolute inset-0 h-full w-full"
        aria-label={mode === "night"
          ? "Ilustração provisória: cafeteria à noite, com lua na janela, luzes acesas e o barista atrás do balcão"
          : "Ilustração provisória: cafeteria pela manhã, com sol na janela e o barista atrás do balcão"}>
        <defs>
          <linearGradient id="art-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={{ stopColor: "var(--art-sky-top)" }} />
            <stop offset="1" style={{ stopColor: "var(--art-sky-bottom)" }} />
          </linearGradient>
          <radialGradient id="art-halo"><stop offset="0" style={{ stopColor: "var(--art-glow)", stopOpacity: 0.9 }} /><stop offset="1" style={{ stopColor: "var(--art-glow)", stopOpacity: 0 }} /></radialGradient>
          <clipPath id="art-glass"><rect x="266" y="64" width="268" height="184" rx="3" /></clipPath>
        </defs>

        {/* parede + prateleiras laterais */}
        <rect width="1200" height="430" className="art-wall" />
        <rect y="250" width="1200" height="120" className="art-wall-shade" opacity=".55" />
        <g aria-hidden="true">
          <rect x="60" y="200" width="170" height="10" rx="2" className="art-frame" />
          <rect x="82" y="176" width="22" height="24" rx="3" className="art-cup" /><rect x="116" y="180" width="20" height="20" rx="3" className="art-cup" />
          <path d="M184 200c-10-20-6-40 8-52 14 12 18 32 8 52z" fill="oklch(0.62 0.07 140)" />
          <rect x="168" y="196" width="32" height="6" rx="2" className="art-counter-front" />
          <rect x="980" y="60" width="150" height="104" rx="6" className="art-frame" />
          <rect x="988" y="68" width="134" height="88" rx="3" className="art-barista" />
          <path d="M1002 92h60M1002 112h90M1002 132h48" stroke="var(--art-apron)" strokeWidth="3" strokeLinecap="round" opacity=".75" />
        </g>

        {/* janela */}
        <rect x="250" y="48" width="300" height="216" rx="9" className="art-frame" />
        <g clipPath="url(#art-glass)">
          <rect x="266" y="64" width="268" height="184" fill="url(#art-sky)" />
          <g className="art-sun"><circle cx="470" cy="120" r="46" fill="url(#art-halo)" /><circle cx="470" cy="120" r="21" /></g>
          <g className="art-moon">
            <circle cx="470" cy="116" r="22" fill="oklch(0.95 0.03 90)" /><circle cx="480" cy="109" r="20" style={{ fill: "var(--art-sky-top)" }} />
          </g>
          <g className="art-night">{STARS.map(([x, y, r, d], i) => <circle key={i} cx={x} cy={y} r={r} fill="oklch(0.97 0.03 90)" className="art-star" style={{ animationDelay: `${d}s` }} />)}</g>
          <g className="art-day" aria-hidden="true">
            {BIRDS.map(([x, y], i) => (
              <path key={i} d={`M${x - 7} ${y}q7-9 7 0q0-9 7 0`} stroke="var(--art-barista)" strokeWidth="2" fill="none" strokeLinecap="round" className="art-bird" style={{ animationDelay: `${i * 0.15}s` }} />
            ))}
          </g>
          {SKYLINE.map(([x, w, h], i) => <rect key={i} x={x} y={218 - h} width={w} height={h + 30} className="art-building" />)}
          <g className="art-night">
            {SKYLINE.flatMap(([x, w, h], i) => [0, 1, 2].map((k) => (
              <rect key={`${i}-${k}`} x={x + 6 + k * 12} y={218 - h + 10 + (i % 3) * 8 + k * 14} width="5" height="7" fill="var(--art-glow)" className="art-star" style={{ animationDelay: `${(i + k) * 0.4}s` }} />
            )))}
          </g>
          <rect x="266" y="216" width="268" height="32" className="art-street" />
          <path d="M270 234h262" stroke="oklch(0.78 0.14 65)" strokeWidth="2" strokeDasharray="14 12" />
          <g className="art-car-move">
            <g transform="translate(300 211)">
              <path d="M0 18v-9q0-3 4-4l12-1 8-8h18l8 8 8 1q3 1 3 4v9z" className="art-car" />
              <rect x="22" y="-3" width="9" height="7" fill="var(--art-sky-bottom)" opacity=".85" /><rect x="34" y="-3" width="9" height="7" fill="var(--art-sky-bottom)" opacity=".85" />
              <circle cx="14" cy="18" r="5" fill="var(--art-barista)" /><circle cx="46" cy="18" r="5" fill="var(--art-barista)" />
              <g className="art-night"><circle cx="58" cy="11" r="14" fill="url(#art-halo)" /><circle cx="57" cy="11" r="2.4" fill="var(--art-glow)" /></g>
            </g>
          </g>
          <g className="art-night"><rect x="504" y="168" width="4" height="54" className="art-barista" /><circle cx="506" cy="166" r="24" fill="url(#art-halo)" /><circle cx="506" cy="166" r="4" fill="var(--art-glow)" /></g>
          <polygon points="266,64 340,64 276,248 266,248" fill="#fff" opacity=".1" />
        </g>
        <rect x="396" y="64" width="8" height="184" className="art-frame" />
        <rect x="266" y="150" width="268" height="8" className="art-frame" />
        <g className="art-day" aria-hidden="true"><polygon points="266,264 534,264 760,430 470,430" className="art-glow" opacity=".16" /></g>

        {/* lâmpadas pendentes */}
        <g aria-hidden="true">
          {[{ x: 640, c: 64, d: 0 }, { x: 880, c: 44, d: -2.5 }].map(({ x, c, d }) => (
            <g key={x} className="art-lamp" style={{ transformOrigin: `${x}px 0`, animationDelay: `${d}s` }}>
              <line x1={x} y1="0" x2={x} y2={c} stroke="var(--art-barista)" strokeWidth="2" />
              <circle cx={x} cy={c + 24} r="86" fill="url(#art-halo)" className="art-night" />
              <circle cx={x} cy={c + 24} r="40" fill="url(#art-halo)" className="art-day" opacity=".5" />
              <path d={`M${x - 30} ${c + 28}L${x - 18} ${c}H${x + 18}L${x + 30} ${c + 28}Z`} className="art-machine" />
              <ellipse cx={x} cy={c + 30} rx="9" ry="6" className="art-glow" />
            </g>
          ))}
        </g>

        {/* barista (silhueta; identidade ainda a definir) */}
        <g className="art-breathe">
          <path d="M624 340C624 290 644 262 676 262C708 262 728 290 728 340Z" className="art-barista" />
          <path d="M650 290h52l8 56h-68z" className="art-apron" opacity=".9" />
          <circle cx="676" cy="228" r="27" className="art-barista" />
          <path d="M722 296C752 306 778 320 806 328" className="art-barista-stroke" strokeWidth="22" strokeLinecap="round" />
          <path d="M632 300C616 322 614 344 626 358" className="art-barista-stroke" strokeWidth="20" strokeLinecap="round" />
        </g>
        <g className="art-bob" aria-hidden="true">
          <circle cx="676" cy="158" r="22" className="art-apron" stroke="var(--art-barista)" strokeWidth="3" />
          <path d="M662 176l-6 12 18-8z" className="art-apron" stroke="var(--art-barista)" strokeWidth="3" strokeLinejoin="round" />
          <text x="676" y="166" textAnchor="middle" fontFamily="var(--font-mono)" fontWeight="700" fontSize="24" className="art-barista">?</text>
        </g>

        {/* máquina de café */}
        <rect x="810" y="206" width="156" height="58" rx="6" className="art-machine" />
        <rect x="810" y="206" width="156" height="12" rx="6" className="art-machine-hi" />
        <rect x="810" y="264" width="18" height="72" className="art-machine" /><rect x="948" y="264" width="18" height="72" className="art-machine" />
        <rect x="868" y="264" width="40" height="22" rx="3" className="art-machine-hi" /><rect x="882" y="286" width="12" height="10" className="art-barista" />
        <circle cx="938" cy="236" r="5" className="art-glow art-led" />
        <rect x="846" y="226" width="22" height="14" rx="2" className="art-machine-hi" />
        <circle cx="888" cy="304" r="2.6" className="art-drip" fill="var(--art-barista)" />
        <rect x="868" y="312" width="40" height="24" rx="4" className="art-cup" />
        <rect x="868" y="312" width="40" height="7" rx="3" style={{ fill: "var(--art-barista)" }} opacity=".55" />
        <path d="M908 318h8a6 6 0 0 1 0 14h-8" stroke="var(--art-cup)" strokeWidth="4" fill="none" />
        {[874, 888, 900].map((x, i) => <rect key={x} x={x} y="304" width="4" height="4" className="art-cup art-steam" style={{ animationDelay: `${i * 1.1}s` }} />)}
        <rect x="840" y="336" width="108" height="6" rx="2" className="art-machine-hi" />

        {/* balcão em duas faixas */}
        <rect y="336" width="1200" height="24" className="art-counter-top" />
        <rect y="336" width="1200" height="4" fill="#fff" opacity=".18" />
        <rect y="360" width="1200" height="70" className="art-counter-front" />
        {Array.from({ length: 12 }, (_, i) => <line key={i} x1={i * 100 + 50} y1="360" x2={i * 100 + 50} y2="430" stroke="var(--art-barista)" strokeOpacity=".18" strokeWidth="2" />)}
      </svg>
      <ScrollHint />
    </div>
  );
}

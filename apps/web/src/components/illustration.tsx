// Start at the outside connection and trace the visible wire to its port.
// Normalised lengths keep the short and long paths in phase with the chip.
const wires = [
  'M20 95 80 125 138 96.3',
  'M91 85V94L138 117',
  'M58 154 87 139 138 164.5',
  'M361 66 302 94.4',
  'M338 140.3 302 122.8',
  'M415 140 357 169 302 142.1',
  'M220 213V192',
];

export function ServerIllustration() {
  return (
    <svg className="motion-art systems" viewBox="0 0 440 220" aria-hidden="true" fill="none">
      <defs>
        <g id="server-wires">
          {wires.map((d) => (
            <path key={d} pathLength="100" d={d} />
          ))}
        </g>
        <filter
          id="wire-glow"
          x="-40%"
          y="-40%"
          width="180%"
          height="180%"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur stdDeviation="2.5" />
        </filter>
        <path id="chip" d="M178 60 220 40 262 60 220 80Z" />
        <g id="terminals">
          <circle cx="361" cy="66" r="5" />
          <circle cx="220" cy="213" r="4" />
          <circle cx="58" cy="154" r="5" />
          <path d="M67 51 91 39 115 51 91 63Z M338 136 362 124 386 136 362 148Z" />
        </g>
      </defs>
      <image href="/brand/systems.svg" width="440" height="220" />
      <g strokeLinecap="round" strokeLinejoin="round">
        <use href="#server-wires" stroke="#68caff" strokeWidth="1.6" opacity=".64" />
        <g className="wire-light">
          <use href="#server-wires" className="aura" filter="url(#wire-glow)" />
          <use href="#server-wires" className="beam" />
          <use href="#server-wires" className="tip" />
        </g>
        <g className="hub-charge">
          <use
            href="#chip"
            fill="#54dfff"
            stroke="#5adfff"
            strokeWidth="7"
            filter="url(#wire-glow)"
          />
          <use href="#chip" stroke="#caffff" strokeWidth="2.5" />
          <path d="M199 60 220 50 241 60 220 70Z" fill="white" />
          <path d="M275 84l13-6 M275 119l13-6 M275 154l13-6" stroke="#baffff" strokeWidth="4" />
          <path
            d="M153 78l26 12 M153 113l26 12 M153 148l26 12"
            stroke="#6beaff"
            strokeWidth="2.5"
          />
        </g>
        <g className="terminal-charge">
          <use
            href="#terminals"
            fill="#37cfff"
            stroke="#37cfff"
            strokeWidth="6"
            filter="url(#wire-glow)"
          />
          <use href="#terminals" fill="#d5ffff" stroke="#91f1ff" />
        </g>
      </g>
    </svg>
  );
}

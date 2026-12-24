// The 17 arches in the source artwork have the same construction, with a
// wider elliptical crown on each successive ridge. The centre has no arch.
const ridges = Array.from({ length: 17 }, (_, i) => {
  const rx = 17 + 10.2 * i;
  const x = 251 - 10.2 * i;
  return [
    `M ${x} ${320.5 + 3.1 * i}`,
    `Q ${x - 21} ${278.5 + 5.1 * i} ${250 - rx} 213`,
    `A ${rx} ${rx * 0.97} 0 0 1 ${250 + rx} 213`,
    `Q ${250 + rx} ${320 + 3 * i} ${325 + 6 * i} ${408 - 4 * i}`,
  ].join(' ');
});
ridges.push('M250 212 Q245 351 312 408');

// Match the original strokes in /brand/fingerprint.svg, from the inner
// arch outwards. The last path is the short centre stroke.
function ridgeColour(index: number) {
  if (index === 8) return '#BD372B';
  if (index < 5 || index === 17) return '#303962';
  return index < 12 ? '#414B80' : '#676E9B';
}

export function Fingerprint() {
  return (
    <svg className="motion-art print" viewBox="0 0 500 470" fill="none" aria-hidden="true">
      <defs>
        {/* Keep the travelling light behind the cloud, shield and code badges. */}
        <clipPath id="print-badges">
          <path
            clipRule="evenodd"
            d="M0 0H500V470H0Z
            M66 132a40 40 0 1 0 80 0a40 40 0 1 0-80 0Z
            M345 290a40 40 0 1 0 80 0a40 40 0 1 0-80 0Z
            M146 373a40 40 0 1 0 80 0a40 40 0 1 0-80 0Z"
          />
        </clipPath>
        <filter id="print-glow" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation="2.1" />
        </filter>
      </defs>
      <image href="/brand/fingerprint.svg" width="500" height="470" />
      <g clipPath="url(#print-badges)">
        <g
          className="ridge-light"
          transform="rotate(24 250 235)"
          filter="url(#print-glow)"
          strokeLinecap="round"
          strokeWidth="5"
          opacity="0.55"
        >
          {ridges.map((d, i) => (
            <path key={d} d={d} pathLength="100" stroke={ridgeColour(i)} />
          ))}
        </g>
      </g>
    </svg>
  );
}

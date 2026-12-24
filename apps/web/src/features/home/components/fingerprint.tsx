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

export function Fingerprint() {
  return (
    <svg className="motion-art print" viewBox="0 0 500 470" fill="none" aria-hidden="true">
      <defs>
        <g id="print-ridges" transform="rotate(24 250 235)">
          {ridges.map((d) => (
            <path key={d} d={d} pathLength="100" />
          ))}
        </g>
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
          <feGaussianBlur stdDeviation="2.4" />
        </filter>
      </defs>
      <image href="/brand/fingerprint.svg" width="500" height="470" />
      <g clipPath="url(#print-badges)" strokeLinecap="round" className="ridge-light">
        <use href="#print-ridges" className="wake" />
        <use href="#print-ridges" className="aura" filter="url(#print-glow)" />
        <use href="#print-ridges" className="beam" />
        <use href="#print-ridges" className="tip" />
      </g>
    </svg>
  );
}

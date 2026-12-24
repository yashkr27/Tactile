import { MapPin, ArrowUpRight } from 'lucide-react';

const offices = [
  [
    'Bhubaneswar',
    'Registered office',
    '202/3996, Govinda Prasad, Bomikhal, Bhubaneswar 751010, Odisha, India',
  ],
  [
    'Kolkata',
    'Branch office',
    'P-474, Block K, 1st Floor, New Alipore, Kolkata 700053, West Bengal, India',
  ],
];
export function Offices() {
  return (
    <div className="offices">
      {offices.map(([city, type, address]) => (
        <address key={city}>
          <MapPin size={19} aria-hidden />
          <div>
            <strong>{city}</strong> <span>{type}</span>
            <a
              href={
                'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(address!)
              }
              target="_blank"
              rel="noreferrer"
            >
              {address} <ArrowUpRight size={15} aria-label="Open in Maps" />
            </a>
          </div>
        </address>
      ))}
    </div>
  );
}

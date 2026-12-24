import { Mail, Phone, MapPin } from 'lucide-react';

export const email = 'info@tactilesoftware.in';
export const company = 'Tactile Software & Solutions Pvt. Ltd.';
const phones = ['+91 9793203322', '+91 9830131018'];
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

export function DirectLinks() {
  return (
    <div className="direct">
      <a href={'mailto:' + email}>
        <Mail size={18} />
        {email}
      </a>
      {phones.map((n) => (
        <a href={'tel:' + n.replaceAll(' ', '')} key={n}>
          <Phone size={18} />
          {n}
        </a>
      ))}
    </div>
  );
}

export function Offices() {
  return (
    <div className="offices">
      {offices.map(([city, type, address]) => (
        <address key={city}>
          <MapPin size={21} />
          <div>
            <strong>{city}</strong> <small>{type}</small>
            <span>{address}</span>
          </div>
        </address>
      ))}
    </div>
  );
}

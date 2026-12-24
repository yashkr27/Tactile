import Image from 'next/image';
import type { Item } from '@tactile/client';

const brands = new Set([
  'adobe-creative-cloud',
  'microsoft-azure',
  'autodesk',
  'fortinet',
  'wolfram',
  'dell-technologies',
  'red-hat',
  'aws',
  'coreldraw',
  'statistica',
  'esri-arcgis',
  'cisco',
  'quick-heal',
  'hp',
  'zoom',
  'logitech',
  'avaya',
  'acer',
]);

export function Brand({ item, named = false }: { item: Item; named?: boolean }) {
  if (!brands.has(item.slug)) return named ? <span>{item.name}</span> : null;
  return (
    <Image
      className="product-mark"
      unoptimized
      src={'/brand/' + item.slug + (item.slug === 'statistica' ? '.jpg' : '.svg')}
      alt={named ? item.name : ''}
      title={item.name}
      width={110}
      height={46}
    />
  );
}

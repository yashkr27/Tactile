import Image from 'next/image';
import type { Item } from '@tactile/client';

const logos = new Set([
  'acer',
  'adobe-creative-cloud',
  'autodesk',
  'avaya',
  'aws',
  'cisco',
  'coreldraw',
  'dell-technologies',
  'esri-arcgis',
  'fortinet',
  'hp',
  'logitech',
  'microsoft-azure',
  'quick-heal',
  'red-hat',
  'statistica',
  'wolfram',
  'zoom',
]);

export function Brand({ item, labelled = false }: { item: Item; labelled?: boolean }) {
  if (!logos.has(item.slug)) return labelled ? <span>{item.name}</span> : null;
  return (
    <Image
      unoptimized
      src={'/brands/' + item.slug + '.webp'}
      width={130}
      height={48}
      alt={labelled ? item.name : ''}
      className="product-mark"
    />
  );
}

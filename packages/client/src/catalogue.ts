import type {
  ContentRecord,
  DemoStateSnapshot,
  WorkflowState,
  ContentRevision,
} from '@tactile/contracts';
import { createDemoStore } from './index';

export const categories = [
  'Software & cloud',
  'Design & publishing',
  'Research & analysis',
  'Security & networking',
  'Hardware',
  'Video conferencing',
];
export const groups = [
  'Software and research',
  'Infrastructure and security',
  'Support and continuity',
  'Digital development',
];
export const sectors = ['Education & research', 'Government', 'Public sector', 'Corporate'];
export const sectorKeys = ['education', 'government', 'psu', 'corporate'];
export const slugify = (x: string) =>
  x
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
type Seed = [string, number, string, string];
const products: Seed[] = [
  [
    'Adobe Creative Cloud',
    1,
    'Creative tools for design, photography and video.',
    'Edit photographs|Design publications|Produce video lessons',
  ],
  [
    'Microsoft Azure',
    0,
    'Cloud computing and storage for teams.',
    'Host applications|Manage virtual machines|Back up data',
  ],
  ['Autodesk', 1, 'Design and modelling tools for engineers.', 'Draft plans|Build 3D models'],
  ['Fortinet', 3, 'Network and endpoint protection.', 'Manage firewalls|Connect branch offices'],
  [
    'Wolfram',
    2,
    'Technical computing for research and teaching.',
    'Model systems|Visualise research data',
  ],
  [
    'Dell Technologies',
    4,
    'Hardware for workplaces and classrooms.',
    'Equip computer labs|Plan workstation upgrades',
  ],
  ['Red Hat', 0, 'Enterprise Linux and open source platforms.', 'Manage servers|Run containers'],
  [
    'AWS',
    0,
    'Cloud services for storage and compute.',
    'Plan infrastructure|Host web applications',
  ],
  ['CorelDRAW', 1, 'Vector illustration and page layout.', 'Create artwork|Prepare print files'],
  ['STATISTICA', 2, 'Statistical tools for research teams.', 'Analyse datasets|Compare results'],
  ['Esri ArcGIS', 2, 'Maps and spatial analysis.', 'Map geographic data|Study regions'],
  ['Cisco', 3, 'Networking for connected workplaces.', 'Connect campuses|Manage access'],
  [
    'Quick Heal',
    3,
    'Device protection for business users.',
    'Protect computers|Manage endpoint risks',
  ],
  ['HP', 4, 'Computers for offices and teaching labs.', 'Plan device purchases|Update labs'],
  ['Zoom', 5, 'Meetings for distributed teams.', 'Run webinars|Connect remote teams'],
  [
    'Logitech',
    5,
    'Video and audio equipment for meeting rooms.',
    'Equip conference rooms|Upgrade audio',
  ],
  ['Avaya', 5, 'Voice and collaboration systems.', 'Coordinate calls|Connect branches'],
  ['Acer', 4, 'Devices for classrooms and offices.', 'Equip students|Refresh desktops'],
];
const services: Seed[] = [
  [
    'Software licensing',
    0,
    'Compare editions and licences for your team.',
    'Review current tools and usage|Compare editions and terms|Coordinate procurement and installation',
  ],
  [
    'Cloud infrastructure',
    1,
    'Plan a cloud environment around existing tools.',
    'Map dependencies|Choose computing and storage resources|Connect existing systems',
  ],
  [
    'Cybersecurity',
    1,
    'Secure networks and manage connected devices.',
    'Assess device requirements|Configure firewalls|Plan endpoint protection',
  ],
  [
    'Scientific computing',
    0,
    'Choose tools for modelling and data analysis.',
    'Identify course requirements|Compare research packages',
  ],
  [
    'Design and visualisation',
    0,
    'Select tools for drafting, rendering and design.',
    'Review workflows|Compare design suites',
  ],
  [
    'Technical support',
    2,
    'Resolve configuration and maintenance issues.',
    'Identify affected systems|Troubleshoot installation issues',
  ],
  [
    'Network and storage',
    1,
    'Connect offices to shared servers and storage.',
    'Plan connectivity|Configure servers',
  ],
  [
    'Data migration',
    1,
    'Move existing data into a shared workspace.',
    'Review source files|Plan the transition',
  ],
  [
    'IT maintenance',
    2,
    'Plan ongoing care for equipment and software.',
    'Inventory assets|Define maintenance scope',
  ],
  [
    'High availability',
    2,
    'Plan for interruptions to critical applications.',
    'Identify dependencies|Review continuity options',
  ],
  [
    'Video conferencing',
    1,
    'Equip rooms for remote collaboration.',
    'Assess room size|Select cameras and microphones',
  ],
  [
    'Software and mobile apps',
    3,
    'Develop applications around your workflows.',
    'Map business needs|Define application scope',
  ],
  [
    'Web design and e-commerce',
    3,
    'Create an online store or business website.',
    'Plan content|Compare platforms',
  ],
  [
    'Domains and hosting',
    3,
    'Arrange a domain and website hosting.',
    'Select a domain|Review hosting needs',
  ],
  [
    'AI and machine learning',
    3,
    'Explore automation and data analysis.',
    'Identify repetitive tasks|Review data availability',
  ],
  [
    'Augmented and virtual reality',
    3,
    'Explore immersive learning and visualisation.',
    'Select use cases|Plan interactive experiences',
  ],
];
export type Item = { name: string; group: number; summary: string; details: string; slug: string };
export function data(r: ContentRecord, live = false): Item {
  const v = r.revisions.find((x) => x.id === (live ? r.liveRevisionId : r.currentRevisionId));
  return v?.payload as Item;
}
export function revision(
  id: string,
  item: Item,
  author: string,
  state: WorkflowState,
  action: ContentRevision['action'],
  prev?: ContentRecord,
): ContentRecord {
  const sequence = (prev?.revisions.length ?? 0) + 1;
  const v: ContentRevision = {
    id: id + '-' + sequence,
    recordId: id,
    sequence,
    parentRevisionId: prev?.currentRevisionId ?? null,
    restoredFromRevisionId: null,
    authorId: author,
    authorName: author,
    createdAt: prev ? new Date().toISOString() : '2026-12-23T09:00:00Z',
    action,
    state,
    payload: { ...item },
  };
  return {
    id,
    type: prev?.type ?? 'product',
    title: item.name,
    slug: item.slug,
    source: 'Tactile content library',
    currentRevisionId: v.id,
    liveRevisionId:
      state === 'published' ? v.id : state === 'withdrawn' ? null : (prev?.liveRevisionId ?? null),
    state,
    updatedAt: v.createdAt,
    updatedBy: author,
    revisions: [...(prev?.revisions ?? []), v],
  };
}
function seed(a: Seed[], type: ContentRecord['type']) {
  return a.map(([name, group, summary, details]) => ({
    ...revision(
      slugify(name),
      { name, group, summary, details, slug: slugify(name) },
      'Administrator',
      'published',
      'published',
    ),
    type,
  }));
}
const records = [
  ...seed(products, 'product'),
  ...seed(services, 'service'),
  ...seed(
    [
      [
        'Home',
        0,
        'Software, cloud and IT support for institutions and businesses across India',
        'We help you compare licences, connect new tools to your existing systems and get support after deployment.',
      ],
    ],
    'fixed-page',
  ),
];
for (const j of [0, 2, 5, 8, 19, 21]) {
  const r = records[j]!;
  records[j] = revision(
    r.id,
    data(r),
    'Editor',
    j === 0 || j === 19 ? 'in-review' : 'draft',
    j === 0 || j === 19 ? 'submitted' : 'saved',
    r,
  );
}
const defaults: DemoStateSnapshot = {
  schemaVersion: 1,
  updatedAt: '2026-12-23',
  records,
  taxonomies: [],
  assets: [],
  staff: [
    { id: 'a', name: 'Administrator', role: 'administrator', active: true },
    { id: 'e', name: 'Editor', role: 'editor', active: true },
  ],
  settings: {
    companyName: 'Tactile Software & Solutions Pvt. Ltd.',
    email: 'info@tactilesoftware.in',
    phones: ['+91 9793203322', '+91 9830131018'],
    showOffices: false,
    titleSuffix: 'Tactile',
    redirects: [
      { from: '/about-us/', to: '/about' },
      { from: '/contact-us/', to: '/contact' },
    ],
  },
};
let instance: ReturnType<typeof createDemoStore> | undefined;
export function store() {
  return (instance ??= createDemoStore(defaults));
}
const initial = {
  snapshot: defaults,
  activeRole: null,
  storageStatus: 'persistent' as const,
  storageNotice: null,
};
export const serverState = () => initial;
export const browserState = () => store().getState();
export function subscribe(cb: () => void) {
  return store().subscribe(cb);
}
export function liveItems(s: DemoStateSnapshot, t: 'product' | 'service') {
  return s.records.filter((r) => r.type === t && r.liveRevisionId).map((r) => data(r, true));
}

/**
 * Shared Tactile domain contracts, route paths, roles, states and validation bounds.
 * Governs V1 interactive demo and establishes typed boundaries for V2.
 * Excludes credentials, secrets and storage internals (ARCHITECTURE.md).
 */

export const PUBLIC_ROUTES = {
  home: '/',
  products: '/products',
  productDetail: (slug: string) => `/products/${encodeURIComponent(slug)}`,
  services: '/services',
  serviceDetail: (slug: string) => `/services/${encodeURIComponent(slug)}`,
  industries: '/industries',
  about: '/about',
  contact: '/contact',
  privacy: '/privacy',
} as const;

export const ADMIN_ROUTES = {
  signIn: '/admin',
  dashboard: '/admin/dashboard',
  content: '/admin/content',
  contentNew: (type?: RepeatableRecordType) =>
    type ? `/admin/content/new?type=${encodeURIComponent(type)}` : '/admin/content/new',
  editor: (id: string) => `/admin/content/${encodeURIComponent(id)}`,
  history: (id: string) => `/admin/content/${encodeURIComponent(id)}/history`,
  preview: (revisionId: string) => `/admin/preview/${encodeURIComponent(revisionId)}`,
  media: '/admin/media',
  staff: '/admin/staff',
  settings: '/admin/settings',
} as const;

export type StaffRole = 'administrator' | 'editor';

export interface DemoPersona {
  id: string;
  name: string;
  role: StaffRole;
  active: boolean;
}

export type RepeatableRecordType = 'product' | 'service' | 'category' | 'brand' | 'reference';

export type RecordType = 'fixed-page' | 'global-settings' | RepeatableRecordType;

export type WorkflowState =
  'draft' | 'in-review' | 'approved' | 'published' | 'withdrawn' | 'archived';

export type ServiceGroupKey =
  'software-research' | 'infrastructure-security' | 'support-continuity' | 'digital-development';

export type SectorKey = 'education' | 'government' | 'psu' | 'corporate';

export type EnquiryType = 'quote' | 'service' | 'general';

export const ENQUIRY_FIELD_LIMITS = {
  nameMin: 1,
  nameMax: 100,
  emailMax: 254,
  messageMin: 1,
  messageMax: 4000,
  organisationMax: 150,
  phoneMax: 30,
} as const;

export const MEDIA_UPLOAD_LIMITS = {
  imageMaxBytes: 5 * 1024 * 1024,
  pdfMaxBytes: 15 * 1024 * 1024,
  allowedImageMimeTypes: ['image/jpeg', 'image/png', 'image/webp'] as const,
  allowedDocumentMimeTypes: ['application/pdf'] as const,
} as const;

export const CATALOGUE_PAGE_SIZE = 12;
export const ADMIN_TABLE_PAGE_SIZE = 25;

export interface TaxonomyTerm {
  id: string;
  key: string;
  label: string;
  order: number;
  kind: 'category' | 'brand' | 'service-group';
}

export interface ProductPayload {
  name: string;
  slug: string;
  categoryId: string;
  brandId: string;
  aliases: string[];
  summary: string;
  useCases: string[];
  relatedServiceIds: string[];
  assetIds: string[];
}

export interface ServicePayload {
  name: string;
  slug: string;
  primaryGroup: ServiceGroupKey;
  summary: string;
  problem: string;
  scope: string[];
  exclusions: string[];
  preparationList: string[];
  relatedProductIds: string[];
}

export interface ReferenceClearance {
  nameApproved: boolean;
  logoApproved: boolean;
  claimsApproved: boolean;
  evidenceNote?: string;
  reviewDate?: string;
}

export interface ClientReferencePayload {
  organisationName: string;
  sector: SectorKey;
  assetId?: string;
  clearance: ReferenceClearance;
}

export interface GlobalSettingsPayload {
  companyName: string;
  email: string;
  phones: string[];
  showOffices: boolean;
  titleSuffix: string;
  redirects: Array<{ from: string; to: string }>;
}

export interface MediaAsset {
  id: string;
  filename: string;
  mimeType: string;
  sizeBytes: number;
  title: string;
  source: string;
  permission: string;
  altText: string;
  decorative: boolean;
  scanState: 'verified' | 'quarantined' | 'rejected';
  previewUrl?: string;
  width?: number;
  height?: number;
  pageCount?: number;
}

export interface ContentRevision<TPayload = Record<string, unknown>> {
  id: string;
  recordId: string;
  sequence: number;
  parentRevisionId: string | null;
  restoredFromRevisionId: string | null;
  authorId: string;
  authorName: string;
  createdAt: string;
  action:
    | 'created'
    | 'saved'
    | 'submitted'
    | 'returned'
    | 'approved'
    | 'published'
    | 'withdrawn'
    | 'restored';
  state: WorkflowState;
  reviewComment?: string;
  payload: TPayload;
}

export interface ContentRecord<TPayload = Record<string, unknown>> {
  id: string;
  type: RecordType;
  title: string;
  slug: string;
  source: string;
  currentRevisionId: string;
  liveRevisionId: string | null;
  state: WorkflowState;
  updatedAt: string;
  updatedBy: string;
  revisions: ContentRevision<TPayload>[];
}

export interface EnquiryPayload {
  requestKey: string;
  type: EnquiryType;
  name: string;
  email: string;
  organisation?: string;
  phone?: string;
  message: string;
  productSlug?: string;
  productFreeText?: string;
  quantity?: number | 'not-sure';
  targetDate?: string;
  serviceSlug?: string;
  sector?: SectorKey;
  sourcePath: string;
}

export interface EnquiryReceipt {
  reference: string;
  simulated: true;
  acceptedAt: string;
  type: EnquiryType;
}

export interface DemoStateSnapshot {
  schemaVersion: 1;
  updatedAt: string;
  records: ContentRecord[];
  taxonomies: TaxonomyTerm[];
  assets: MediaAsset[];
  staff: DemoPersona[];
  settings: GlobalSettingsPayload;
}

export function canPublish(role: StaffRole | null): boolean {
  return role === 'administrator';
}

export function canManageSettingsOrStaff(role: StaffRole | null): boolean {
  return role === 'administrator';
}

export function canEditDrafts(role: StaffRole | null): boolean {
  return role === 'administrator' || role === 'editor';
}

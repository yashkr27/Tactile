# Tactile website • Implementation specification

Draft 0.3 · 23 December 2026 · Based on [requirements v0.5](Tactile_Website_Requirements.md)

## Phase boundary

V1 includes all 19 interactive demo templates. Follow the [local simulation contract](../AGENTS.md) and [delivery plan](IMPLEMENTATION_PLAN.md). Visitors can open their mail app, copy an enquiry or call via the device. All real authentication, persistent server operations, delivery and production checks below belong to optional V2. Public and staff views share a browser-local store.

## Before writing code

1. Find the target route below. Read its linked spec.md in full. That file is the source of truth for the page’s composition, interactions, states and tests.
2. Apply this file for shared components, data contracts and access. Apply [design.md](design.md) for typography, colour, spacing and responsive defaults. Use the [content library](Tactile_Content_Library.md) for copy and the company profile for disputed facts.
3. If a page conflicts with a shared requirement, resolve the decision in the relevant Markdown files before coding. Never loosen access, privacy or publication checks through a local override. Record scope changes in the requirements.
4. New route types require their own folder, spec.md, index entry and acceptance tests before implementation. Dynamic records share their template. Dialogs, tabs and filtered states belong to their parent page.
5. Review the checklist against the build. Keep implementation and spec changes together. Unchecked acceptance items are tests to perform, not evidence of a working build.

This is the initial proposed baseline. A stack, CMS vendor and hosting provider have not been selected. The content library and requirements are snapshots for this release. Keep them in sync with approved revisions.

## Route and component index

The order in the last column is the default reading order inside the shared shell. Braces denote dynamic segments. Each link opens a separate page specification.

| Page | Route | Local components |
| --- | --- | --- |
| [Home](public/home/spec.md) | `/` | Hero, CategoryGrid, ServiceProcess, ClientGrid, AdviceLink |
| [Product catalogue](public/products/spec.md) | `/products` | ProductSearch, CategoryFilter, ResultSummary, ProductCard, Pagination |
| [Product detail](public/product-detail/spec.md) | `/products/{slug}` | ProductHeader, UseCaseList, ResourceLinks, RelatedServices |
| [Services](public/services/spec.md) | `/services` | ServiceJumpLinks, ServiceGroup, ServiceCard, AdviceLink |
| [Service detail](public/service-detail/spec.md) | `/services/{slug}` | ServiceIntro, ScopeList, PreparationList, RelatedProducts |
| [Industries](public/industries/spec.md) | `/industries` | SectorNav, SectorSection, ReferenceList, SectorEnquiry |
| [About Tactile](public/about/spec.md) | `/about` | CompanyIntro, MissionValues, DeliverySteps, CredentialPanel |
| [Contact and quotes](public/contact/spec.md) | `/contact` | ContactBlock, EnquiryType, EnquiryFields, PrivacyLink, EmailDraft, CopyFallback |
| [Privacy notice](public/privacy/spec.md) | `/privacy` | NoticeHeading, NoticeBody, PrivacyContact |
| [Page not found](public/not-found/spec.md) | `unmatched public URL` | MissingPage, RecoveryLinks |
| [Staff sign-in](admin/sign-in/spec.md) | `/admin` | IdentityStep, FactorStep, SessionRedirect |
| [Admin dashboard](admin/dashboard/spec.md) | `/admin/dashboard` | WorkCounts, ReviewQueue, RecentChanges, QuickActions |
| [Content list](admin/content/spec.md) | `/admin/content` | ContentToolbar, RecordTable, CreateRecord, ArchiveDialog |
| [Content editor](admin/editor/spec.md) | `/admin/content/{id}` | RecordHeader, FieldGroups, MetadataPanel, DraftActions, DecisionBar |
| [Private preview](admin/preview/spec.md) | `/admin/preview/{revision}` | PreviewBar, ViewportControl, PreviewCanvas |
| [Media library](admin/media/spec.md) | `/admin/media` | AssetToolbar, UploadPanel, AssetInspector, UsageDialog |
| [Revision history](admin/history/spec.md) | `/admin/content/{id}/history` | RevisionList, RevisionDiff, RestoreDialog |
| [Staff access](admin/staff/spec.md) | `/admin/staff` | StaffList, InviteDialog, RoleDialog |
| [Site settings](admin/settings/spec.md) | `/admin/settings` | GlobalDetails, SearchDefaults, RedirectList, RecoveryStatus |

## Shared component contracts

| Component | Responsibility |
| --- | --- |
| Hero illustrations | Home uses the fingerprint and About uses the bridge. Products, Services, Industries and service details use the server with a faint travelling signal and a matching light at its destination. Follow the [motion rules](design.md) for playback and reduced motion on all screen sizes. |
| PublicShell | SkipLink, SiteHeader, Main, SiteFooter. Include Breadcrumbs on nested detail routes. Use one main landmark and H1. |
| SiteHeader | Wordmark links home. Products, Services, Industries, Clients (/#clients), About and Contact use canonical paths. Request a quote targets /contact?type=quote. MobileMenu manages focus, Escape, close and route changes. |
| SiteFooter | Original logo on white, company overview, grouped links, office addresses, fixed profile contacts and Privacy. Defaults are info@tactilesoftware.in, +91 9793203322 and +91 9830131018. Derive tel links from the displayed numbers. |
| Breadcrumbs | Linked parents and current page label. Keep Back behaviour independent from breadcrumb navigation. |
| AuthShell | Compact brand, secure login and recovery help. Never render private navigation before session checks. |
| AdminShell | StaffSidebar, mobile navigation, page heading, account role and SignOut. Both roles see Dashboard, Content and Media. Administrator also sees Staff and Settings. |
| PreviewShell | Private toolbar and isolated page renderer. No trackers, delivery calls, public cache or indexing. |
| Button, TextLink | Use links for navigation and buttons for commands. Prevent duplicate pending actions. Restore focus after completion. |
| FormField, ErrorSummary | Associate each control with label, hint and error. On invalid submit announce summary and focus the first invalid input. |
| StatusBadge, LiveMessage | Visible words alongside semantic colour. Announce count changes and saved states without interrupting typing. |
| LoadingState, EmptyState, ErrorState | Reserve final layout while loading. Distinguish zero records from failures. Keep existing data on refresh failure, explain staleness and provide Retry. |
| ConfirmDialog, MediaPicker | Follow the design dialog contract. Confirm destructive commands against the named record. A cancelled selection never changes saved values. |
| Metadata | Title, description, canonical and approved sharing image. Canonicalise filters to the listing. Exclude admin, previews, errors, draft records and staging from indexing. |

## Content model

| Entity | Required data and invariants |
| --- | --- |
| Record | Stable ID, type, title, source, revision, author, timestamps, state and optional live revision pointer. Validate server-side. Use lowercase hyphenated slugs unique within route type. |
| Fixed page | Singleton per public page except dynamic details and static 404. Fields mirror component rows in the page spec. Order is fixed except explicitly editable groups. Only allow sanitised rich text and known link types. |
| Product | Name, slug, category ID, brand ID, aliases, summary, use cases, related service IDs and optional cleared asset IDs. Brand-only listings use this same template. |
| Service | Name, slug, primary group, summary, problem, scope, optional exclusions, preparation list and related product IDs. |
| Taxonomy | Category, brand or group has label, unique key and display order. Separate security subgroups may roll up to one catalogue group. Resolve references by ID. |
| Reference | Organisation name, sector, separate permissions for name, logo and claims, evidence and review date. Missing clearance means omit. |
| Asset | ID, verified type, file size, storage reference, title, source, permission, alt or decorative flag, scan state and usage links. Protect private originals and draft downloads. |
| Global settings | Verified contacts, office visibility, navigation, metadata defaults and redirects. Keep delivery secrets outside editable content. |
| Revision | Immutable snapshot, parent, actor, time, action, review comment and optional restored-from ID. Keep publication events distinct from working changes. |

## Permissions and state changes

Use individual staff sign-in and a second factor. Expect one administrator and optionally one editor. Enforce every action on the server, including file retrieval. No self-registration. No third role. No access to customer enquiries follows from a CMS role.

| Operation | Editor | Administrator |
| --- | --- | --- |
| Read history, preview, edit content, upload media, submit | Yes | Yes |
| Return with comments, approve, publish, withdraw, restore or archive | No | Yes |
| Remove unused media, change site settings or staff access | No | Yes |

A draft moves to In review on submission. An administrator returns it to Draft with a comment or approves that revision. Publish switches the live pointer only if the approved revision is still current. One administrator may complete every step alone. Editing an approved item creates a new draft. The current public version remains visible until replaced or withdrawn. Recheck permissions and dependencies at publication. Record each transition. Refresh rendered pages, listings, sitemap and search within five minutes. Preserve the old route with a permanent redirect after an approved slug change.

## Integration boundaries

- Public reads return only published fields. Keep private notes, drafts and approval evidence off public responses. Distinguish missing records (404) from unavailable services (503). Render the same public template for all records of a type.
- Staff commands require an active authorised session and current revision. Return a conflict on concurrent edits. Preserve input and offer reload or comparison. Validate origin and protect state changes against forged requests. Keep credentials server-side.
- Enquiry submission validates the Contact schema on both sides. Send only the allowed fields, internal context IDs, a path without query parameters and a unique request key. Use a durable deduplication record and provider idempotency where available. Retry the same payload with the same key. A changed payload creates a new request. Return a reference after provider acceptance. Alert the operator on later delivery failures.
- Distinguish validation, throttling and temporary delivery errors. Rate limits and retention require owner approval. Never send personal data, request bodies, raw search terms or private previews to analytics. Count catalogue searches, quote starts, accepted enquiries and failures separately.
- Back up content, settings, revisions and media daily. Recovery drill: restore a snapshot into isolated staging, disable indexing and outbound mail, check one page, private draft, asset and role, record results and verify rollback. Keep production recovery restricted to the designated operator.

## Release checks

Run N01–N09, C01–C05, E01–E05, A01–A10 and Q01–Q06 in the requirements. Verify legacy routes, accessibility, privacy, delivery, production HTTPS and rollback. Scan public assets and metadata for obsolete joint branding. Use synthetic enquiry data. Exclude checkout, ticketing, CRM, customer accounts and live chat from this baseline.

Before launch, confirm catalogue inventory, asset rights, company spelling, approved inbox and backup owner, retention, privacy wording, hosting and CMS platform. Font selection, upload limits and layout values are proposed design decisions. No site deployment or external messaging is part of this documentation package.

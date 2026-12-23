# Tactile website requirements

Draft 0.5 for review • 23 December 2026 • tactilesoftware.in

## V1 • Public and admin design demo

Review ten public and nine admin templates against [design.md](design.md). Use [browser-local simulations](../AGENTS.md) for login, editing and publication. Real services and production infrastructure remain out of scope.

### Public design revision • 24 December 2026

Use the 15 profile-listed names and client marks under Our clients. Keep vendor logos with their products. No endorsements, inferred purchases or partnership badges. Use the office addresses from the website and general contacts from the profile. Replace public simulations with a visitor-controlled email draft and copy fallback. Keep the staff workspace isolated from enquiry data. Verify mark usage, privacy wording and staff removal or protection before launch.

## Static delivery option

The demo can lead to a static public site with file-based updates and direct contact links. It requires no staff portal, application database or database administrator. Exclude all demo screens and simulated actions from production. Functional CMS requirements below apply only if selected.

## V2 • Optional functional website and CMS

Help a buyer identify a suitable product or service and send Tactile enough information to begin a useful conversation. A visitor who already knows a product name should be able to request a quote directly. Someone who only knows the problem should be able to ask for advice.

## Confirmed business context

Tactile Software & Solutions Pvt. Ltd. has served institutions and businesses across India since 2017. The website must represent Tactile independently. Use Tactile_Company_Profile.pdf as the primary authority and Tactile_Content_Library.md v1.0 for reusable copy. The existing website supplements those sources.

## Who the website serves

| Audience | Example task to support |
| --- | --- |
| Academic and research teams | A lab coordinator needs statistical software for a class. Find suitable tools and request licensing advice for 40 students. |
| Government and public sector buyers | A procurement officer needs a supplier for several locations. Review capabilities, then share scope and a procurement deadline. |
| Business IT teams | An IT manager wants to secure devices across branches. Explore endpoint protection and ask about implementation support. |
| Existing customers | Find a phone number or email address quickly and identify the product or service that needs attention. |

## Proposed V2 scope

Launch an English-language, mobile-friendly public website with a searchable catalogue, service descriptions, company information and an enquiry form. Include a private admin area with a content management system (CMS) so staff can update the site without changing code.

Defer checkout, customer accounts, support ticket tracking and live chat unless a business owner confirms a launch need.

## How to read this draft

V1 uses the visual parts of N01–N09, C01–C05, E01–E05, A01–A09 and Q01–Q02 for design review. Live administration, backup and integration checks below apply only to the CMS path. The existing design system governs both phases.

---

# Pages and navigation

Give buyers two clear starting points. Products answers “Do you supply this software?” Services answers “Can you help us solve this problem?” Both paths lead to the same enquiry process.

| ID | Page or component | Acceptance test |
| --- | --- | --- |
| N01 | Shared navigation | From every public page, reach Products, Services, Industries, Clients, About and Contact. The logo returns home. A keyboard user can open and close the mobile menu. |
| N02 | Home • / | The opening section identifies Tactile, its offer and audience. “Explore products” opens the catalogue and “Request a quote” opens the enquiry form. |
| N03 | Products • /products | Search by name or filter by category. Each result gives a short use case and links to a specific product or brand. |
| N04 | Product detail • /products/{slug} | Show the name, category, intended use and related services. “Request a quote” carries the selected item into the form. |
| N05 | Services • /services | Group services by customer need. Each detail page at /services/{slug} explains the problem, scope and next step, with a relevant enquiry link. |
| N06 | Industries • /industries | Include education, government, public sector and corporate sections. Each points to relevant capabilities without implying unverified client work. |
| N07 | About • /about | Present the company name, founding year, reach, mission and approach. Display only cleared references and credentials. |
| N08 | Contact • /contact | Offer the enquiry form, clickable telephone numbers and email. Show office details only after confirmation. |
| N09 | Privacy and errors | Link /privacy in the footer and form. An unknown URL returns a 404 page with routes to Home, Products and Contact. |

## Navigation test

On a phone, start at Home, find a research tool, open its details and request a quote. Return to the catalogue with Back. The previous search and filter should still be visible.

---

# Catalogue and content rules

Treat the content library as a starting inventory. It contains 16 service descriptions and 15 client references. Review each item before publication. A portfolio listing alone does not establish a current reseller authorisation.

## Proposed catalogue groups

| Group | Examples for review |
| --- | --- |
| Software and cloud | Microsoft, Red Hat, AWS and Microsoft Azure |
| Design and publishing | Adobe, Autodesk, CorelDRAW and Chaos V-Ray |
| Research and analysis | STATISTICA, Wolfram, NetSim and Esri |
| Security and networking | Fortinet, Cisco, Quick Heal and Bitdefender |
| Hardware | Dell Technologies, Acer and HP |
| Conferencing | Zoom and Logitech, subject to website-only listing review |

## Publishing and discovery tests

| ID | Requirement | Acceptance test |
| --- | --- | --- |
| C01 | Search and filters | Searching “adobe” returns Adobe regardless of case. A category filter narrows results. No matches offers a reset and a general enquiry link. |
| C02 | Product records | Store a stable URL, name, brand, category, aliases, use case, source and review status. A draft item stays out of search, listings and the sitemap. |
| C03 | Service records | Map each of the 16 descriptions to a published page, a grouped section or a documented hold. Each published entry has a scope and contact action. |
| C04 | Claims and permissions | Record approval for client names, logos and partner badges separately. Remove unverified guarantees, implied endorsements and unsupported project results. |
| C05 | Independent identity | Scan visible copy, images, downloads, metadata and structured data. No former-partner branding, contacts or joint credentials may appear. |

## Update process

An editor proposes changes with a source. The administrator checks accuracy and usage rights in preview and can also prepare and publish updates independently. Publish only approved entries and retain the previous version for rollback.

---

# Enquiries and quote requests

Use one form for product quotes, service enquiries and general questions. The visitor can change the enquiry type without losing details already entered.

| Field | Proposed behaviour |
| --- | --- |
| Required | Name, email, enquiry type and message. Accept personal or institutional email addresses. Reject whitespace-only entries. |
| Optional | Organisation and phone. For quotes, offer product, number of users or devices, and target date. Allow “Not sure” for quantity. |
| Context | Prefill the selected product or service and make it editable. Include its page path with the request. Exclude tracking parameters. |
| Privacy | Explain how the details will be used and link the privacy notice. Do not collect files, passwords or payment information. |

## Submission tests

| ID | Scenario | Expected result |
| --- | --- | --- |
| E01 | Invalid input | Check fields in the browser and on the server. Show a specific inline error, focus the first invalid field and preserve the other values. |
| E02 | Valid enquiry | Send the enquiry to the confirmed inbox. Show a reference only after the delivery service accepts it. Verify receipt in an end-to-end test. |
| E03 | Duplicate or abusive traffic | Repeated clicks on one submission produce one enquiry. Limit excessive requests and provide a recovery message. |
| E04 | Delivery failure | Preserve the draft, offer retry and show direct contacts. Avoid a false success message. Alert the operator if accepted mail later fails. |
| E05 | Data handling | Keep credentials on the server. Exclude messages and personal details from URLs, analytics and application logs. Test using synthetic data. |

## Default contact block

info@tactilesoftware.in  •  +91 9793203322  •  +91 9830131018

Use these profile contacts on all pages. Confirm the form recipient and a backup owner before launch. The public email is the proposed destination for testing once authorised.

---

# Admin portal and CMS

V2 must let authorised Tactile staff manage public content without editing code or requesting a developer deployment. The proposed entry point is /admin. Keep staff tools separate from public navigation.

## Staff roles and proposed permissions

The CMS supports exactly two roles for a team of one or two people. One administrator can run the site alone. A second person can use an individual editor account. CMS permissions do not include access to customer enquiries.

| Role | Permitted actions |
| --- | --- |
| Editor | Create and edit drafts, manage media, preview changes and submit for review. No publishing or user management. |
| Administrator | All editor actions plus review, approval, publication, withdrawal and restoration. Manage accounts and site settings. |

## Admin acceptance tests

| ID | Feature | Pass condition |
| --- | --- | --- |
| A01 | Staff sign-in | Require individual accounts and a second factor. Block anonymous access to admin pages, previews and private data. Sign-out ends the session. |
| A02 | Access controls | Reject editor requests to publish or change roles on the server. Revoke disabled sessions and prevent removal of the last administrator. |
| A03 | Dashboard | Show drafts, reviews awaiting action and recent publications. Filter by status, content type and title. Open an item from the results. |
| A04 | Page editing | Edit homepage sections, About, Industries, privacy text, contact details and calls to action. Preview mobile and desktop layouts before publishing. |
| A05 | Catalogue | Create, edit and archive products, brands, categories and services. Require unique URLs, source and approval records. Flag broken references. |
| A06 | Media library | Upload images and PDFs. Reject unsupported files. Require alt text for informative images and block removal of media still in use. |
| A07 | Review | Saving a draft leaves the public version unchanged. The administrator can return it with comments. Further edits invalidate prior approval. |
| A08 | Publication | Only the administrator can publish an approved revision. Update search, page metadata and sitemap within five minutes. Withdrawing an item removes it from all three. |
| A09 | Revision history | Record author, time and action. Restore a prior version as a draft, review it and republish without losing later history. |
| A10 | Recovery | Back up content and media daily. Restore a sample page and its assets in staging and verify that links and permissions still work. |

---

# V2 launch criteria and decisions

## Proposed quality checks

| ID | Check | Pass condition |
| --- | --- | --- |
| Q01 | Responsive layout | At 360, 768 and 1440 pixels wide, menus, filters and forms work without clipped text or horizontal page scrolling. Test Chrome, Safari and Firefox. |
| Q02 | Accessibility | Target WCAG 2.2 AA. Complete both enquiry paths by keyboard. Check focus, labels, contrast, text alternatives and screen-reader error announcements. |
| Q03 | Performance | On Home, Products and Contact, target a median mobile Lighthouse performance score of at least 90 over three runs per page using the same settings. |
| Q04 | Search and migration | Give each public page a distinct title, description and canonical URL. Test the sitemap and permanent redirects from existing links, including /about-us/ and /contact-us/. |
| Q05 | Operations | Verify HTTPS, error alerts and rollback in staging. Disable public indexing of previews. Document how to deploy, restore and update content. |
| Q06 | Measurement | Test catalogue searches, quote starts, accepted requests and failures as separate events. Record counts without search text or contact data. |

## Decisions for Tactile

| Decision | Proposed default and owner |
| --- | --- |
| Primary action | Business owner to confirm “Request a quote” as the main action and “Discuss a requirement” for undecided buyers. |
| Launch inventory | Sales to approve the first product list, service groupings, client references and vendor claims. Hold unapproved entries. |
| Enquiry handling | Sales to confirm the inbox, backup recipient and response process. The privacy owner sets the retention period and approves the notice. |
| Editing and hosting | Project owner to confirm the CMS platform, staff assignments, hosting, domain access and recovery owners. |

## Release decision

Proceed after the business owner approves the content, the delivery team records results for N01–N09, C01–C05, E01–E05, A01–A10 and Q01–Q06, and an authorised test enquiry reaches the designated inbox. Resolve any failed checks or record an explicit exception before deployment.

# Security and privacy acceptance plan

## V1 design review

Use synthetic fields only. Admin sign-in and roles are visual examples. Never accept real credentials or include the demo portal in static production output. No credentials, file uploads, data capture, live forms, analytics or service connections. Label simulated receipts. Keep private staff data, client permissions and operational notes out of public mockups.

## V2 implementation checks

| Boundary | Control | Verification |
| --- | --- | --- |
| Identity | Individual staff accounts, second factor, no public registration, revocable sessions | Disable an account and confirm its existing session stops working. Protect the final administrator. |
| Permissions | Enforce each action server-side. Default to denying unassigned actions. | An editor can submit a draft but cannot approve, publish, restore, change roles or read private settings. |
| Drafts | Authenticate preview and asset requests. Disable shared caching and indexing. | A signed-out visitor cannot read a private revision or unpublished file. |
| Forms | Validate requests on the server. Protect state changes against forgery. Limit abuse and duplicate submissions. | Repeat a synthetic request and confirm one delivery. Verify the failure view does not claim success. |
| Media | Check actual type, limits and permissions. Quarantine pending files. Sanitize content before rendering. | Mismatched uploads cannot be published. A retained revision protects its media. |
| Data | Use HTTPS and restricted storage. Keep secrets out of source and browser bundles. Separate delivery data from CMS access. | Inspect staging logs and metrics for synthetic contact values. Verify approved deletion and retention behaviour. |
| Recovery | Separate staging and production. Back up media and records daily. Restrict restoration and disable outbound staging mail. | Restore a page, a private draft and its image. Record results, owner and recovery time. |

Before launch assign owners for staff recovery, incident response, backup checks and deletion requests. If a credential is exposed, revoke it, rotate the secret, review affected access and document the incident privately. Do not place incident details or personal data in public issues.

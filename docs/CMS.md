# CMS decision and editorial workflow

**V1 interactive demo • V2 CMS optional.** Simulate editing locally under [AGENTS.md](../AGENTS.md). If the company chooses static delivery, omit the CMS entirely. The nine [admin specifications](admin/) describe the desired result independently of the vendor.

## Build or adopt

| Option | Benefit | Responsibility |
| --- | --- | --- |
| Custom CMS | A small interface tailored to Tactile’s two roles and catalogue. No CMS licence required. | Build and maintain forms, permissions, previews, media handling, version comparisons, recovery and audit trails. Reuse established authentication and storage services. |
| Self-hosted Payload | MIT-licensed core with an administration interface, drafts and version history. No mandatory core subscription. | Configure access and collections. Validate MFA, private previews, approval tied to a revision and custom screens. Maintain upgrades and hosting. |

[Payload licensing](https://payloadcms.com/get-started) · [Versions](https://payloadcms.com/docs/versions/overview) · [Drafts](https://payloadcms.com/docs/versions/drafts)

Both options need a plan for hosting, database, media, backups and ongoing maintenance. Compare recurring costs separately from engineering time. Optional commercial services are outside the baseline.

## Editorial model

- Administrator manages settings and staff, reviews, approves, publishes, withdraws and restores. An administrator can run the site alone.
- Editor writes drafts, manages uploads and submits for review. No publish, restore, account management or global settings access.
- Fixed pages use structured sections. Repeating records include products, services, categories, brands and cleared references. Keep permissions evidence private. Neither role automatically receives customer messages.

## V2 decision test

Use a single product as the trial. Edit its description and image, preview at phone width, submit, review and publish. Verify an editor cannot publish through a direct request. Edit after approval and confirm a fresh approval is required. Restore an older version as a new draft. Verify public search updates within five minutes and the earlier history survives.

Prefer the option that passes these checks with the lowest ongoing effort for two staff. Document any missing workflow, custom code required, estimated operating cost and export process before committing to a platform.

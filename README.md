# Tactile

Public website, staff CMS and supporting API for Tactile Software & Solutions Pvt. Ltd.

This repository currently contains the documentation baseline. Application code and the build toolchain have yet to be added.

## Current scope

**V1 is a design demo for ten public and nine admin templates.** Start with the [delivery plan](docs/IMPLEMENTATION_PLAN.md) and [contributor instructions](AGENTS.md). The planned interactive admin demo uses browser-local sample content. Enter at `/admin` and continue to `/admin/dashboard`. The company can choose a static public site after the demo. A working CMS, PostgreSQL and integrations are optional V2 decisions. The original [design system](docs/design.md) remains in effect.

## V2 planning documents

[Technology choices](docs/TECH_STACK.md) · [CMS options](docs/CMS.md) · [Persistence](docs/DATABASE.md) · [API contracts](docs/API.md) · [Security and privacy](docs/SECURITY.md)

## Start here

1. Read [the monorepo architecture](ARCHITECTURE.md) before creating files.
2. Review [functional requirements](docs/Tactile_Website_Requirements.md) and [the master specification](docs/spec.md).
3. Open the target page’s spec.md from the master index. It governs that page’s implementation and tests.
4. Apply [the design system](docs/design.md) and use the [content library](docs/Tactile_Content_Library.md) for approved copy.

The baseline covers [10 public templates](docs/public/) and [9 CMS templates](docs/admin/). The two CMS roles are Administrator and Editor. See the architecture for the complete URL-to-folder mapping and the change checklist.

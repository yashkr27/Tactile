# Media library

**V1 • Interactive demo.** Use sample data and the [browser simulation rules](../../../AGENTS.md). Real authentication and server operations remain optional V2 work. [Delivery plan](../../IMPLEMENTATION_PLAN.md)

**Route** `/admin/media` · **Access** AdminShell · Administrator and Editor  
**Requirements** A06 C04 · Q01, Q02 · [Master contracts](../../spec.md) · [Design](../../design.md) · [Requirements](../../Tactile_Website_Requirements.md)

## Visitor goal

Find, upload and reuse approved images and PDF documents.

## Components in reading order

| Order | Component | Inputs, behaviour and output |
| --- | --- | --- |
| 1 | AssetToolbar | Search filename and filter by file type or usage. Support page mode and a picker dialog that returns a stable asset ID to the editor. |
| 2 | UploadPanel | Allow JPEG, PNG and WebP up to 5 MB and PDF up to 15 MB as proposed limits. Verify actual type and size on the server. Quarantine until checks pass. |
| 3 | AssetInspector | Display preview, dimensions or page count, size, source, rights, alt text and usage. Allow an explicit decorative flag. Require a descriptive title for PDFs. |
| 4 | UsageDialog | List referencing records. Only administrators may remove unreferenced files after confirmation. Protect files needed by retained revisions. |

## Exceptional states

Show per-file errors and retry. Block use of unverified files. Replacing a file creates a new asset ID without altering live content.

## Responsive behaviour

Use a responsive thumbnail grid. Show details beside the grid on desktop and in a full-width panel on phones.

## V1 visual review

- [ ] Show the specified components and exceptional states as design frames at 360, 768 and 1440px. Check local interactions and reset. Confirm no real credentials, uploads or server writes.

## Optional V2 functional checklist

- [ ] Upload a mismatched file and verify it cannot be selected.
- [ ] Block an informative image without alt text. Accept a decorative image with empty alt.
- [ ] Attempt to remove a live logo and verify the usage list explains the block.
- [ ] Verify focus order and visible labels at 360px, 768px and 1440px. Test the shared shell and error states before sign-off.

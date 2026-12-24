# About Tactile

**V1 • Interactive demo.** Use shared sample content and [local simulations](../../../AGENTS.md). External services and server tests are deferred. [Delivery plan](../../IMPLEMENTATION_PLAN.md)

**Route** `/about` · **Access** PublicShell · Published records only  
**Requirements** N07 C04 C05 · Q01, Q02 · [Master contracts](../../spec.md) · [Design](../../design.md) · [Requirements](../../Tactile_Website_Requirements.md)

## Visitor goal

Establish the company’s identity, history, audience and working approach.

## Components in reading order

| Order | Component | Inputs, behaviour and output |
| --- | --- | --- |
| 1 | CompanyIntro | Pair an illustrated Eastern India hero and enquiry link with the full legal name, founding year 2017, India coverage and Eastern India presence from the company profile. |
| 2 | MissionValues | Show the approved vision, mission and four practical values from the content library. |
| 3 | DeliverySteps | Explain selection, procurement, integration and ongoing support as an ordered sequence. |
| 4 | CredentialPanel | Link to the homepage client gallery. Link to /industries and /contact independently of reference availability. |

## Hero illustration

The boat moves slowly across the river with a slight rise and fall. The birds glide and flap at different times. Keep the bridge, skyline and text still. Use page-level SVG groups so playback follows the page controls. Preserve the original composition when reduced motion is enabled and allow the visitor to start playback explicitly.

## Exceptional states

Hide an empty credential panel. Do not substitute fabricated statistics, testimonials or placeholder partner logos.

## Responsive behaviour

Limit narrative to 68 characters per line on wide screens. Stack values and delivery steps in reading order on phones.

## Acceptance checklist

- [ ] Check for smooth movement and loop transitions on desktop and mobile. Confirm the illustration stays still with reduced motion.
- [ ] Check the year and legal name against the profile, including search metadata.
- [ ] Remove all clearances and verify the mission and contact path remain usable.
- [ ] Verify focus order and visible labels at 360px, 768px and 1440px. Test the shared shell and error states before sign-off.

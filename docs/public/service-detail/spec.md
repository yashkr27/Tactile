# Service detail

**V1 • Design only.** Illustrate this page and its states with sample content. Simulate actions. Runtime behaviour and functional tests below are V2. [Delivery plan](../../IMPLEMENTATION_PLAN.md)

**Route** `/services/{slug}` · **Access** PublicShell · Published records only  
**Requirements** N05 C03 · Q01, Q02 · [Master contracts](../../spec.md) · [Design](../../design.md) · [Requirements](../../Tactile_Website_Requirements.md)

## Visitor goal

Explain the work a client can request and the information needed to begin.

## Components in reading order

| Order | Component | Inputs, behaviour and output |
| --- | --- | --- |
| 1 | ServiceIntro | Use the service name and a customer problem as the opening. “Discuss this service” opens /contact?type=service&service={slug}. |
| 2 | ScopeList | Show approved activities and scope boundaries as separate lists. Do not imply fixed timelines or service guarantees. |
| 3 | PreparationList | Suggest relevant inputs such as site count, existing tools and intended users. Never request credentials. |
| 4 | RelatedProducts | Show published products only. Provide an independent return link to /services. |

## Exceptional states

Missing published service returns 404. Empty optional lists disappear. Preserve the enquiry path without related products.

## Responsive behaviour

Keep problem and scope first. Put related items beneath the body on phones and in a side column on desktop.

## Acceptance checklist

- [ ] Open a cybersecurity fixture and verify its name survives the transition to Contact.
- [ ] Remove every product reference and check that the enquiry action remains.
- [ ] Verify focus order and visible labels at 360px, 768px and 1440px. Test the shared shell and error states before sign-off.

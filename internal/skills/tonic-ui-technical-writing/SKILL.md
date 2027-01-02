---
name: tonic-ui-technical-writing
description: Write, translate, or review repository documentation, including component guides and API references. Apply ASD-STE100 principles to English README files, guides, API documentation, and contributor instructions.
---

# Technical writing

For example or playground parity, use [Component review](../tonic-ui-component-review/SKILL.md). A wording review does not authorize changes to interactions or controls.

Change only what the task requires in existing examples. Do not refactor them unless requested or necessary to preserve behavior. For example, keep an existing `aria-label` instead of adding an ID and `aria-labelledby` during a component migration. Report unrelated issues separately.

Use ASD-STE100 as a style guide for English documentation. Do not claim formal conformance without a review against the standard.

- Use short, active sentences. Start each instruction with a direct verb. Give one instruction per sentence. Use numbered steps when order matters.
- Put the condition before the action. Use common words and one term for each concept. Describe actions and results instead of using idioms.
- Keep exact product terms, UI labels, API names, commands, and paths. Preserve technical facts, warnings, step order, and source attribution. Do not simplify quoted text or test data.
- If a document has translations, use its English source for comparison. Keep sections, links, and images aligned. Follow the repository's localization rules.

Before completion, check instructions against the code or product. Check commands, labels, and local links.

## Link to related components

In a component guide, describe the current component's purpose in the introduction. Add `## Related components` only when readers need to choose between similar components. Place it after Accessibility, if present, and before the API section or footer. If neither exists, put it last.

Use one bullet per alternative: link its public name to its guide, then add an em dash and a short task that distinguishes it. Do not list components just because a demo imports them. Check the links in the rendered guide.

## Write component API references

Apply these rules to separate component API pages and inline API sections in guides.

- Describe the public contract. Give each component-specific prop's type, accepted values, default, and observable effect. Explain precedence, dependencies, and unsupported combinations when relevant.
- Describe inherited props only when their behavior or target differs from the base component. Do not repeat standard behavior or describe internal implementation details.
- Keep usage examples, customization recipes, visual specifications, and design rationale in the guide. Include a dimension in the API only when it defines a prop value, default, or constraint.
- Add sections beyond Props only when they clarify a component-specific contract.

## Document design specifications

When a component guide includes design constraints, use one `## Design specifications` section after the usage examples and FAQs, before `## Accessibility` and the API or Props section. Do not nest it under an example or recipe.

For size limits, start with `### Dimensions`. Show a table by part or layout. Name the viewport and units, distinguish fixed values from minimums and maximums, and omit unspecified dimensions. Explain which limits apply by default and which the example sets. Describe narrow-screen and overflow behavior, then show the live example. Use additional H3 headings only for other documented constraints.

## Size option buttons in interactive examples

For mutually exclusive options, show the current selection. Set the same `minWidth` on each button in a group so that short labels do not produce narrow buttons.

| Width | Token | Default size | Recommended use |
| --- | --- | --- | --- |
| Narrow | `12x` | 48px | Numbers, abbreviations, and short labels such as `0`, `sm`, and `row` |
| Regular | `16x` | 64px | Common words and CSS values such as `auto`, `inside`, and `160px` |
| Wide | `20x` | 80px | Medium-length labels such as `default`, `vertical`, and `primary` |
| Extra wide | `24x` | 96px | Longer labels such as `contained`, `horizontal`, and `secondary` |

Use `16x` (Regular) by default. Choose the minimum width based on the typical label length in the group. Let a single long label expand its button instead of increasing the minimum for the entire group.

Set `maxWidth: '100%'` and `flexWrap: 'wrap'` on the group. On narrow screens, check that the group fits inside the preview and that all labels remain visible.

These recommendations apply to documentation examples only. Do not change component defaults to match them.

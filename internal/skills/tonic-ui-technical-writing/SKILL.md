---
name: tonic-ui-technical-writing
description: Write, translate, or review repository documentation. Apply ASD-STE100 principles to English README files, guides, API documentation, and contributor instructions.
---

# Technical writing

For example or playground parity, use [Component review](../tonic-ui-component-review/SKILL.md). A wording review does not authorize changes to interactions or controls.

Use ASD-STE100 as a style guide for English documentation. Do not claim formal conformance without a review against the standard.

- Use short, active sentences. Start each instruction with a direct verb. Give one instruction per sentence. Use numbered steps when order matters.
- Put the condition before the action. Use common words and one term for each concept. Describe actions and results instead of using idioms.
- Keep exact product terms, UI labels, API names, commands, and paths. Preserve technical facts, warnings, step order, and source attribution. Do not simplify quoted text or test data.
- If a document has translations, use its English source for comparison. Keep sections, links, and images aligned. Follow the repository's localization rules.

Before completion, check instructions against the code or product. Check commands, labels, and local links.

## Document design specifications

When a component guide includes design constraints, use one `## Design specifications` section after the usage examples and FAQs, before `## Accessibility` and the API or Props section. Do not nest it under an example or recipe.

For size limits, start with `### Dimensions`. Show a table by part or layout. Name the viewport and units, distinguish fixed values from minimums and maximums, and omit unspecified dimensions. Explain which limits apply by default and which the example sets. Describe narrow-screen and overflow behavior, then show the live example. Use additional H3 headings only for other documented constraints.

## Size option buttons in interactive examples

For mutually exclusive options, show the current selection. Set the same `minWidth` on each button in a group so that short labels do not produce narrow buttons.

| Minimum width | Default size | Recommended use |
| --- | --- | --- |
| `12x` | 48px | Compact: numbers, abbreviations, and short labels such as `0`, `sm`, and `row` |
| `16x` | 64px | Default: common words and CSS values such as `auto`, `inside`, and `160px` |
| `20x` | 80px | Medium: labels such as `default`, `vertical`, and `primary` |
| `24x` | 96px | Wide: labels such as `contained`, `horizontal`, and `secondary` |

Start with `16x`. Choose the minimum width based on the typical labels in the group, not the component or playground. Use `12x` for short labels. Increase to `20x` or `24x` only when the group needs a wider minimum. Let a single long label expand its button instead of increasing the minimum for the entire group.

Set `maxWidth: '100%'` and `flexWrap: 'wrap'` on the group. On narrow screens, check that the group fits inside the preview and that all labels remain visible.

These recommendations apply to documentation examples only. Do not change component defaults to match them.

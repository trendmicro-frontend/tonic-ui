---
name: tonic-ui-technical-writing
description: Write, translate, or review repository documentation. Apply ASD-STE100 principles to English README files, guides, API documentation, and contributor instructions.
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

## Document design guidelines

Add one `## Design guidelines` section only when readers need to find design recommendations or constraints independently of the examples and API reference. Keep guidance that applies only to one example beside that example. Omit the section if the guide already covers the necessary guidance where readers need it. Do not add a separate `Design specifications` section.

Place the section after the examples and FAQs, before `## Accessibility` and the API or Props section. Add H3 headings only for topics that need their own heading, such as `Composition`, `Layout`, `Dimensions`, `Appearance and states`, `Interaction`, or `Content`. Keep keyboard and focus requirements in `## Accessibility`.

A specification link is optional. Include it only if readers need the source to understand or verify the guidance. Start with `Specification:` and a descriptive Markdown link to the verified source for the component or variant. If the source is needed but you cannot verify the target, flag the missing reference for review instead of guessing the URL.

For a size table, use `### Dimensions`. Group values by part or layout. Name the viewport and units, distinguish fixed values from minimums and maximums, and omit unspecified dimensions. Distinguish design constraints, theme token values, component defaults, and example settings. Describe narrow-screen and overflow behavior when applicable. Link to an existing example instead of duplicating it.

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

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

## Size option buttons in interactive examples

For mutually exclusive options, show the current selection. Set the same `minWidth` on each button in a group so that short labels do not produce narrow buttons.

| Minimum width | Default size | Recommended use |
| --- | --- | --- |
| `12x` | 48px | Numbers, abbreviations, and short labels such as `0`, `sm`, and `row` |
| `15x` | 60px | Common words and CSS values such as `inside` and `160px` |
| `20x` | 80px | Longer labels that benefit from a wider minimum |

Choose the smallest suitable minimum width for the group's labels, not the component or playground. Let longer labels expand to fit their content. Set `maxWidth: '100%'` and `flexWrap: 'wrap'` on the group. On narrow screens, check that the group fits inside the preview and that all labels remain visible.

These recommendations apply to documentation examples only. Do not change component defaults to match them.

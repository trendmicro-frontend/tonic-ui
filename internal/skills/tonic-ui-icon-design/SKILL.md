---
name: tonic-ui-icon-design
description: Design, redraw, or review Tonic UI SVG icons for @tonic-ui/react-icons. Use for icon geometry, filled and outline variants, legacy redesigns, and checking whether a proposed glyph duplicates an existing icon. Not for integrating icons into applications or editing React components.
---

# Design a Tonic UI icon

Use the current repository assets as evidence. These are implementation conventions, not a claim of Figma approval. For a review, report differences without editing. For a design, return only the validated SVG assets.

| Task | Read before starting |
| --- | --- |
| All glyphs | Inspect the closest active peers in `packages/react-icons/svg/` and their generated components in `packages/react-icons/src/icons/`. |
| Package changes | Read `packages/react-icons/scripts/build-icons.mjs`, `packages/react-icons/src/SVGIcon.js`, and [repository conventions](../tonic-ui-conventions/SKILL.md) before generation. |
| Legacy redraw | Check the existing export and its consumers for meaning and compatibility only. Never use deprecated geometry as style evidence. |

## Choose references

- The `svg/` directory is flat; every `svg/*.svg` file is an active source asset. Deprecated exports come from the `deprecatedIconNames` list in `scripts/build-icons.mjs`; their components in `src/icons/deprecated/` delegate to the active component, so deprecated geometry is active geometry. Exclude deprecated exports from references and measurements.
- Identify the object and its distinguishing state. Compare at least one active silhouette and one related detail. If an existing glyph already conveys the same meaning, recommend reuse. Preserve names and deprecation status unless the request explicitly changes them.
- Design a filled and an outline variant together unless the request limits the scope. Use `name.svg` → `NameIcon` and `name-o.svg` → `NameOIcon` in the same family. Check both names for collisions before generation, including the acronym overrides in `transformIconName` (for example `url` → `URLIcon`) and the `deprecatedIconNames` list in `scripts/build-icons.mjs`.
- Keep the same silhouette, optical center, and distinguishing detail across the pair. For an internal detail, use a cutout in the filled body and a positive shape in the outline. Keep separate modifiers unchanged.

## Adapt an Agentic UX design

Use Agentic UX icons as a reference, not as the Tonic UI specification. For a 32 × 32 template, halve the geometry for the 16 × 16 viewBox, then match active Tonic UI peers at 16 px. Do not import Agentic display sizes.

- **Variants:** A 2-unit outline maps to 1 unit. If filling the body hides its meaning, try a heavier line (2.5 → 1.25 units). Adjust to the family: `circle-o.svg` has a 1.5-unit rim. Expand strokes before export.
- **Corners:** Start at 2.5 units for an inside stroke (5 on the template). Reduce for centered strokes or smaller shapes (3 → 1.5 units). Match the peer's visible curve.
- **Dots:** For round-dot-only designs, a 4-unit diameter maps to 2 units. A centered 1-unit stroke maps to 0.5 units for the filled variant. Preserve local shapes: `more.svg` uses 3-unit squares, not round dots.
- **Modifiers:** Keep the small symbol identical across variants. Start at the lower right and move it to the upper right or lower left if it obscures the main object.

## Draw

1. Set `width="16" height="16" viewBox="0 0 16 16"` on each SVG. Match the optical bounds and center of the closest active peer. Do not stretch every glyph to the edges or impose uniform padding.
2. Reuse the peer's curvature, terminal shapes, and visual weight. Check the silhouette first. Add only the detail needed to identify the state. Measure gaps and stems in the relevant family; do not apply one global corner radius or stroke width.
3. Prefer filled geometry, including expanded outlines. Keep native shapes such as `<circle>` when they express the design. Cut holes with compound paths and `fill-rule="evenodd"` where appropriate. Keep the background transparent. Avoid overlapping translucent fills, which create dark seams.
4. Let the React SVG root supply `currentColor`. Do not bake a status color or background into a glyph. For a new icon, omit `fill-opacity`, even if the design export or a reference includes it. Do not set it to 1 or reproduce it with `opacity` or a style. For a redraw, preserve the original asset's opacity treatment. If the original has no opacity settings, omit them on all paths, including new details and companion variants.
5. Use a descriptive kebab-case filename, a matching `<title>` element as the existing assets do, and double-quoted attributes.

## Review generator compatibility

Check `packages/react-icons/scripts/build-icons.mjs` and the SVG converter it imports. Explain which source features survive and which require correction.

- SVGR preserves circles, strokes, nested groups, transforms, clipping and filters. Do not flatten a shape just for generation. Check that each local reference resolves within its icon and that two instances have distinct IDs. The generator checks for a shape or `use` outside definitions. It trusts the source geometry. Verify the appearance in the rendered icon.
- Keep supplied SVG files unchanged during generation. The generator removes fixed fills so shapes inherit the root fill. Under a conflicting parent fill it uses `currentColor` explicitly. Fixed strokes become `stroke="currentColor"` because the root supplies only fill. Preserve `none`, `currentColor` and local paint references. Use presentation attributes, not inline styles.
- SVGR maps `fill-rule`, `clip-rule` and `fill-opacity` to JSX attributes. It does not set a default opacity. Apply the authoring rules above before generation. Legacy exports that rendered opaque before migration stay opaque.

## Accessibility (WCAG 2.2 AA)

- [Use of color (1.4.1)](https://www.w3.org/TR/WCAG22/#use-of-color): If color conveys a state, provide another visible cue, such as a distinct shape, mark, or visible label. Check that the essential detail remains recognizable at the intended size without color.
- [Non-text contrast (1.4.11)](https://www.w3.org/TR/WCAG22/#non-text-contrast): In the rendered UI, essential graphical details and visual information needed to identify an active control or its state require at least 3:1 contrast against adjacent colors. Check each applicable theme and state. Use the effective colors after compositing any existing transparency. Do not apply this threshold to purely decorative graphics or inactive controls.
- [Non-text content (1.1.1)](https://www.w3.org/TR/WCAG22/#non-text-content): At integration, provide a text alternative for informative icons. Name an icon-only control by its action and hide redundant decorative glyphs from assistive technology. Assess pointer target size on the control, not the SVG canvas.
- If rendered colors or usage are unknown, leave those checks unverified. Do not claim WCAG conformance from an SVG alone. In design-only output, keep these checks internal.

## Deliver a design

Validate the count, width, height, viewBox, and opacity treatment before delivery. Correct any failed asset and check it again. Return only the filename and one SVG per requested variant. Omit previews, comparison sheets, and explanations.

## Design exercise: warning-triangle outline counterpart

This is a design proposal, not a list of available exports. Do not change the package for a design exercise. Use `warning-triangle.svg` for the silhouette and exclamation-mark placement, and `warning-minor-o.svg` for the outline-ring technique. These dimensions apply to this example, not all icons.

| Check | Filled peer (`warning-triangle.svg`) | Proposed outline (`warning-triangle-o.svg`) |
| --- | --- | --- |
| Export name | `WarningTriangleIcon` (active) | `WarningTriangleOIcon` |
| Triangle | Solid body, transparent exclamation cutout | Ring of outer and inner triangle contours; hollow center |
| Exclamation mark | Transparent cutout | Positive stem and dot inside the hollow |
| Alignment | Center at x = 8 | Same center and vertical position |

At 16 px, confirm that the dot stays separate from the stem and the ring, and that the rim matches the thickness of the existing outline peers. The outline must remain distinct from the filled peer at both weights.

## Generate and verify package changes

Edit the SVG source, not the generated JS. The `build-icons` script in `packages/react-icons` clears `src/icons` and rebuilds it, including the barrel, from the SVG files it receives; the package script passes the full `svg/*.svg` inventory. Never run the generator with a subset of files: add every new SVG to `svg/` first, then run the package `build-icons` script so the output matches the full inventory.

Compare both variants side by side with active peers at 16 px and one larger size on light and dark surfaces. Inspect gaps, clipping, baseline, and color inheritance. Check that the accessible name belongs to the control, not the decorative SVG. Verify exports, filenames, viewBox, and search terms. Run the `@tonic-ui/react-icons` package tests. When exports change, regenerate the `@tonic-ui/eslint-plugin` rule data and check it. Report observed facts separately from design choices.
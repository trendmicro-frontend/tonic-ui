# Check guides and examples

## Establish the design baseline

Use `packages/react-docs/config/sidebar-routes.js` to identify guides in the same category and examples that teach similar tasks across categories.

Compare topic order, example progression, and the use of static comparisons, interactive controls, and playgrounds. Inspect the closest examples for control choice, visible selection, spacing, backgrounds, borders, and narrow-screen behavior.

Distinguish decoration from visual cues that explain the example. Cite the reference guides and explain intentional differences. Do not change the original scenario to match a visual pattern.

## Check the target guide

1. Map every guide section, live demo, code sample, helper, and playground to its source counterpart when available. Check API references, routes, sidebar status, indexes, and links. Use the repository's technical writing rules for destination page structure.
2. Compare the teaching task, sample data, visible text, defaults, state transitions, composition, and source code. List each control, its exact label, its options in order, its initial value, and when it appears. Check both additions and omissions.
3. Exercise the initial state and each changed option. Check what happens when the user selects the same option again, changes modes, or resets the example. Verify keyboard operation and the displayed result.
4. Preserve the original scenario. A static snippet does not replace a live example. A supported prop does not justify adding a playground control. A clearer label is still a difference. Keep an approved layout change separate from changes to data or behavior.
   For each destination-only example, identify the distinct task it teaches or the approved migration it supports. Compare it with existing examples. Keep justified extensions separate from the baseline. Flag duplicates or unclear intent for review. Absence upstream is not a reason to delete an example.
5. If the guide conflicts with runtime behavior, report both sources. Do not copy a false claim. Check that every demo loads and every affected link resolves.

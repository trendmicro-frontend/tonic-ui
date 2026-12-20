# Check implementation and public API

1. Trace each public export to its implementation, type declarations, and direct callers. Check related hooks, contexts, styles, and subcomponents. Include affected subpaths and changesets.
2. Compare prop names, types, defaults, aliases, supported combinations, ref targets, and forwarded attributes. Check omitted, controlled, and uncontrolled values. Check inherited values and explicit overrides.
3. Trace each interaction from the rendered element to the callback. Check handler order, cancellation, keyboard and pointer activation, focus return, disabled behavior, and accessible names. For overlays, check dismissal, portals, and positioning.
4. Check DOM structure, slot resolution, and style precedence. Use the repository's styling, slot, and type skills for the affected contracts. Check confirmed design requirements separately from API parity.
5. For a shared implementation, retain source names, comments, file boundaries, and execution order unless a documented constraint requires a change. Equivalent output does not justify a rewrite. For a new component without a counterpart, assess its documented contract. Do not claim upstream parity.

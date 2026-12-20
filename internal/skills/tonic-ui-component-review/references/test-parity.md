# Check coverage and behavior

1. Map each source case to a destination case by behavior and assertion, not by filename or test count. Include runtime, type, accessibility, snapshot, integration, and browser cases. Flag missing assertions, skipped tests, weaker expectations, and duplicate coverage.
   For each changed assertion, name the regression it must catch. Check that the same input and incorrect outcome would fail both tests. Matching names or matchers do not prove equivalence. When precedence matters, check the winning value, not only the presence of a candidate.
2. Preserve source organization and local regression cases. For each retained fix, identify the failing input and expected observable result. Investigate failures before changing expectations. Inspect snapshot differences before accepting updates.
3. Read the package scripts. Run the narrowest applicable checks for the affected component and direct callers. Include lint, type checks, and documentation validation where relevant. Record commands and results separately from static inspection.
4. For UI changes, inspect the rendered surface. Exercise the changed interactions, keyboard paths, and named edge cases. Compare both color modes when appearance changes. Record the browser, observations, and any untested states. A build is not visual evidence.

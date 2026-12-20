# Check API reachability

Use the agreed contract, design requirements, or pinned parity source. Check only combinations that the source specifies or guarantees. Do not multiply all variant values together. A combination absent from a design is neither a requirement nor proof that it is unsupported.

For each required outcome, trace the simplest supported usage through the public API and implementation. Check appearance, interaction, and accessibility separately. Record a usage example, test, or source location that supports each conclusion.

| Evidence | Meaning |
|---|---|
| NATIVE | The component provides the outcome by default, through a built-in interaction such as keyboard focus, or through a dedicated prop. |
| COMPOSED | Supported props, children, or slots work together without recreating component behavior. |
| EXTERNAL | Only a verified workaround achieves the outcome. Recreating internal styles through `sx` is a workaround even if it uses only one prop. |
| UNREACHABLE | A verified constraint prevents both supported usage and consumer workarounds from achieving the outcome. Identify the constraint and the alternatives checked. |

Do not classify an unchecked case as UNREACHABLE. If evidence is missing, list the case as unchecked and identify what would resolve it. Apply the [report rules](review-report.md) when required evidence is unavailable.

For example, CSS can imitate a disabled appearance without preventing keyboard activation. Record the visual workaround separately from the interaction result. A workaround alone does not justify a new prop or authorize a redesign.

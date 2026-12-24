# Recommend what to keep or change

Use evidence, not points. A shorter guide is not necessarily better. Start with the reader's task and the outcome they must be able to produce. For example, “choose a loading indicator when the duration is unknown” is a task; “read the variants section” is not.

For each PR, record the base and head SHAs. Inspect the diff and the complete files at the head. In parity mode, share one source SHA, scope and exception list across reviewers. Compare base to head for attribution and head to source for parity. Check renames, render calls and links before reporting a deletion. Separate introduced defects, existing gaps and dependencies on other PRs. An existing gap still matters if closing it is an acceptance criterion.

## Review the applicable dimensions

| Dimension | Evidence to look for | What warrants a change |
| --- | --- | --- |
| Reader choice | The opening explains when to use the component. The first useful example is easy to find. | The reader cannot distinguish similar components or choose a supported mode. |
| Accuracy and API | Examples, imports, links, defaults, constraints and advertised states agree with the public implementation and types. | A copied example fails or promises behavior that the component does not provide. |
| Structure and brevity | Headings help readers find tasks. The guide teaches decisions. The API reference holds exhaustive details. | Repetition adds no decision or warning. Contradictory steps require a fix. |
| Examples and parity | Each demo teaches a distinct outcome or comparison. Required controls, initial states, transitions and reset behavior remain available. | A simpler example no longer demonstrates the required task. |
| Accessibility | The example itself demonstrates the required name, semantics, keyboard path, visible focus or alternative input. | Copying the example creates an inaccessible interaction, even if the prose is correct. |
| Verification | Relevant assertions, rendered evidence and current-head checks support the claims. | A required assertion was lost, a check failed, or evidence is incomplete. Distinguish these cases. |

For implementation changes, also apply the implementation checks in the skill. Do not judge behavior solely from the guide. Use the repository's technical writing rules for page conventions.

## Common patterns

Choose by reader task, not page length. These patterns are options, not requirements. A different layout alone is not a blocker.

Follow the local documentation baseline. Compare guides that teach similar tasks. Verify approval separately from review status. Explain the benefit to the reader, not which library inspired the pattern. Keep required parity evidence separate from editorial advice.

| Reader task | Pattern to consider |
| --- | --- |
| Choose a component | Point to a better alternative before advanced customization. |
| Compare related settings | Use one playground when the relationships matter. |
| Learn independent choices | Give each distinct task a focused example. Many examples are fine when each solves a different problem. |
| Combine components | Explain the parts the reader must configure. Link to the guide that owns the other behavior. |
| Handle a constraint | Put the warning beside the affected example. Show the supported alternative. |
| Find prop details | Keep choice-critical defaults in the guide. Link to the reference for exhaustive values. |

Before suggesting a cut, name the decision, warning, interaction or example that would disappear. If none would disappear, suggest the smallest cut. If the information belongs elsewhere, give the destination and keep a link or essential constraint at the point of use. Do not replace a required live example with prose. Do not require new sections just to match another library.

## Prioritize by impact

Classify each root cause once against this repository's supported usage, requirements and accepted decisions. Do not score the PR.

| Priority | When to use it | How to phrase it |
| --- | --- | --- |
| P1 · Blocking | Fix before merge. A confirmed in-scope failure or breach of a mandatory rule. The PR introduces it, exposes it through new instructions or explicitly promises to fix it. | **Please fix …** Identify the trigger, expected and actual outcome, reader impact, smallest fix and recheck. |
| P2 · Recommended | Non-blocking. The contract holds, but a specific change would improve usability, comprehension or maintenance. | **Consider … because …** Explain the benefit and what to preserve. |
| P3 · Optional | A small, local refinement. No effect on the task and no reply expected. | **Optional: …** Give the replacement in one line. Skip personal taste and lint noise. |

Check the merge base, latest head and contrary evidence first. Omit refuted findings. Do not block on unrelated existing gaps, speculation or preferences. A new guide can make a false promise about old code. Identify the new claim, not the old implementation, as the regression. Report an actual required check failure once without guessing its cause. A pending or stale check is not a failure.

If a guide contradicts verified behavior, correct the claim unless the contract requires a behavior change. Keep decision-critical defaults and warnings near the example. Link to exhaustive lists to avoid maintaining two copies.

For missing evidence, name the unchecked state and how to verify it. For conflicting requirements, state the alternatives and ask which applies. Neither is a confirmed defect. Keep any independently verified findings.

## Draft a GitHub comment

Produce one standalone Markdown draft per PR. Use the requested language. Do not post, approve or change review status without separate explicit authorization. Exclude private identifiers, links and examples from public output.

1. Start each PR review with **Verdict · Recommendation** (for example, **PASS · Accept**). Use **Revise** for a P1, **Hold** if missing evidence or a decision prevents a recommendation, otherwise **Accept** for the inspected scope. A confirmed defect with required checks pending is **BLOCKED · Revise**. Give the reason in one sentence. Include the component, PR, head, scope and permitted comparison SHA.
2. Use only nonempty headings in order: `### P1 · Blocking`, `### P2 · Recommended`, `### P3 · Optional`. Start each bullet with a short outcome in bold. Cite `path:line` using a verified full-head permalink when available. Link deleted lines at the base. Group repeated instances and list affected locations. Do not repeat the findings in a table.
3. For an accepted review with no P1, say “No blockers found in the reviewed scope” and name a verified outcome. For Hold, explain what prevents a decision instead. Do not invent suggestions. Keep questions, missing checks and decisions outside priority groups. Fold long inventories and logs into GitHub `<details>`. Preserve evidence and next steps.
4. Before drafting a re-review, exclude declined suggestions from all sections, including the status recap. Reopen one only if new evidence changes its impact. Mark each remaining prior finding resolved, open or unverified with evidence at the new head. Group new issues separately.
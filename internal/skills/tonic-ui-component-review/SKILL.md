---
name: tonic-ui-component-review
description: Review components, APIs, tests and guide quality. Draft prioritized component PR comments, check pinned feature parity, correct deviations on request or verify fixes. Not for general PR review or release delivery.
---

# Review a component

## 1. Set the scope and mode

Record the target components, requested limits, approved exceptions, and mode. Interpret `--mode` as a prompt option, not a shell command. Accept the same instructions in plain language.

| Mode | Action | Edit files? |
|---|---|---|
| review (default) | Check the component against its public contract and applicable design requirements. | No |
| parity | Compare with a pinned source revision. | No |
| fix | Correct confirmed in-scope defects or deviations. Repeat the affected checks. | Yes |
| verify | Recheck the original findings, scope, and baseline after changes. | No |

A request to compare or verify does not authorize fixes. Keep private source identifiers, links and examples out of public artifacts. Do not redesign, change review status, remove public components, or publish changes. A backlog or removal candidate label is not approval to remove anything.

### Choose how to review

Work directly for a focused review. When complexity, scope, or risk justifies parallel work or an independent check, consider subagents. Respect the user's preference. If the choice materially affects cost, timing, or review independence and the user has not specified a preference, ask once. Describe the proposed split and the tradeoff. If delegation is unavailable or declined, continue directly.

Give each reviewer a distinct scope, the same baseline and exceptions, and a read-only evidence request. Keep shared dependencies, conflicting findings, authorized fixes, and the final verdict with the lead reviewer. Do not count an unverified summary as proof.

## 2. Select the checks

Read only the applicable rows. Combine rows for a full review. Links are relative to this file. Source paths are relative to the repository root.

| Condition | Read before proceeding |
|---|---|
| Cross-project comparison, including fixes and verification | [Feature parity](references/feature-parity.md) before collecting differences |
| Public API, defaults, styling or migration | [Backward compatibility](references/backward-compatibility.md) before classifying changes |
| Implementation or public API | [Implementation](references/implementation-review.md) before checking behavior |
| Checking whether the public API supports required variants or states | [API reachability](references/api-reachability.md) before classifying coverage |
| Design specifications in scope | Check the supplied design revision and required states before assessing visual differences. Do not infer requirements from a similar component. |
| Guides, examples, or playgrounds | [Documentation](references/documentation-review.md) before comparing examples |
| Tests or acceptance checks | [Test coverage](references/test-parity.md) before assessing coverage |
| Component PR, guide quality, simplification or approval recommendation | [Qualitative review](references/scorecard.md) before assigning reviewers or evaluating evidence |
| Final verdict | [Report](references/review-report.md) before reporting |

For implementation details, use [conventions](../tonic-ui-conventions/SKILL.md). For affected contracts only, use [slots](../tonic-ui-slots/SKILL.md), [styles](../tonic-ui-sx/SKILL.md), [types](../tonic-ui-types/SKILL.md), [technical writing](../tonic-ui-technical-writing/SKILL.md), or [theme review](../tonic-ui-theme-review/SKILL.md).

## 3. Complete the checks for each component

1. List the relevant files, public entry points, related parts, and direct consumers. Include unchanged files and local additions. For a full review, include implementation, documentation, and tests.
2. Record each finding as you go: path and line, expected result, actual result, evidence, and action. Keep a separate list of unchecked items. Finish each area before starting the next.
   Assign each finding to its cause. A gap in the review procedure belongs to the skill. A confirmed contract mismatch belongs to the affected implementation, example, or test. Report both if necessary. Do not relax a check to accept a mismatch or change a component to satisfy a faulty check.
3. In fix mode only, apply the smallest supported corrections. Preserve unrelated work. Leave uncertain changes untouched. Do not add new APIs or examples to resolve an ambiguity.
4. Verify the affected behavior and callers. For parity, repeat the comparison with the same revision after fixes. For verification, map each original finding to fresh evidence.
5. Report the verdict, retained differences, checks run, and gaps. Never infer full parity from a partial review, passing tests, or matching file counts. If a required source or check is unavailable, report the blocker and finish independent checks.

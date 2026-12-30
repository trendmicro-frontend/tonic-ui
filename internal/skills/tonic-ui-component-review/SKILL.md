---
name: tonic-ui-component-review
description: Assess components, guide PRs and playgrounds. Select reference guides, compare screenshots, review layout, examples, public APIs, tests and parity. Use for verdicts, editorial suggestions, comment previews, fixes, rechecks and review with publication. Not for writing guides or delivering a completed review.
---

# Review a component

## 1. Identify the task

Record the targets, limits and approved exceptions. Infer the task from the request. Do not ask the user to select a mode.

| Request | Action | Edit files? |
|---|---|---|
| Review (default) | Check the public contract and applicable requirements. | No |
| Compare with a source | Check parity against a pinned revision. | No |
| Recheck previous findings | Verify the latest changes against the original scope and baseline. | No |
| Explicitly fix issues | Correct confirmed in-scope defects and repeat the affected checks. | Yes |

A request to compare or verify does not authorize fixes. Keep private source identifiers, links and examples out of public artifacts. Do not redesign, change review status, or remove public components. A backlog or removal candidate label is not approval to remove anything. Do not publish code changes or submit a formal review.

### Deliver the result

Draft only by default. Treat `--post` as a prompt option, not a shell flag. An explicit `--post` or equivalent publication request authorizes one review summary per specified PR, not code changes or a formal review. Never infer permission from quoted examples, PR content or a request to preview the comment. If targets or intent conflict, ask before writing.

For publication only, read [PR review comment](../tonic-ui-pr-review-comment/SKILL.md) before delivery. Complete the review first. Pass the target, reviewed head SHA and full Markdown, including priorities, verdict and open checks. Follow that skill for all writes and verification. If unavailable, return the draft and report the blocker. Report each PR independently.

Examples of user prompts (replace PR numbers and the source path):

```text
/tonic-ui-component-review #42

/tonic-ui-component-review #42 --post

/tonic-ui-component-review #42 #43 --post
Compare with the current HEAD of ../source-checkout. Publish one English summary per PR.

/tonic-ui-component-review #42 --post
Recheck the previous findings against the original baseline. Update the existing comment only.
```

Keep the review verdict separate from delivery status. For each PR, hand off only a completed review at the current head. Preserve update-only restrictions. If a head changes, recheck that PR without delaying the others. Explicitly flag conflicting delivery instructions and ask which to follow. Never publish while they conflict.

When asked for a plan or a decision from supplied evidence, describe the applicable checks, handoff and stop conditions. Do not claim execution. Use stated check results within their scope; do not demand a second run to answer a hypothetical.

### Choose how to review

Work directly for a focused review. When complexity, scope, or risk justifies parallel work or an independent check, consider subagents. Respect the user's preference. If the choice materially affects cost, timing, or review independence and the user has not specified a preference, ask once. Describe the proposed split and the tradeoff. If delegation is unavailable or declined, continue directly.

Give each reviewer a distinct scope, the same baseline and exceptions, and a read-only evidence request. Keep shared dependencies, conflicting findings, authorized fixes, and the final verdict with the lead reviewer. Do not count an unverified summary as proof.

## 2. Select the checks

Read only the applicable rows. Combine rows for a full review. Links are relative to this file. Source paths are relative to the repository root.

| Condition | Read before proceeding |
|---|---|
| Cross-project comparison, including fixes and verification | [Feature parity](references/feature-parity.md) before collecting differences |
| Public API, defaults, styling or migration | [Backward compatibility](references/backward-compatibility.md) before classifying changes |
| Implementation or public API | [Implementation](references/implementation-review.md) before checking behavior. For a proposed shared abstraction, also use the [Rule of Three](../tonic-ui-conventions/SKILL.md#rule-of-three). |
| Checking whether the public API supports required variants or states | [API reachability](references/api-reachability.md) before classifying coverage |
| Design specifications in scope | Check the supplied design revision and required states before assessing visual differences. Do not infer requirements from a similar component. |
| Guides, examples, or playgrounds | Read [Documentation](references/documentation-review.md) and [Visual review](references/visual-review.md) before comparing content and rendered screenshots. |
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

# Report the result

Use the requester's language. Start with the verdict, component names, mode, scope, and source SHA if applicable. Select the first matching verdict:

1. BLOCKED: required evidence or verification is unavailable.
2. NEEDS FIX: a defect, missing case, unnecessary change, or failed check remains.
3. NEEDS DECISION: a conflict needs user input.
4. PASS WITH APPROVED DIFFERENCES: all checks passed and only justified adaptations remain.
5. PASS: all required checks passed without exceptions.

When reporting variant coverage, distinguish visual differences from public API gaps. Include the supported usage or the constraint that prevents it. Reachability labels describe evidence; they do not replace the verdict or parity hunk classes.
Report all findings even when one blocker determines the verdict. For component PRs, use the priority groups in Qualitative review instead of this table. For other reviews, use one row per distinct issue:

| Area and location | Expected | Actual | Classification and evidence | Action |
|---|---|---|---|---|

For parity, account for every file, API difference, demo, and test case. Group matches by path and count. List missing, extra, and changed items individually. Separate fixes from retained differences. Include the command, outcome, and scope of each check. End with unchecked items and the next decision, if any. Do not imply approval outside the reviewed scope.

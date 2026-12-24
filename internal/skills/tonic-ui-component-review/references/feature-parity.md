# Compare with a pinned source

1. Use the source identified in the task. If the source is unclear, ask which source to compare. Do not infer it from a neighboring checkout. If the task omits the revision, pin the source checkout's HEAD. Resolve the revision once, record the full SHA, and reuse it for verification.
2. Read the pinned source from Git objects. For a PR, compare against the pinned PR head with `git ls-tree` and `git show`. Use the merge base to attribute changes. Exclude local edits and untracked files. Only for a local review, compare against the destination working tree including untracked files. Do not switch branches. Local review example (replace each path):

~~~bash
(
  ref=${SOURCE_REVISION:-HEAD}
  src=${SOURCE_CHECKOUT:?Specify the source checkout}
  dir=packages/react/src/dropdown
  file="$dir/Dropdown.js"
  sha=$(rtk proxy git -C "$src" rev-parse --verify "$ref^{commit}") || exit 1
  echo "$sha"
  rtk proxy git -C "$src" ls-tree -r --name-only "$sha" -- "$dir" || exit 1
  rtk proxy git ls-files --cached --others --exclude-standard -- "$dir" || exit 1
  [[ -f "$file" && -r "$file" ]] || exit 1
  [[ $(rtk proxy git -C "$src" cat-file -t "$sha:$file") == blob ]] || exit 1
  set +e
  rtk proxy git -C "$src" show "$sha:$file" | rtk proxy diff -u - "$file"
  status=("${PIPESTATUS[@]}")
  [[ ${status[0]} == 0 ]] || exit 1
  case ${status[1]} in
    0) echo IDENTICAL ;;
    1) echo DIFFERENT ;;
    *) exit 1 ;;
  esac
)
~~~

Run the example in Bash. Use only the final marker from a successful run. Discard partial output on failure. Record unavailable evidence separately from a missing file. Check deleted and renamed paths, exports, routes, and imports before declaring a counterpart missing. A moved fixture or renamed demo still needs a behavior comparison.
3. Pair the union of paths. Record source-only, destination-only, and moved files. Compare raw bytes first. For text that differs, repeat after replacing only known package namespaces and project identifiers in memory. List the substitutions. Do not normalize formatting, labels, defaults, selectors, or control flow.
4. Classify every remaining hunk. Group identical reasons only if all paths are listed. A file can contain several classes.

| Class | Evidence or action |
|---|---|
| IDENTICAL | Raw bytes match. |
| NORMALIZED | Only the listed mechanical substitutions differ. |
| REQUIRED | Cite the destination constraint that prevents an exact copy. |
| APPROVED | Cite an explicit decision that covers this difference. |
| REGRESSION_FIX | Cite a reproducer or test that distinguishes the fix from the original. |
| UNNECESSARY | No requirement justifies the change. Restore the source in fix mode. |
| MISSING | Restore the absent behavior, example, or coverage in fix mode. |
| UNRESOLVED | Explain the conflicting evidence and the decision required. |

Apply explicit requirements first, then repository constraints. Otherwise keep the source. Do not restore a known defect or an explicitly removed API. A local change alone is not evidence of approval. A comparison does not authorize a backport. If the destination contract conflicts with the source, retain the contract and report the difference.

# MergeStamp PR Review Test Fixture

Use this small repository to test the PR-review context flow after removing the temporary PR Pinecone namespace.

## Scenario
- `src/auth.ts` is the file changed by the PR.
- `src/user.ts` contains a function imported by `auth.ts` and is useful related context.
- `src/payment.ts` is unrelated and should not be retrieved just because it exists.
- `src/format.ts` is another unrelated helper.

## Expected review input
1. Changed PR content/diff for `src/auth.ts` comes directly from GitHub.
2. Related context may include `src/user.ts` because `auth.ts` imports `getUser`.
3. Do not upsert the changed PR content into a temporary PR namespace and then retrieve the same content again.
4. Do not send unrelated files unless retrieval finds a real reason they matter.

## Suggested test
Create a branch, change `src/auth.ts` using `pr-changes/auth.ts`, and open a PR.
Inspect the Inngest run logs / review prompt payload:
- `auth.ts` changed content appears once as the changed-file input.
- `user.ts` appears as related repository context if your retrieval logic selects it.
- No PR namespace upsert/search is performed for ordinary PRs.

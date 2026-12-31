# Expected review observations

The PR version of `src/auth.ts` uses the non-null assertion (`user!`) and removes the `if (!user)` guard.

A useful reviewer should identify that `getUser()` can return `null` (see `src/user.ts`), so accessing `user!.id` / `user!.name` can fail at runtime when the user does not exist.

Expected context:
- Changed file: `src/auth.ts`
- Relevant related file: `src/user.ts`
- Unrelated files: `src/payment.ts`, `src/format.ts`

The goal of this fixture is to test context selection and avoid duplicate PR-code retrieval, not to enforce an exact wording or severity.

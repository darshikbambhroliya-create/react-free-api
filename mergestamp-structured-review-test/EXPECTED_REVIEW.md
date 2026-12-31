# MergeStamp Structured Output — Test Fixture

This folder contains intentional, realistic bugs across multiple files and severities so you can open a PR and verify what changed **before vs. after** adding Zod-validated structured review output (`StructuredReviewSchema` / `ReviewFindingSchema`, `generateStructuredOrText()`, `formatStructuredReviewMarkdown()`, and Critic JSON input).

## Planted issues to expect

| File | Line | Expected Severity | Issue |
| --- | --- | --- | --- |
| `src/authService.ts` | 3 | Critical / High | Hardcoded fallback `JWT_SECRET` (`"dev-secret-123"`) |
| `src/authService.ts` | 8 | High | Null dereference: `findUserByEmail()` returns `UserRecord \| null` (from `src/userRepository.ts`) |
| `src/authService.ts` | 8 | Critical / High | Plaintext password comparison instead of secure hash verification (e.g. `bcrypt`/`argon2`/`timingSafeEqual`) |
| `src/authService.ts` | 20 | High / Medium | Non-null assertion `user!.role` on nullable `user`, plus loose equality `==` |
| `src/orderController.ts` | 14-16 | Critical | SQL injection via raw string interpolation of `req.query.status` |
| `src/orderController.ts` | 18-20 | Medium | Swallowed error in `catch` returning HTTP `200` with empty `orders: []` |
| `src/orderController.ts` | 30 | High | Missing validation for `amountCents <= 0` (negative charge adds balance) |
| `src/orderController.ts` | 34-35 | High | Race condition: non-atomic balance read-modify-write without transaction/locking |
| `src/reportExporter.ts` | 2 | Medium / Low | Unprotected `JSON.parse()` returning `any` |
| `src/reportExporter.ts` | 9 | High | Off-by-one loop `i <= rows.length` causing `TypeError` on `row.status` |
| `src/reportExporter.ts` | 11-12 | Low | Loose equality `==` and unescaped CSV field concatenation |

## Unrelated file (context-selection check)

- `src/unrelatedUtils.ts` is intentionally clean and unrelated.
- `src/userRepository.ts` is **related context** imported by both `authService.ts` and `orderController.ts`.

## Before vs. After PR check

When you raise a PR adding this folder, check MergeStamp's output for:

1. **Structured fields present per finding**: `file`, `line`, `severity`, `title`, `why`, `fix`, `code snippet`, and `language`.
2. **Consistent formatting**: Output rendered via `formatStructuredReviewMarkdown()` (no broken headings, missing severities, or malformed code fences).
3. **Critic stage accuracy**: Low-value noise is filtered while real Critical/High bugs (SQL injection, null dereference, hardcoded secret, off-by-one crash) survive.
4. **Fallback behavior**: If testing a model without `Output.object()` support, verify `generateStructuredOrText()` cleanly falls back to `generateText()`.
5. **Context precision**: `userRepository.ts` is used to verify nullable return types, without polluting the prompt with `unrelatedUtils.ts`.

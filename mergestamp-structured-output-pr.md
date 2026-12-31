# feat: add structured AI review output with automatic fallback

## Summary

Implement Zod-validated structured output for AI-generated PR reviews, replacing fragile Markdown parsing with a consistent review schema.

## Changes

- Add `StructuredReviewSchema` and `ReviewFindingSchema` using Zod.
- Define structured finding fields: file, line, severity, title, why, fix, code snippet, and language.
- Add `formatStructuredReviewMarkdown()` to generate consistent Markdown from structured review data.
- Implement `generateStructuredOrText()` using Vercel AI SDK's `Output.object()`.
- Automatically fall back to `generateText()` when a model does not support structured output.
- Pass structured JSON to the Critic stage when available.
- Preserve compatibility with existing saved reviews and `parse-review.ts`.

## Benefits

- Consistent review output across supported models.
- More reliable severity and finding extraction.
- Cleaner GitHub PR comments.
- Foundation for inline review comments and structured dashboard filters.
- Better compatibility with BYOK providers and models.

## Testing

- `tsc --noEmit` — passed with 0 errors.
- Existing Markdown parsing remains compatible.

## Type

Feature enhancement

## Suggested branch

`feat/structured-review-output`

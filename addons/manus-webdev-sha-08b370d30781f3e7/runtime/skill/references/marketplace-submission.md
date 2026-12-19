# Marketplace template submission

Before edits, publication or copy advice, call `GET marketplace` via `webdev.config`. Check `marketplace`:

- `visible: false` → stop; private beta isn't enabled for this account.
- Neither `isCopiedProject` nor `directSubmissionConfirmed` → stop. Only the owner can choose **Create Marketplace copy** (recommended) or confirm original-site risks in the Marketplace tab.
- On an original, file deletion and live data changes need explicit permission. Direct submission authorizes neither publication nor public visibility.
- `submission.status` of `pending`, `reviewing` or `approved`, or `template.status: 1` (published) → keep the pinned site and File storage untouched. Use **Edit listing** for listing edits. Rejected drafts can be revised.

For live checks and captures, use only public `source.siteUrl` from the sandbox shell (`curl` or a fresh headless browser). Interactive browsers carry user sessions and cannot verify anonymous access.

## Pre-check

1. Resolve `gitProviderEligible` (Manus Git), `source.blocked` and `precheck.checks.fileStorageHygiene` blockers first. All stored objects copy verbatim. For `precheck.storageTruncated`, ask the owner to reduce File storage to ≤10,000 objects; for `precheck.privateObjectCount > 0`, have them remove `private/` files in **File storage**. Otherwise follow `detail`.
2. Inspect code, public assets and any live database for real user or business data (even without personal identifiers), test debris, embedded secrets or demo credentials, guest writes to shared data or File storage, and guest-triggered paid calls. Clones omit secret values, but anonymous preview visitors can still spend against the site's keys. Identify guest and signed-in entry points. Reuse the checkpoint unless fixing a blocker. **Stop before publishing** and report any unresolved risks or fixes needing permission.
3. **Publication requires both a clean review above and permission.** A pre-check or preparation request covers a dedicated copy unless the user says otherwise. For an original, ask for explicit permission each time. If either condition is missing, stop. For an unpublished site, follow [Publish outcomes](git-checkpoints.md#publish-outcomes) for `POST publish {}`; reuse in-flight deployments. Refresh `GET marketplace`. If `source.public` is false, stop for the owner to choose **Change visibility → Public** on the publish card, then recheck.
4. Check `precheck.securityScan`. For `running`, wait and refresh without starting another scan; for `unavailable`, stop and retry the read later. Reuse a current passing public scan, **except after switching to Public**: run a fresh full review even at the same checkpoint, since private scans may miss anonymous risks.
   - For that review or `none`, `failed` or `stale`, call `POST security/scan/start`. On `mode_choice` or `upgrade_required`, stop for the user's card. Follow the returned `guideFile` (`security/guide.md`) with this scan's `apiAuth` through completion or failure, then refresh `GET marketplace`.
   - Unresolved critical/high findings block submission even if ignored; medium/low do not. For authorized fixes follow **Fix findings** in the guide, checkpoint and rescan before republishing. Only a scan confirms resolution. Report remaining blockers.
5. Once the current public scan passes, publish any newer checkpoint under step 3's permissions. Refresh `GET marketplace`; restart at step 3 if visibility changed. Verify `precheck.securityScan.passed`, `precheck.checks.publicDeployment.passed` and `precheck.checks.fileStorageHygiene.passed` before visiting `source.siteUrl` anonymously. Check guest safety, data hygiene and sign-in on that exact `precheck.currentPublishedVersionId`; repeat if the version changes.
6. `POST marketplace/audit/complete` with the inspected ID as `version_id` and independent `live_preview_data` and `sign_in_mode` objects `{passed: boolean, note: string}`. Record failures as `false`; `live_preview_data` requires both a passing current scan and passing guest/data checks. Give evidence or blockers in ≤500 characters per note without secrets or personal data. Report the returned `marketplace.precheck`. The Dashboard also enforces ≤200 tables at submission.

## Listing draft

A pre-check alone does not request a draft. Drafting does not authorize publication. Save requested changes with `PUT marketplace/listing/draft`. Omitted fields are preserved; empty values can clear them and each supplied array replaces the entire list.

- Existing `template`: send only changes in the requested section, plus `template_id` = `template.templateId` and `expected_updated_at` = `template.updatedAt`.
- No `template`: for a full listing, include the public listing, first card and private handoff.
- Remix card only: send just `checkpoint_highlights` and `checkpoint_fields` with any required revision fields. Use the creator's stated choices as defaults.

### Public listing and Story

Write the English source for translation, grounded in what the site actually does. Keep private conversations, identifying client or company details, personal data and secrets out of public copy and media.

- `title` (≤255 characters) is the short site name; `subtitle` (≤512) says who it's for and what they can do.
- Storefront cards, detail pages and SEO prefer `story_title` over `title` and `story_summary` over `subtitle`. Give the Story a distinct headline (≤255) and a 1–2 sentence lead (≤512) about the problem or moment behind the site.
- `description` (Markdown, ≤10,000): tell the story through real workflows. Use the creator's perspective and motivation only when known and safe to share. Setup details belong in the handoff; customization belongs on the Remix card.
- The renderer numbers `###` workflow headings automatically. For inline screenshots, use the permanent `assetUrl` from the upload below. Follow `![Caption](assetUrl)` immediately with `*Caption*` on its own line for a visible, translatable caption.

### First Remix card

Lengths below are **characters**: Latin/CJK targets for layout and translation, hard limits in parentheses.

- `checkpoint_highlights`: exactly 3 `{title, subtitle}` objects. Name a working feature or action in `title` ≤20/10 (60); add a distinct result in `subtitle` ≤52/24 (120), up to two lines.
- `checkpoint_fields`: 1–3 quick choices a remixer can apply in one turn, at most one `textarea`. Leave uploads, credentials and database work for later. A `color` immediately after `text` displays beside it on desktop.

Each field has a unique `key` matching `^[a-z][a-z0-9_]{0,31}$`, a `type` below and a `label` ≤24/12 (60), or ≤20/10 (60) for `color`. Optional: `intent_tag` (`brand`, `locale`, `content`, `integration`, `custom`) and `tooltip` to clarify what changes (≤80/40, Arabic ≤75, hard 160; three lines).

- `text`: `placeholder?` ≤44/22 (120), `max_length?` 1–200 (default 80).
- `color`: `presets` of 4–5 distinct `#RRGGBB` colors, `allow_custom?: boolean`, `default_hex?` (`#RRGGBB`, must be a preset when `allow_custom: false`).
- `single_select`: 2–4 distinct `options` ≤18/8 (40) each, `allow_other?: boolean`, `default_value?` matching an option.
- `multi_select`: same `options` limits; `default_selected?: string[]` must be a subset of `options`.
- `textarea`: `placeholder?` ≤80/40 (120), `max_length?` 1–500 (default 240). Trimmed `default_value?` must fit the effective `max_length`.

`starter_prompts` (0–8) are a legacy fallback. Already submitted or published listings need 1–8 non-empty prompts until both card lists are complete. Aim for 3–5 single-action requests, each ≤15 words and ≤80/35 characters (200).

### Private handoff

`onboarding_text` (English, ≤16,000 characters) is reference material for Manus after Remix, not a script for the first conversation. Record relevant routes, workflows, customization points and actual file paths. Note any demo sign-in or launch limits, seed behavior and required secret names. Copies include the database schema, not source rows or secret values. Omit personal data and credentials.

### Metadata and media

- `slug` (≤96, `^[a-z0-9]+(?:-[a-z0-9]+)*$`), `category_id` from `categories[].id`, ≤10 distinct `tag_ids` from `tags[].id`. The owner's profile binds automatically (`myCreator.creatorId`). Set `site_default_language` and `site_supported_languages` from `supportedLocales` according to the actual site UI, default first (≤30); omit both if unknown.
- Capture the public site headlessly. If unavailable, leave media untouched and ask the owner to upload in the Marketplace tab. Show clean, working screens without overlays, test debris or broken assets.
  - `cover_url`: desktop hero above the fold, 16:9. Optional `mobile_cover_url`: genuine portrait capture at 390×844 without horizontal overflow; scale proportionally.
  - `gallery`: ≤10 `{url, device}` entries, ideally 2–5 workflows in Story order. Match `device` to the capture (`desktop` or `mobile`).
  - Optional `cover_video_url` / `mobile_cover_video_url`: silent, watermark-free 8–12s loop showing the hero and a core interaction.
- Images: WebP ≤5 MiB, long edge ≤2048 px (≤8192 px for ≥3:1 aspect ratio); mobile cover ≤960 px long edge, ≤2 MiB (aim ≤300 KB). Videos: `video/mp4` or `video/webm` ≤50 MiB.
- `POST marketplace/media/presign` with `content_type` and `size_bytes`, then `PUT` raw bytes to `uploadUrl` with matching `Content-Type`. Save the permanent `assetUrl` (HTTPS `.webp` for images), not a signed or source storage URL.

After saving, report missing pre-checks, Creator profile or required fields (title, slug, subtitle, category, cover, description and both first-card lists). Only the user reviews, consents and clicks **Submit for review** in the Marketplace tab.

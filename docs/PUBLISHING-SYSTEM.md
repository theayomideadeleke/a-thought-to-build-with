# Publishing System and Content Model

## Recommended MVP approach

Use Supabase as the hosted content store for the first version, with a small private web dashboard for the creator. Supabase provides a managed PostgreSQL database and authentication, so we do not need to operate our own server for the MVP.

This is a proposed implementation choice, not a live Supabase project. No account, database, credentials, or deployment has been created yet.

## Publishing workflow

1. The creator signs in to the private dashboard.
2. The creator writes a thought and optionally assigns a category.
3. The creator chooses a publication date and saves it as a draft or schedules it.
4. The app requests the thought scheduled for the current date.
5. The app and native widgets display the same published thought.
6. The app caches the latest thought so it can still be displayed when the phone is temporarily offline.

Only authenticated creator accounts can create, edit, schedule, or unpublish content. App readers can only retrieve published thoughts.

## Thought record

| Field | Purpose |
| --- | --- |
| id | Unique identifier |
| text | The thought shown to readers |
| publish_date | Calendar date the thought is intended for |
| status | draft, scheduled, published, or archived |
| category | Optional theme or subject |
| context | Optional private editorial note; not shown on the widget |
| source | Optional Scripture reference or other source |
| created_at | Creation timestamp |
| updated_at | Last-edit timestamp |

Use a unique constraint on publish_date for the MVP so two thoughts cannot accidentally be scheduled for the same day. If a day has no published thought, the app should show the most recent available thought with a clear date rather than a blank widget.

## Publication rules

- A scheduled thought becomes eligible for display on its publish_date.
- Drafts are never visible to readers.
- Editing a scheduled thought updates the content that will be delivered on its scheduled date.
- A published thought should not silently change after delivery without the creator intentionally editing it.
- Store dates as calendar dates in the agreed product timezone. Initial product timezone: Africa/Lagos.
- Keep widget payloads small: thought text, display date, and stable thought ID.

## Security

- Enable row-level security.
- Public app access is read-only and limited to published/current content.
- Dashboard writes require authenticated creator access.
- Never place a Supabase service-role key in the mobile app or browser dashboard.
- Use a publish-safe API/view or narrowly scoped database policies for reader access.

## Widget delivery and refresh

Native widgets are not continuously running apps. They read cached/shared data and are refreshed according to iOS and Android scheduling policies. The app should fetch the current thought, update its local/shared widget cache, and request a widget timeline/update. The operating system decides when the widget is redrawn.

The first version should:
- Fetch today's thought when the app opens or resumes.
- Cache the current thought locally.
- Update the native widget after a successful fetch.
- Provide a background refresh opportunity where supported, without promising an exact refresh time.
- Keep the previous valid thought visible if a refresh fails.

## Still to confirm before implementation

- Final app framework and native widget integration strategy.
- Supabase project creation and secure environment configuration.
- Whether archive is included in the first public release or added after the daily experience works.
- Final visual specifications and supported widget sizes for iOS and Android.
# Publishing System and Content Model

## Current implementation

Supabase is the content store for the MVP. The Supabase project has been created and the initial database table and access controls have been applied.

The current table is `public.thoughts`:

| Field | Type / rule | Purpose |
| --- | --- | --- |
| id | UUID primary key | Unique thought identifier |
| thought | text, required | The thought shown to readers |
| publish_date | date, unique, required | Calendar date the thought is intended for |
| status | text, default `draft`; allowed values `draft`, `published` | Publication state |
| created_at | timestamptz | Creation timestamp |
| updated_at | timestamptz | Last-edit timestamp |

The current database does not yet contain category, source, or editorial-context columns. Those can be added later if the publishing workflow genuinely needs them.

## Publishing workflow

1. The creator signs in to a private publishing interface.
2. The creator writes a thought and chooses its publication date.
3. The thought is saved as a draft or marked published.
4. The mobile app retrieves the thought for the current date.
5. The app stores the latest successful response locally and sends the same thought to the native widget.
6. If the phone is temporarily offline, the last successfully retrieved thought remains available.

A unique constraint on `publish_date` prevents two thoughts being assigned to the same calendar date.

## Access and security

- Row-level security is enabled on `public.thoughts`.
- Anonymous and authenticated readers have SELECT grants, but the public read policy only exposes rows with `status = 'published'`.
- The authenticated management policy restricts writes to the designated creator Auth user.
- Authenticated users have database insert, update, and delete grants, but row-level security remains the row-level gate.
- The mobile app must use only the Supabase publishable key.
- Never place a Supabase secret key or service-role key in the mobile app, browser code, or GitHub repository.

## Product timezone and date handling

The intended publishing timezone is `Africa/Lagos`. The app must calculate the current calendar date in that timezone when requesting the daily thought. The database stores `publish_date` as a date, not as a timestamp.

## Widget delivery and refresh

The app fetches the current published thought when it opens or resumes, caches the response, and updates the native widget. iOS and Android decide when widgets are redrawn. A daily update is the target, not a promise of an exact refresh minute.

The widget should keep the previous valid thought visible if a fetch fails. The widget payload should remain small: thought text, display date, and stable thought ID.

## Still to build

- Expo + React Native application shell.
- Supabase read client configured through environment variables.
- Today's thought screen.
- Native iOS and Android widget layouts and app-to-widget updates.
- Widget tap-through to the app.
- Private creator publishing interface.
- Basic archive, if it can be added without distracting from the daily experience.

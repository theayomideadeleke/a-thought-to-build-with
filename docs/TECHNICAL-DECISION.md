# Technical Decision Record

## Decision: Expo + React Native + Expo Widgets

**Status:** Selected for the MVP foundation.

As of December 2026, Expo SDK 59 provides the `expo-widgets` library for native iOS and Android home-screen widgets. The widget layouts are authored in TypeScript using Expo UI primitives, with iOS rendering through SwiftUI and Android through Jetpack Compose.

This allows the app screen and much of the product logic to share one React Native / TypeScript codebase while still using each platform's native widget system.

### Platform notes

- iOS widgets are configured through the Expo Widgets config plugin and support the native WidgetKit families selected in app configuration.
- Android widgets must be enabled explicitly with `enableAndroid: true` and an Android application package identifier.
- The widget runs in an isolated runtime. It receives display data through widget props and cannot read app state or make network requests itself.
- The app fetches the thought from Supabase, caches it, and passes a small snapshot to the widget.
- The operating system controls widget refresh timing.
- The Expo Widgets package requires a development build; Expo Go is not sufficient for testing native widgets.

### Data access

The mobile app reads only published rows from `public.thoughts`. Supabase URL and publishable key are configured as public-client environment variables. No privileged database key is shipped in the app.

### Initial implementation sequence

1. Create the Expo application structure.
2. Add environment-based Supabase client configuration.
3. Implement today's thought retrieval using the `Africa/Lagos` calendar date.
4. Build the quiet daily thought screen and local cache.
5. Implement the iOS and Android widget layouts.
6. Update the widget when fresh data is retrieved.
7. Verify tap-through, offline fallback, truncation, contrast, and refresh behaviour on real devices.

### References

- [Expo Widgets documentation](https://docs.expo.dev/versions/latest/sdk/widgets/)
- [Expo SDK 59 release notes](https://expo.dev/changelog/sdk-59)

# Thoughts to Build With

A quiet daily thinking companion. One considered thought, delivered to a person's phone each day.

## Product experience

- A native home-screen widget for iOS and Android.
- One concise thought displayed directly on the home screen.
- Tapping the widget opens the app to the current thought.
- A simple archive may follow after the daily experience is working reliably.
- Thoughts are prepared and scheduled centrally, without changing app code for each new publication.

The widget is intentionally restrained: small title, thought text, no creator signature, no decorative card or unnecessary controls.

## Content principles

Thoughts should reveal a distinct way of noticing, interpreting, and making decisions. They may draw from Scripture, lived experience, leadership, relationships, work, identity, conviction, decisions, and everyday observations.

Avoid generic motivation, familiar clichés, forced inspiration, and explanations that every thought does not need.

## Technical direction

The first app will use **Expo + React Native**, with **Expo Widgets** for native iOS and Android home-screen widgets. Expo's current widget library provides native SwiftUI-backed iOS widgets and Jetpack Compose-backed Android widgets from a shared TypeScript project. Android widget support must be explicitly enabled in the app configuration.

The app will use **Supabase** as its content database. The Supabase project and the initial `public.thoughts` table, row-level security policies, and grants have been created. The mobile app will use only the public publishable key and read published thoughts; privileged keys must never be included in the app.

The repository is separate from the REWORDED website and must not modify that website.

## Product identity

- Product: **Thoughts to Build With**
- Wider brand: **REWORDED**
- Underlying philosophy: **The Architecture of Becoming**
- Do not display a creator-name line in the widget.

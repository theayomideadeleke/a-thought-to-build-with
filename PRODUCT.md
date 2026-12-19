# Thoughts to Build With — Product Brief

## Product identity

- **Product name:** Thoughts to Build With
- **Creator credit in the widget:** Do not display a creator name.
- **Visible title:** “Thoughts to Build With” (small and understated).
- The product should stand on the thought itself, not on a prominent personal-brand signature.

## Product promise

Deliver one carefully chosen thought each day that a person can read, remember, and use. The thought is the product.

This is a quiet daily thinking companion, not a social feed, a motivational quote-card app, or a content platform built around endless scrolling.

## Primary experience

1. A person sees the current thought on a phone widget, without needing to open the app.
2. The thought is concise, normally one or two sentences.
3. Tapping the widget opens the app directly to that same day's thought.
4. The app opens with today's thought as the central experience.
5. An archive of previous thoughts may be available, but it remains secondary.

## Widget visual direction

Use the supplied lock-screen screenshot as a visual reference for restraint and hierarchy:

- Show “Thoughts to Build With” in small, quiet type.
- Give the thought the visual emphasis.
- Use plain text; do not put the thought inside a coloured card or opaque background panel by default.
- Avoid borders, decorative illustrations, badges, and unnecessary controls.
- Keep the text legible against the user's chosen wallpaper or widget surface. If a platform requires a material or tint for legibility, keep it subtle and test it on real devices.
- Do not show “by Ayomide Adeleke” or another creator-name line in the widget.

The screenshot is a styling reference, not a promise that the operating system permits arbitrary text placement over the clock or wallpaper. iOS and Android offer different widget and lock-screen layouts. The implementation must use supported native widget formats and test the closest available text-first presentation on each platform. Do not claim identical placement across devices.

## App experience

- Today's thought is the first thing users encounter.
- Present it with generous breathing room and readable typography.
- Keep navigation and secondary features quiet.
- Previous thoughts can live in a simple archive.
- Do not force every thought into an explanation, reflection question, or action exercise. Some thoughts should stand on their own.

## Content requirements

Each daily item should support:
- A unique ID
- The thought text
- The date it is scheduled to appear
- An optional category or theme
- Optional supporting context or source, when relevant

Thoughts should be specific, considered, and useful. They may come from Scripture, lived experience, leadership, relationships, work, identity, conviction, decisions, or everyday observations. They should not all be wealth-focused or direct Bible quotations.

Avoid generic motivation, familiar clichés, forced inspiration, and unnecessary explanation. The writing should reveal a distinct way of noticing, interpreting, and making decisions.

## Daily publishing and refresh

The content should be prepared and scheduled ahead of time through a workflow that does not require editing app code for every new thought.

The app and widgets should cache the latest available thought and handle temporary loss of network access gracefully. The operating system controls widget refresh timing, so the product can target a daily update but must not promise an exact refresh minute.

The publishing mechanism and backend are still to be selected before implementation.

## Visual character

The broader visual direction is editorial, minimal, warm, and composed. The widget itself should remain especially restrained: typography and whitespace first. The app may use the established ivory, oxblood, chocolate, and muted warm-neutral palette, but the widget should not add a coloured panel just for decoration.

## MVP boundaries

Include:
- A daily thought
- Native iOS and Android widget support
- Tap-through from widget to the matching thought
- A simple app screen for today's thought
- A basic archive, if it can be added without distracting from the daily experience
- A practical way to prepare and schedule future thoughts

Do not add by default:
- A social feed, comments, likes, or follower features
- A complex library-first experience
- Mandatory long reflections or exercises under every thought
- Prominent creator branding on the widget
- Decorative quote cards or coloured background boxes
- Push notifications as a substitute for the widget

## Technical constraints to respect

A real home-screen widget is required; a website shortcut or app icon is not an equivalent. Use the native widget systems on iOS and Android. Confirm the cross-platform app approach and native integration plan before committing to a framework. Design and test the actual widget layouts on supported devices, including text truncation, contrast, refresh behaviour, and tap-through routing.

# Thoughts to Build With

**A daily thinking companion by Ayomide Adeleke.**  
Created independently and connected to the wider work of **REWORDED**.

## Purpose

Thoughts to Build With brings one carefully chosen thought to a person's home screen each day. The thought may come from Scripture, lived experience, leadership, relationships, work, identity, conviction, decisions, or everyday life.

The aim is not to deliver a daily motivational quote. It is to offer a useful perspective that helps people notice, interpret, and build differently.

## Product experience

- A native home-screen widget for iOS and Android.
- One short thought displayed each day.
- A tap opens the app to the thought and its context.
- A shared, centrally managed library of thoughts, prepared and scheduled ahead.
- A quiet, editorial visual identity consistent with the product's thoughtful, clear voice.

## Content principles

- Thoughts should be specific, considered, and useful.
- Avoid generic motivation, clichés, and forced inspiration.
- Keep the home-screen thought concise, usually one or two sentences.
- Draw from a broad range of life: identity, faith, relationships, work, leadership, money, capacity, expression, decisions, and daily systems.
- Do not make the experience wealth-centric or assume every thought must be a direct Bible quotation.

## Initial product scope

1. A daily thought feed in the app.
2. Native iOS and Android home-screen widgets.
3. A content model with thought text, category, publication date, and optional supporting context.
4. A simple publishing workflow for scheduling thoughts in advance.
5. Deep-linking from the widget to the relevant thought.

## Technical direction

The app should share as much application code as practical across iOS and Android while using each platform's native widget technology (Apple WidgetKit and Android App Widgets). Widget refresh timing is ultimately controlled by the operating system, so the product should not promise an exact refresh minute.

The implementation framework and content-delivery approach will be selected before the app is scaffolded. The existing REWORDED website is a separate project and must not be modified by this repository.

## Product and intellectual property

- Product: **Thoughts to Build With**
- Creator: **Ayomide Adeleke**
- Wider brand: **REWORDED**
- Underlying philosophy: **The Architecture of Becoming**

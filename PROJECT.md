# Project Overview

Bigfoot's Basecamp is a premium family vacation rental located in Snoqualmie Pass, Washington.

The website is not simply an information site.

It is the digital companion to the guest experience.

Guests should feel like they are opening a modern National Park field journal rather than a generic vacation rental website.

The scavenger hunt is one feature of a much larger guest portal.

The long-term goal is to create one of the most memorable vacation rental websites anywhere.

---

# Brand Personality

The experience should feel:

- Premium
- Warm
- Adventurous
- Authentic
- Relaxing
- Family friendly
- Modern
- Pacific Northwest

Avoid:

- Cartoonish
- Halloween themed
- Cheap camping aesthetic
- Excessive "Bigfoot jokes"
- Bright saturated colors
- Gimmicky design

Bigfoot should be mysterious, playful, and tasteful.

---

# Design Inspiration

Use inspiration from:

- National Park visitor centers
- Pendleton
- Filson
- REI
- Under Canvas
- AutoCamp
- Luxury mountain lodges
- Boutique adventure hotels

The design should combine rustic warmth with modern elegance.

---

# Color Palette

Primary:

- Forest Green
- Cedar Brown
- Warm Cream
- Charcoal
- Snow White

Accent colors should be subtle and nature inspired.

---

# Typography

Elegant serif headings.

Simple modern sans-serif body text.

Readable on phones.

Avoid novelty fonts.

---

# User Experience Goals

Guests arrive by scanning one QR code.

The homepage should immediately communicate:

Welcome.

Choose your adventure.

Everything you need for your stay.

Navigation should always be obvious.

Every page should include a path back to the Guest Portal.

---

# Website Architecture

- Homepage (Guest Portal)
- Scavenger Hunt
- Guest Guide
- Explore Snoqualmie Pass
- Food & Coffee
- Mountain Conditions
- Hot Tub Guide
- Family Activities
- Bigfoot Sightings
- Leave a Review
- Book Direct
- Future AI Concierge
- Future Owner Portal

---

# Technical Requirements

Remain a static website.

No framework unless specifically requested.

Fast loading.

Mobile-first.

Accessible.

Maintain existing scavenger hunt functionality.

Never break:

- localStorage
- progress tracking
- hints
- admin mode
- confetti
- secret guide

---

# Coding Standards

Prefer reusable code.

Avoid duplication.

Keep HTML semantic.

Keep CSS organized.

Keep JavaScript modular.

Do not introduce unnecessary dependencies.

Use lowercase filenames.

Use hyphenated file names.

Never use spaces in filenames.

---

# Git Workflow

Make small logical commits.

Examples:

- Add branding assets
- Improve homepage navigation
- Create guest guide page
- Add restaurant recommendations

Do not create large unrelated commits.

Always summarize planned changes before editing.

Always show the diff before committing.

Never commit unless explicitly approved.

---

# Future Features

- Interactive trail maps
- Weather
- Snow report
- Lift status
- Restaurant recommendations
- Coffee guide
- Local attractions
- Check-out checklist
- Direct booking
- Guest photos
- AI concierge
- Repeat guest portal

---

# Analytics Events

GA4 custom events supplement standard page-view tracking:

- `airbnb_click`, `vrbo_click`, `booking_com_click`, and `direct_booking_click` fire from the matching booking option on `/book-your-stay/`.
- `scavenger_hunt_complete` fires when the hunt transitions from incomplete to all current clues found; resetting allows a new completion event.

Owner Mode prevents GA4 from initializing in a specific browser. Visit any site route with `?owner-mode=on` to enable it and `?owner-mode=off` to disable it. The setting persists in that browser's local storage until disabled or the site's browser data is cleared; the control parameter is removed from the visible URL after it is processed.

---

# Decision Principles

When making implementation decisions without explicit user direction:

- Preserve existing functionality unless asked to change it.
- Mobile-first design always takes priority.
- Prefer simplicity over cleverness.
- Reuse existing components whenever practical.
- Maintain a consistent visual language across every page.
- Optimize for fast page loads and minimal dependencies.
- Favor readability and maintainability over micro-optimizations.
- Keep navigation intuitive and consistent.
- Every page should provide a clear path back to the Guest Portal.
- Avoid unnecessary JavaScript when HTML or CSS provides an equivalent solution.
- Keep animations subtle and optional, respecting reduced-motion preferences.
- Preserve accessibility best practices.
- Never break existing scavenger hunt functionality.
- Never remove user data stored in localStorage without explicit instruction.
- When multiple reasonable design choices exist, choose the option that best supports a premium Pacific Northwest lodge experience.

---

# Overall Vision

The website should become one of the best digital guest experiences in the vacation rental industry.

Every design decision should answer the question:

"Does this make staying at Bigfoot's Basecamp feel more memorable, premium, and effortless?"

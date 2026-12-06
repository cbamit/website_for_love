# অমুর মনে হিমি

A cinematic, interactive romantic website built as a personal Bengali storytelling experience.

> **অমু এই ছোট্ট পৃথিবীটা শুধু হিমির জন্যই তৈরি করেছে।**

## Overview

**অমুর মনে হিমি** is a mobile-first web experience that combines cinematic storytelling, romantic interactions, animated flowers, a magical garden, and personal chapters. The experience is intended for one special person and uses Bengali as the primary language, with small English labels and captions.

This project is built with plain HTML, CSS, and JavaScript—no frontend framework or build step is required.

## Key Features

- Cinematic black-screen opening with a gentle boot sequence
- Playful Bengali identity-verification gate
- Eleven-flower ceremony with receive progress and bloom animations
- A gradually growing illustrated garden
- Interactive magical garden with flowers, fireflies, butterflies, and atmospheric effects
- Six-part story mode:
  - How it all started
  - Little things about the special person
  - Memories gallery
  - Things never said
  - Open-when letters
  - A playful closing question
- Polaroid lightbox and animated chapter transitions
- Responsive layouts for mobile phones, tablets, and desktops
- Bengali typography and accessibility-friendly markup
- No-index metadata to discourage search engine indexing

## Design Direction

The visual system is dreamy and cinematic, using a restrained romantic palette:

- Midnight blue: `#17182D`
- Lavender: `#7772A9`
- Blush pink: `#F4BFCB`
- Warm cream: `#F7E9D8`
- Warm gold: `#F5C982`
- Deep purple: `#29233E`
- Soft white: `#F8F4F7`

Typography combines elegant Latin fonts with Bengali fonts:

- Cormorant Garamond
- DM Sans
- Caveat
- Hind Siliguri
- Noto Sans Bengali

## Technology

- HTML5
- CSS3
- Vanilla JavaScript ES6+
- GSAP
- GSAP ScrollTrigger
- SVG and CSS illustrations
- Google Fonts

## Project Structure

```text
.
├── assets/              # Images and static media
├── css/
│   ├── main.css         # Core styles and design system
│   ├── animations.css   # Shared animation styles
│   ├── garden.css       # Garden and flower visuals
│   └── responsive.css   # Breakpoints and responsive layout
├── data/                # Editable personal content
├── js/
│   ├── app.js           # Application entry point and scene state
│   ├── chapters.js      # Story chapters and interactions
│   ├── flower-ceremony.js
│   ├── garden.js
│   ├── navigation.js
│   ├── surprise.js
│   └── verification.js
├── index.html
└── project prompt.txt
```

## Running Locally

No build tools are required.

```bash
git clone https://github.com/cbamit/website_for_love.git
cd website_for_love
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

Opening `index.html` directly may still work for static files, but a local HTTP server is recommended for ES modules and browser module loading.

## Personal Content

The website is intended to remain easy to personalize. Keep editable content such as names, flower messages, timeline entries, compliments, memories, letters, and final surprise text organized inside the `data/` directory and related JavaScript modules.

Before sharing:

- Replace placeholders with approved personal content.
- Do not invent dates, photographs, or relationship memories.
- Check Bengali text and responsive rendering.
- Never place passwords or sensitive secrets in client-side code.

## Privacy Notice

The name-based identity screen is a playful personal gate, not real authentication. It does not protect private content from direct access.

The page contains no-index, no-follow metadata, but genuine privacy requires server-side authentication or a protected hosting layer, HTTPS, and an appropriate access policy.

## Responsive and Accessibility Support

- Mobile-first layout
- Minimum 44px interactive targets
- Touch and mouse support
- Keyboard navigation and visible focus indicators
- Semantic HTML, labels, and live regions
- Skip link
- Reduced-motion support
- Optimized animations and mobile-safe layouts

## Deployment

The project can be hosted by GitHub Pages or any static web host.

For GitHub Pages:

1. Open repository **Settings**.
2. Select **Pages**.
3. Choose **Deploy from a branch**.
4. Select the `main` branch and the root directory.

## License

No license is specified for this repository. Copyright remains with the repository owner unless a license is added.

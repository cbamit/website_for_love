# Assets Directory Guide

Replace or add optimized media assets in the folders below when personalizing the experience:

- `images/flowers/` — Custom botanical illustrations or WebP/AVIF cutouts for the six flowers (optional override over the built-in SVG flower illustrations).
- `images/memories/` — Personal photographs optimized as `.webp` or `.avif` (recommended max width `1400px` for lightbox, `720px` for Polaroid cards). Update paths in `data/memories.js`.
- `images/backgrounds/` — Optional subtle texture or atmospheric backdrops.
- `images/illustrations/` — Optional bespoke artwork for chapter headers.
- `audio/` — Licensed, public-domain, or original background music (`.mp3` / `.ogg`) referenced in `data/letters.js`.
- `fonts/` — Optional self-hosted `.woff2` font files if deploying completely offline without Google Fonts.

## Privacy Note
If hosting private photographs or personal audio, place the entire site behind server-side authentication (or private access control such as Cloudflare Access / password-protected hosting). Unlisted URLs and `noindex` tags alone do not enforce access control.

# Fonts for share images (Open Graph cards)

All fonts are licensed under the SIL Open Font License 1.1 (license texts in this folder).

| File | Family | Used by |
| --- | --- | --- |
| `bricolage-700.woff`, `bricolage-latin-ext-700.woff` | Bricolage Grotesque (latin, latin-ext) | Titles: `lib/og.jsx` (English cards, built by next/og) and `scripts/render-locale-og.mjs` |
| `inter-500.woff`, `inter-latin-ext-500.woff` | Inter (latin, latin-ext) | Body text: same |
| `noto-sans-devanagari-500.woff`, `noto-sans-devanagari-700.woff` | Noto Sans Devanagari | Hindi cards: `scripts/render-locale-og.mjs` |
| `noto-sans-arabic-500.woff`, `noto-sans-arabic-700.woff` | Noto Sans Arabic | Arabic cards: `scripts/render-locale-og.mjs` |
| `noto-sans-jp-500.woff2`, `noto-sans-jp-700.woff2` | Noto Sans JP | Japanese cards: `scripts/render-locale-og.mjs` |

The latin-ext, Devanagari and Arabic files come from the Fontsource npm packages (`@fontsource/inter`, `@fontsource/bricolage-grotesque`, `@fontsource/noto-sans-devanagari`, `@fontsource/noto-sans-arabic`, version 5.3.0). The Japanese files come from `@fontsource/noto-sans-jp` 5.3.2.

Why localized cards are pre-rendered: next/og (Satori) cannot shape Devanagari or Arabic (no reordering or joining; it also fails to parse Noto Sans Arabic's substitution tables), so the localized cards are rendered once in Chromium, which shapes every script correctly, and saved to `public/og/<locale>/`. Re-run `npm run og:locales` after changing localized titles.

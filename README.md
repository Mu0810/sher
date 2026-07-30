# दीवान-ए-जॉन · Diwan-e-Jaun

An animated web edition of the book **«जॉन एलिया»** — the complete readable text of
the Urdu poet [Jaun Elia](https://en.wikipedia.org/wiki/Jaun_Elia) (1931–2002) as printed
in that book, in Devanagari.

No build step, no dependencies. Open `index.html` and it runs.

## किताब में क्या है / What's inside

| | |
|---|---|
| ग़ज़लें · ghazals | **128** (incl. 36 the book itself reprints) |
| नज़्में · क़तए · nazms & qatas | **20** |
| शेर · standalone couplets (सफ़ा ४४) | **21** |
| कुल कलाम · total pieces | **169** |
| मिस्रे · lines | **2,436** |
| सफ़े · pages covered | **48** |

## Editorial policy

The text follows **the book**, not the canonical/published readings. This is deliberate:

1. **The book wins.** Where the book's wording differs from the famous version, the book
   stands. Both variants survive on their own pages — सफ़ा ०८ prints
   *"कितने ऐश **उड़ाते** होंगे"*, सफ़ा ३४ prints *"कितने ऐश **से रहते** होंगे"*.
2. **The broken encoding is decoded, nothing is rewritten.** The source PDF uses a legacy
   Devanagari font with no Unicode mapping, so दिल arrived as `ददि`, ज़िंदगी as `लजन्दगी`,
   सफ़र as `स़िर`. Matras and nuqtas are restored — no word is changed, added or "improved".
   Oddities the book actually prints are kept (*निदासी*, *आशोभना सूरत*, *ज़राज़ी इस किस्से की*).
3. **The book's repetitions are the book.** Pages 1–17 and 18–43 print many of the same
   ghazals twice, so each appears twice here with its own सफ़ा and a **मुकर्रर** badge.
   A toggle collapses them (169 → 133).
4. **Nothing invented where the scan died.** The long nazm «दरख़्त-ए-ज़र्द» (सफ़ा ४९–५२) is too
   corrupted to reproduce honestly, so it is left out and said so, rather than filled in.

Every piece carries its printed page number, so any line can be checked against the book.

## Features

- Ink-drop preloader, then a curtain reveal
- Canvas ambience: drifting motes and huge faint Devanagari glyphs; motes are drawn toward
  the pointer and spin threads of light back to it
- Custom lagging cursor that swells to a “पढ़िए” label over cards
- Hero title revealed per **grapheme cluster** (never per code point — see below)
- Two शेर marquees running opposite ways, pausing under the pointer
- 169 cards: staggered scroll reveal, 3D tilt, cursor-tracking glow, shine sweep
- Reader overlay: line-by-line staggered reveal, scroll-linked progress rail,
  `←`/`→` to walk the set, `Esc` to close, `/` to focus search, copy-to-clipboard
- Live search across every मिस्रा, kind filters, मुकर्रर toggle
- **Bilingual interface** — a `हिं / EN` switch in the header swaps only the chrome
  (nav, labels, buttons, notes, timeline, numerals: `१६९` ⇄ `169`, `सफ़ा ०८` ⇄ `p. 8`).
  **The poetry is never translated or transliterated** — every ghazal, nazm and sher stays
  exactly as the book prints it, in both modes. Choice is persisted.
- Night (ink) / day (parchment) themes, persisted
- Full `prefers-reduced-motion` fallback; touch devices drop cursor and tilt

## Devanagari notes (hard-won)

- **Split by grapheme cluster, not code point.** Splitting `जॉन` per code point orphans the
  `ॉ` into a dotted-circle placeholder and tears `लि` apart. `MOTION.clusters()` keeps a base
  letter with its matras/nuqta/anusvara, and lets a virama pull the next consonant in so
  conjuncts (क्ष, ल्ल) never break.
- **Latin fonts have no Devanagari.** Cormorant Garamond and Rozha One render `१९३१` as tofu,
  so every font stack falls back to a Devanagari face — the browser then substitutes per glyph.
- **Rozha One maps Devanagari digits to Latin figures** (verified against an isolated font
  probe), so `१,६१३` drew as `1,613`. All numerals use Tiro Devanagari Hindi.
- **Wide `letter-spacing` detaches nuqtas** (क़ता renders as क ता), so labels keep tight tracking.

## Structure

```
index.html          — markup, with data-i18n hooks on every interface string
css/style.css       — design system, layout, components
css/animate.css     — keyframes, scroll reveals, reduced-motion
js/data.js          — the book's text + editorial policy in the header
js/i18n.js          — hi/en interface dictionary (no poetry in it)
js/motion.js        — canvas, cursor, scroll engine, split text, tilt, marquee
js/app.js           — render, filters, search, reader, theme, language
```

Interface strings are marked up declaratively, so adding a third language means adding one
block to `js/i18n.js` and nothing else:

```html
<span data-i18n="stat.pages">सफ़े</span>
<input data-i18n-ph="c.search">
<p data-i18n-html="d.note"></p>
```

Data shape — one renderer handles every kind:

```js
{ id, kind: 'ghazal' | 'nazm' | 'qata' | 'sher', page, title,
  blocks: [[line, line], …], dup? }
```

## Running it

Open `index.html` directly, or serve the folder:

```sh
python3 -m http.server 8000
```

Fonts load from Google Fonts; offline, it falls back to system Devanagari faces.

## Credit

All poetry is by **जॉन एलिया (Jaun Elia)**, transcribed from the supplied book.
The code is hand-written — no animation library.

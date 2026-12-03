# Project guide

## File map

| File | Responsibility |
| --- | --- |
| `index.html` | Opening, journal, previous/next controls and modal month index |
| `data/challenges.js` | The 24 numbered prompts, dates and handwritten encouragements in reading order |
| `data/artwork.js` | Optional image and text-layout settings keyed by page |
| `journal.js` | Opening timing, page rendering, gestures, transitions, image preloading and saved progress |
| `journal.css` | Portrait print, matte, double rules, paper grain, type scale and motion |
| `assets/camera/rangefinder.svg` | Replaceable opening camera, also used as the introduction and closing vignette |
| `assets/artwork/` | Future introduction, challenge and closing prints |
| `assets/fonts/` | Allura Regular and its redistribution license |

## Page and artwork settings

The render order is introduction (0), challenges (1–24), then the closing letter (25). The artwork keys are `intro`, `01` through `24`, and `closing`. Suggested filenames are `introduction.webp`, `challenge-01.webp` through `challenge-24.webp`, and `closing.webp`.

For example, after adding the Flower Power print, edit the existing object in `data/artwork.js`.

```js
const artwork = {
  '05': {
    image: './assets/artwork/challenge-05.webp',
    layout: {
      position: 'center bottom',
      scale: 'contain',
      x: 'auto',
      y: '1rem',
      width: 'min(86%, 23rem)',
      align: 'center',
      text: '#533825',
      note: '#52604c',
      accent: '#96713f',
      heading: 'clamp(2.8rem, 9vw, 4.4rem)',
      body: 'clamp(1.06rem, 3vw, 1.22rem)',
      overlay: 'linear-gradient(transparent, rgba(248, 236, 210, .15))'
    }
  }
};
```

Every setting is optional. The default `contain` keeps the full image visible and exposes parchment around differently proportioned art. Use `cover` only after checking the crop. The horizontal offset `x` sets the text block’s left margin. The vertical offset `y` adds space above the block in the centered column. Check the longest paragraph at the smallest viewport after adjusting either offset. The frame grows vertically as needed. All copy remains selectable HTML.

Register an image only after its file exists. Blank entries generate no image requests. A failed configured image leaves parchment visible, although the browser can report the failed network request. Current and adjacent artwork are warmed on demand and reused during the visit.

## Shared visuals and motion

The dark surround, ivory stock, double-line gold border, serif body and calligraphic titles follow the typography reference. Seasonal accent values live in `decorate`. CSS variables on `:root` and `#page` supply shared typography, ink and layout defaults.

The `timing` object in `journal.js` controls camera preparation, message dwell, page departure, writing duration and stagger. The corresponding short shutter and arrival keyframes live in the stylesheet. Returning to a viewed page uses a shortened reveal. Reduced motion removes the visual effects while retaining each greeting. The opening artwork and animated lens are separate. Preserve the SVG’s 360 × 210 viewBox and lens center at (187, 115), or reposition `.iris` over the new lens.

## State and verification

The storage key is `didika.lens.2027.v1`. Its fields are `opened`, `last` and `viewed`. Clearing this key restores the first-visit experience. Navigation still works when storage is unavailable.

After replacing artwork, check the four target phone widths (390, 393, 402 and 440 CSS pixels), portrait desktop framing, text selection, vertical scrolling, edge gestures and both reduced-motion settings. A physical iPhone remains the final check for Safari browser chrome, safe areas and gesture feel.

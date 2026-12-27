# Chiaro website

Static site for Chiaro, a desktop photo editor that runs entirely on the user's computer. No build step: `index.html`, `css/`, `js/`, `fonts.css`, `img/`. Serve the folder over HTTP to preview it; the scripts and photos can't load from `file://`.

## Style

Dark, warm and quiet, so the photo is the brightest thing on screen. The page ends in one cream section, like the "after" half of the logo.

### Color
Use the CSS variables in `css/tokens.css`. Don't add new colors or a light theme.

| Variable | Value | Use |
| --- | --- | --- |
| `--canvas` | `#141210` | Page and photo background |
| `--bar` | `#1d1a17` | Header, alternate sections |
| `--panel` | `#231f1c` | Panels, alternate sections, footer |
| `--card`, `--card2` | `#2c2824`, `#37322d` | Controls; value pills and chips |
| `--line`, `--line2` | `#ffecd612`, `#ffecd626` | Hairlines; control and card borders |
| `--text`, `--text2`, `--text3` | `#f1ebe4`, `#b8ada1`, `#9a8e81` | Main, secondary, faint text |
| `--accent`, `--onAccent` | `#f0a646`, `#24180a` | Main button and "on" states; text on them |
| `--selBg`, `--selText` | `#f0a6462b`, `#fbc27b` | Selected items |
| `--ring` | `#f3ae58` | Keyboard focus |
| `--cream`, `--sun`, `--ochre` | `#f7dcae`, `#e9a648`, `#c27a1e` | Logo colors, install section only |

- Keep `--text3` off `--card2`: the contrast is too low for small text.
- `--histogram-*` colors are for the histogram only.

### Type
- Figtree only, from `fonts.css`. It holds Latin characters only.
- h1 36 to 64px and h2 30 to 48px, weight 700, tight line height. h3 20px, weight 600. Body 17px. Nothing below 13px.
- Sentence case everywhere. No all-caps labels.

### Layout and shape
- Full-width sections with a background change between them; content up to 1240px wide.
- Radius: 8px for buttons and images, 12px for windows and panels, 5 to 6px for small pills.
- Prefer real photos, real screenshots and working controls over icons and rows of identical cards.
- No gradients as decoration, no emoji.

### Behavior
- Must work from 360px wide without sideways scrolling, with touch targets around 44px.
- Everything works with the keyboard and shows a focus ring. Respect `prefers-reduced-motion`.
- No analytics, cookies, external fonts or other third-party requests.

## Writing
- Plain, short sentences.
- Say clearly what works today and what is planned. Label mock-ups as mock-ups.
- Don't call Chiaro free or open source until the app repository has a license.

## Code
- Shared styles are in `css/base.css` and `css/components/`, one file per component. Home page styles are in `css/home.css`.
- Shared HTML is in custom elements in `js/components/`: `<site-header>`, `<site-footer>` and `<slider-control>`. On pages other than the home page, use `<site-header home="index.html">`.
- `renderPhoto` in `js/render-photo.js` must give the same result as `src/photoai/core/ops` in the `ChiaroLab/chiaro` repository. If a formula changes there, change it here.

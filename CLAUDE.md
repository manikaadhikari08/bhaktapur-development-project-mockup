# Bhaktapur Development Project website

Static HTML, CSS and vanilla JavaScript that reproduces the "Bhaktapur website prototype" exactly. Keep it that way: no framework, no packages, no redesign unless asked. `README.md` has the file map and the open content tasks.

- The HTML pages and `js/missing.js` are written by `node source/build.mjs`. Change `source/` and `js/data.js`, not the output.
- In `source/templates.js` links are written as `#project`, `#photo-taja` and so on; the build turns them into files. In `js/` use `pageOf('photo-taja')`.
- `img('book/taja-1')` and `pageOf()` add `../` on pages in folders. The site must also work when opened from disk.
- `css/style.css` is the prototype's stylesheet, in its original order; later rules override earlier ones. Type sizes are `--t1` to `--t4` and `--fs-base`, `--fs-sm`, `--fs-xs`. The accessibility rules are at the end.
- The Story Map and the Explore Map / Story Map switch are off on request, not deleted: `STORY_MAP` in `source/templates.js` brings both back.
- WCAG 2.2 AA on every page: see `docs/accessibility.md`. No sideways scrolling from 320px up.
- Never invent historical facts, captions, names or credits.

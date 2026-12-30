# Bhaktapur Development Project website: HTML and CSS

The prototype as a real website: the same markup, styles and behaviour, with a separate HTML file for each page. Open `index.html` in a browser, or upload the folder to any web host. Nothing to install. JavaScript is needed, as in the prototype.

| Path | What it is |
| --- | --- |
| `index.html` | Project, the start page |
| `exhibition.html`, `resources.html`, `gallery.html` | Exhibition, Publications, Gallery |
| `visit.html`, `story.html` | Plan Your Visit: Explore Map and Story Map |
| `photographs/`, `paintings/`, `gallery/` | One page for each image |
| `css/style.css` | All styles, from the prototype |
| `js/data.js` | All content: photographs, paintings, publications, phases, themes, places |
| `js/pages.js` | What each page does |
| `js/site.js` | Menu, messages, narration, tooltip, map sheet on phones |
| `js/tour-map.js`, `js/icons.js`, `js/bricks.js` | Map drawings, icons, brick effect around the mouse |
| `source/` | The page templates and the script that writes the HTML files |

After changing `js/data.js` or `source/`, or adding pictures, run `node source/build.mjs` (Node.js 20 or newer, no packages). It rewrites the 98 HTML pages.

## Before launch

1. **Add the missing pictures.** 112 photographs from the prototype are not in this package: most extra views, and every then-and-now pair except Bolachhen. Those views are left out until the files are added. `docs/missing-images.md` lists them.
2. **Replace the sample paintings** in `js/data.js`. Every name except the first three is invented, every picture except the first is a generated stand-in, and the "Winner" labels are samples.
3. **Add the PDFs.** The Download buttons show a message for now, and "10 MB" is a sample.
4. **Add the recordings** in `NARRATION` in `js/site.js`. English uses the browser's own voice for now.
5. **Write** the Privacy, Cookies and Terms pages, and the caption for "Restoration Works".

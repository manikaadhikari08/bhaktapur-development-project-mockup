# Bhaktapur Development Project website

A static HTML/CSS site converted from the design. To view it, open `index.html` in a browser
(it opens `Project.html`), or serve the folder with any static web server.
It needs no build step.

## Pages
| File | Page |
|---|---|
| Project.html | Project (home/landing) |
| Home-Path-2.html | Home, "people first" variant |
| Exhibition.html | Exhibition |
| Exhibition-Panel.html | Single exhibition panel (`#slug` picks the panel) |
| Then-and-Now.html | Then & Now grid with filters |
| Then-and-Now-Detail.html | Then & Now detail (`#slug` picks the photo) |
| Photo-Archive.html | Gallery, with filters and a lightbox |
| Timeline.html | Timeline |
| Resources.html | Resources |
| Partners.html | Partners |
| Visit.html | Plan your visit, with an interactive walking-route map |
| Contact.html | Contact form with validation |
| Launch.html | Launch / countdown page |

## Structure
- `*.html`: each page's full markup, pre-rendered so it shows before (and without) JavaScript.
- `css/<Page>.css`: the page's styles (fonts load from Google Fonts).
- `assets/`: images.
- `js/preact.min.js`: Preact 10 (MIT), an 11 KB UI library.
- `js/dc-runtime.js`: a small template runtime that runs `{{ }}` holes, `<sc-if>` and `<sc-for>`.
- `js/pages/<Page>.js`: each page's template (as JSON) and its behaviour (`Component` class:
  state, event handlers, filters, form validation and so on). It takes over the pre-rendered markup on load.

To change copy or styling, edit the template in `js/pages/<Page>.js` and the CSS in `css/<Page>.css`.
If JavaScript is on, the template is what's displayed; the HTML in the page file is the no-JS fallback.

## Notes
- The contact form validates and shows a confirmation, but sends nothing: there is no backend.
  To make it send, connect the `submit` handler in `js/pages/Contact.js` to your form service.
- Scroll-linked effects (reveals, sticky header fade) use CSS scroll-driven animations.
  Browsers without support (currently Firefox) show the content without the animation.

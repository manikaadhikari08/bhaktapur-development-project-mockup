# Accessibility: WCAG 2.2 level AA

The look is the prototype's. These things were added or changed for AA, all marked in `css/style.css` or commented in the code:

| Criterion | What was done |
| --- | --- |
| 1.4.3 Contrast | The red is `#bc0020`, not `#c90022`, which fell to 4.3:1 on darker patches of the paper texture |
| 1.4.3 Contrast | The shade behind photo credits is a little stronger |
| 1.4.11 Edges of controls | Search fields have a darker border (3:1) |
| 2.1.1, 2.2.2 House drawing | Plays on hover; focus it and press Enter or Space to play and pause. On phones it plays at once and a tap pauses it. It stays still under "reduce motion" |
| 1.3.1 Headings | A hidden heading "Places on the tour" keeps the heading levels in order |
| 2.5.8 Target size | Small links have a 24px target |
| 4.1.2 Slider | The then-and-now slider announces its position |

The prototype already had a skip link, visible focus, keyboard use of the maps, phases and slider, labelled controls and announced messages.

## Still to check by hand

Automated checks find only part of the problems. Before claiming conformance: read each page with NVDA and VoiceOver, use only the keyboard, zoom to 200% and 400%, test in Firefox and Safari, have the alt texts reviewed by someone who knows the sites, and check the linked PDFs. The tooltip with the full text of a cut-off line cannot be hovered itself (1.4.13); on Publications that line is not shown in full anywhere else on wide screens.

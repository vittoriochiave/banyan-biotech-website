# Banyan Biotech homepage

The company homepage as plain HTML, CSS and JavaScript. No build step, no
framework, no package manager. Open `index.html` in a browser and it works,
offline included.

## What is where

```
index.html            the page: one section per part of the site
css/style.css         every rule the page uses, grouped the same way
js/translations.js    the Italian for each English sentence
js/script.js          three small behaviours
images/               photographs, illustrations, press logos, the logo, icons
fonts/                Figtree, in the four weights the page uses
```

## index.html

One section per part of the page, in the order you meet them when you scroll,
each one labelled with a comment:

    header            the sticky bar
    #introduction     hero
    #about            the problem, and the three headline figures
    #founders         Lucia and Alessia
    #science          how BNBT_001 works, and the preclinical results
    #pipeline         the two assets, the roadmap, the patents
    #news             the two stories, and the press logos
    #investors
    #advisors
    #contact          details and the form
    footer

There are no `style` attributes. Everything an element looks like comes from
its classes, which all start with `bb-` so they can never clash with anything
else you add later.

Most elements carry two classes: one shared and one specific. For example
`class="bb-text bb-body-gap"` is body text that also leaves a gap underneath.
The shared class is what the smaller-screen rules target, so changing a size
for phones is a single edit in one place.

## css/style.css

Read it top to bottom:

1. **Typeface** — the four Figtree weights.
2. **Behaviour** — hover, focus, the reveal as you scroll, the drop-down menus.
3. **The look of each section**, in page order. This part comes after the
   behaviour rules on purpose: these used to be `style` attributes on the
   elements, and sitting later keeps them winning in exactly the same way.
4. **Smaller screens** — every `@media` block, together at the end.
5. **Movement** — the keyframes for the turning tree.

If you move a rule out of part 3 and above part 2, something will change.
Anywhere inside part 3 is safe.

## js/script.js

Three independent functions, each wrapped so a problem in one cannot stop the
others. The page is readable and usable with the JavaScript switched off
entirely; these only add polish.

- `setUpLanguage()` — the English/Italian switch.
- `setUpMenuHighlight()` — underlines the menu item for the section on screen.
- `setUpBackToTop()` — shows the round button after 700px of scrolling.

## Changing the text

Edit the English in `index.html`. If the sentence has an Italian version, its
key in `js/translations.js` is the English sentence exactly as written, so
change it there too. Get it wrong and nothing breaks: that one sentence simply
stays in English.

Names stay in English on purpose, in both languages: the company name, BNBT_001
and Banyan Carrier, people's names and degrees, the universities, the press
titles and the email address.

## Before it goes live

- The contact form does not send anything yet. It needs a form service, or the
  form element of whatever host the site ends up on.
- A privacy policy page is needed before collecting names and email addresses.
  The checkbox already links to `#privacy-policy`.
- `images/og-image.png` is the picture shown when the link is shared. If the
  page moves to a different folder, check that path still resolves.

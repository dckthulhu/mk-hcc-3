# Harambee: Current Design Base

Continue website work in this directory. The homepage is `index.html`.

This pass keeps the supplied colours, type, photographs, sculpted cards, and
boomerang dividers. Focused shared refinements are in
`assets/css/site-updates.css`, loaded after the supplied `style.css`.

Changes include the v2 homepage headline and introduction, an anchored
"All pull together" preview on the word Harambee, fewer decorative labels,
rounded header booking buttons, corrected solution cards, and complete v2
copy in the four solution detail pages. The existing page architecture is
retained.

Shared responsive changes cover the laptop navigation breakpoint, mobile
navigation scrolling, wrapping actions, flexible media and content heights,
small-screen team layouts, and reduced motion. The meaning preview supports
hover, keyboard focus, click/tap, pointer transfer, Escape, and a close control.
The homepage selectors now support keyboard activation and expose their
selected state. Rapid selections cancel previous transitions.

## Verification

From this directory:

```text
python tests/check-site.py
node --check script.js
node --check assets/js/experience.js
node tests/experience.test.cjs
```

The Python check covers all ten pages, HTML nesting, IDs, local references,
34 source-logo hashes, CSS delimiters, and the four v2 solution detail sections.
The new meaning handlers also passed an in-process DOM-double check for hover
intent, pointer transfer, tap pinning, keyboard dismissal, and short viewports.
This does not verify rendered layout or actual browser focus behavior.

Desktop/mobile browser screenshots remain outstanding. Browser access to the
local preview was explicitly denied earlier in this task and was not retried.
The broader team/about/subscription copy has not received a complete new
word-for-word audit in this pass.

## Interaction and Photography Refinements

The header mark is larger in its expanded, scrolled, and mobile states.
Solutions uses a rounded, translucent menu. The meaning preview dissolves in,
draws its title underline, then writes its paragraphs while keeping complete
text available to assistive technology. Reduced motion shows the full text.

The larger, full-colour partner logos use one Web Animations timeline. Hover
changes playback rate rather than duration, preserving the current position.
Keyboard focus pauses the strip; Space toggles persistent pause. Resizing
preserves the loop phase, and reduced motion gives a manual scrolling strip.

The homepage photo stack cycles three existing photographs on click or tap.
It ignores repeat clicks during a transition and announces the selected photo.
Teal and ivory divider strands complement the adjacent colour fields.

About now has a proper purpose layout, a photo-supported difference section,
and proportional image panels. Each solution detail page has an additional
photo pair and clearer offering lists. Bio overlays use a short dissolve with
minimal movement. Existing solution source-copy checks still pass.

The three new DOM/animation-double tests cover carousel continuity, the meaning
reveal lifecycle, reduced motion, and complete photo cycling. They do not
validate real browser rendering or the subjective feel of the transitions.

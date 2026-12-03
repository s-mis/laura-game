# Poskladaj príbeh

A picture-ordering game for children (Slovak). Drag the five story pictures into the boxes in order:
a right picture gets confetti and a chime, a wrong one buzzes, shakes and goes back to the tray.

## Play it

- **Quickest:** open `index.html` in any browser (Chrome, Safari, Edge, Firefox). Works offline.
- **On a tablet, like an app:** put the whole folder on any web host (GitHub Pages, Netlify,
  your own site), open it on the tablet, then choose *Add to Home Screen*. It opens full-screen
  with its own icon and keeps working without internet.

The game scales to fit any screen; landscape works best.

## Change things

Everything editable is at the top of the `<script>` in `index.html`:

- `STORY` — the pictures (in the correct order) and their spoken labels
- `CHEERS` — the words shown after a right answer
- `PARTICLES` — how much confetti per right answer

To use new pictures, replace the files in `assets/img/` (square images, about 720×720 px)
keeping the same names, or change the paths in `STORY`. If you host it as an app, also bump
`CACHE` in `sw.js` (for example `v1` → `v2`) so tablets pick up the change.

## What's inside

```
index.html              the game
manifest.webmanifest    app name, icon and full-screen settings
sw.js                   offline support (when served from a web host)
assets/img/             the five story pictures
assets/fonts/           Fredoka font (SIL Open Font License)
assets/icons/           app icons
```

No internet, accounts or tracking needed. Sounds are generated in the browser, so there are no sound files.

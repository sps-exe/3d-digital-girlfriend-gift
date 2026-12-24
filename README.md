# 3D Digital Gift

A Girlfriend's Day gift that opens in the browser instead of a box. She holds the screen, flies through a 3D tunnel of photos, and unwraps a letter, a bouquet and a wheel of prizes.

**[Open the live demo](https://first-aug-gift.vercel.app)** (best with sound on)

![The opening screen: a 3D tunnel lined with photos](docs/tunnel.webp)

## Why I built it

Most online gifts are a card with a name typed on it. I wanted something that feels like being given a present: you wait, you choose, you unwrap, and there is a surprise at the end.

I sold it for Girlfriend's Day 2026. **18 people bought one, for about ₹14,000 in total.**

## What happens

1. **Hold to start.** Three seconds of holding speeds you through the tunnel.
2. **Scroll the intro.** Huge letters stretch across the screen as you scroll. You can also skip it.
3. **Accept the gift.** YES works. NO runs away from the cursor.
4. **Pick a present.** A letter in an envelope, a bouquet you build yourself, or a prize wheel. Each opened one gets a tick, and you can open them all.
5. **The finale.** A slideshow, confetti and a music box tune.

| Letter | Bouquet |
|---|---|
| ![A love letter with photos pinned around it](docs/letter.webp) | ![A bouquet of roses and lilies](docs/bouquet.webp) |
| **Prize wheel** | **Finale** |
| ![The prize wheel after a win](docs/wheel.webp) | ![The finale with a photo and music player](docs/finale.webp) |

## How it works

It is plain HTML, CSS and JavaScript with no build step. [Three.js](https://threejs.org) draws the tunnel, [StringTune](https://www.npmjs.com/package/@fiddle-digital/string-tune) drives the scrolling letters and [canvas-confetti](https://github.com/catdad/canvas-confetti) does the confetti.

- **An endless tunnel from 15 pieces.** When a piece passes behind the camera, it moves to the far end and gets new photos. Nothing new is created while you fly, so it stays light on phones.
- **The same speed on every screen.** Movement follows real time, not frames, so a 144 Hz monitor is no faster than a 60 Hz phone.
- **A wheel that never lies.** The winner is picked first, then the wheel turns to that slice. The slices, labels and result all come from one list.
- **No outside server can stop it.** Libraries, fonts, photos and music all come from this folder. If the 3D library takes longer than four seconds or 3D is not available, the gift opens at the next screen. It also works with a keyboard and respects reduced-motion settings.

## Make your own

Everything personal is in [`js/config.js`](js/config.js): the name, letter, photos, prizes and song.

```js
const GIFT = {
    name: 'Trisha',
    prizes: ['Date Night 🍝', 'Endless Cuddles 🧸', 'Wish Granted ✨'],
    // photos, letter, song...
};
```

Set `showCredit` to `false` there to remove the "Built by" line from the last screen. The "Happy Girlfriend's Day" headings and the link preview text are in `index.html`.

## Run it

```bash
git clone https://github.com/sps-exe/3d-digital-girlfriend-gift.git
cd 3d-digital-girlfriend-gift
npx serve
```

Then open the address it prints. To publish it, upload the folder to any static host. `node --test` checks that every file is there and that nothing is loaded from another server.

## Project layout

```
index.html       every screen of the gift
qr-menu.html     small landing page for a printed QR code
js/config.js     the personal details
js/tunnel.js     the 3D tunnel
js/script.js     screens, envelope, bouquet, wheel and finale
css/styles.css   all styling
assets/          photos, bouquets, music, fonts and the three libraries with their licences
tests/           checks for missing files
```

The person in the photos is AI-generated and the name is made up.

Built by [Shaurya Pratap Singh](https://github.com/sps-exe).

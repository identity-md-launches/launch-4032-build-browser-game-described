# Rug Rodeo: design

A rider on a living room rug, a butler trying to pull it out from under them, thirty seconds. Every few seconds
more butlers turn up to help him, until a giant one comes down through the ceiling. One mechanic, more of it each time.
Everything here is taken from `src/game`. The menus, the meter, the counters, the pause and Hop buttons
belong to the platform kit (`src/platform`, read-only); the game only colours them through its theme.

## Colours

Theme handed to the kit (`src/game/index.ts`, `gameDefinition.theme`):

| Role | Value |
| --- | --- |
| accent (grip bar, objective rule) | `#ffd23f` |
| ink (kit text over the view) | `#fff4d6` |
| surface | `#2a0f2b` |

Overlay (`src/game/overlay.ts`). Every word has a dark outline in the ink colour, so contrast is measured
against that outline and not against the moving scene:

| Role | Value | Against `#2a0f2b` |
| --- | --- | --- |
| lettering, key caps, speech bubble | `#fff4d6` | 15.9:1 |
| go, gold moon, pressed key | `#ffd23f` | 12.1:1 |
| hopped it (YOINK, HURDLED) | `#7dffb0` | 14.0:1 |
| went wrong (YANK, BONK, SPLAT) | `#ff7a5c` | 6.8:1 |
| about to fall off (arrows) | `#ff5a3c` | 5.6:1 |

World: plum and honey floor, teal damask, brass, a crimson rug with navy, teal and cream. Candles are only
ever green `#1fd65f` or red `#ff2f3d`, and the rug is the only large red shape on the floor. The friends' tails are teal, pink, blue, violet and orange (`src/game/crowd.ts`,
`TAILS`), so they do not read as candles. The name is gold and cream on navy on the rug, and gold on red on the banner
(`src/game/textures.ts`, `rugSurface` and `bannerTexture`).

Hits and grabs flash one lamp and spread a ring on the floor (`src/game/rings.ts`): green for a yank hopped, red-orange
for a yank or a bonk, gold for a gold moon or a new step of the round, the candle's own colour for a slam.

## Typography

One face, one weight: Rubik 900, which the kit's page already carries, then `ui-rounded`, Arial Black and
the system face. Three sizes, from the free area: the shout (24 to 76 px), the caption of a new step at 1.35 of it (up to 103 px), and a
label at 0.45 of it (17 to 30 px) for points, speech and help. Shouts and captions shrink to 90% of the free width and
never wrap. The lettering on the rug and the banner is drawn into the texture in Arial Black, Impact or the system face,
stretched to its box, so it fits whichever is there.

## Components

- **Shout**: one at a time, top centre of the free area, four words at most. A caption is not cut short by a lighter shout.
- **Speech bubble**: the butler's opinion, above his head and clamped to the free area.
- **Kit read-outs**: objective (how many butlers), Grip and Next rank meters, Moons, Time and Score counters, and a
  short notice with the title each time a better rank is reached.
- **The name**: woven into both ends of the rug, the near end always in view, and on a banner every 63 metres that is
  hoisted as the rug arrives (`src/game/banner.ts`).
- **Points**: float up from the moon that was grabbed.
- **Help**: how to lean and hop, drawn as the keys, the thumb or the controller button in use. Shown for up
  to 7 seconds and gone sooner once the player has done both.
- **Lean arrows**: two arrows on the side to lean to. Yellow while a yank winds up, larger and red-orange
  when nearly off. Side and size say it as well as colour.

Each piece claims a rectangle before it draws. One that would leave the free area or cover another is not drawn.
Priority: shout, arrows, help, speech, points.

## How it escalates

`ACTS` in `src/game/rules.ts` is the whole table. Each step has a caption, a fanfare, and the band one semitone higher.

| From | Caption | On the rug | A hopped yank pays |
| --- | --- | --- | --- |
| 0 s | RIDE! | 1 butler | 100 |
| 6.4 s | HE BROUGHT FRIENDS! | 3 | 200 |
| 12 s | BUTLER CONGA! | 6 | 300 |
| 18 s | TOO MANY BUTLERS! | 10 | 400 |
| 23.6 s | GIANT BUTLER! | 10 and a giant | 500 |

Over the same thirty seconds the rug goes from 8 to 16.4 metres a second, bucks more than three times as high, and is
yanked harder and more often. Moons come closer together and larger. From 19 s candles fall in pairs, so the only way
past is a hop. At 29.2 s there is one giant moon, worth 500. The friends fan out in two lines (`src/game/crowd.ts`)
so all of them show and the middle of the hall stays clear, they jump the fallen wax one after another, and they go
down like dominoes when a yank is hopped.

## Layout

Everything is placed from `kit.hud.layout()`, read every frame.

| View | Play camera | Menu camera | Help |
| --- | --- | --- | --- |
| wide | 52 degrees, over one shoulder | side on, action right of the panel | bottom centre |
| upright (narrower than 0.85) | 66 degrees, the butlers' lines closer together, follows the rug more closely | action under the panel, lower on short phones | bottom centre, thumb |
| short | as wide | aimed further round to clear the wider panel | left, clear of the rider |

The view opens up to 5 degrees wider with speed, rolls a little with the lean, and tilts up for the giant. After a round
that was lasted it stays behind the rider, with everybody who pulled on his back.

## Motion, sound and quality

- Reduced motion removes camera shake, roll and widening, every lamp flash, the pop on shouts, blinking keys and end confetti
  refills. The rug still bucks: that is the game.
- Low quality skips the glow pass and halves the scraps. Medium halves shadow resolution and drops multisampling.
- Brightness is capped before the glow pass, so one stray highlight cannot wash out a frame.
- The music runs from 132 to 200 beats a minute through a round. Every event has its own sound.

## Rules worth knowing

A round is 30 seconds. Lean past 0.45 runs away by itself; past 0.8 it costs grip; no grip means thrown.
Four seconds with no input also drains grip, so an idle player always loses. A hop pressed up to 0.16 s early still counts.
Lasting the round adds 500 points. The rank depends on the score and nothing else (`RANKS` in `src/game/rules.ts`):

| Points | Rank |
| --- | --- |
| 0 | Carpet Burn |
| 300 | Human Doormat |
| 900 | Bath Mat Bandit |
| 1,800 | Shag Wrangler |
| 3,200 | Loom Desperado |
| 5,200 | Tassel Tycoon |
| 8,000 | Rug Whisperer |

## Do and don't

- To make the round sillier, add to `ACTS`: more of the same, with a caption of four words or fewer. No second mechanic.
- Place anything drawn over the view from `kit.hud.layout()` and through `Overlay.claim`.
- Keep red and green for candles, and the middle of the hall clear of anything that is not a moon or wax.
- Draw a crowd as instances. The whole line costs seven draws, and seven more for its shadow.

## Validation

Install with `npm install`, rebuild with `npm run build`, and look at the built game with `npx vite preview`.
Run on this source and this `dist`, 29 December 2026, headless Chromium with software rendering.

| Check | Result |
| --- | --- |
| `npm run build` (source check, then Vite) | exit 0, 20 files clean |
| `npx tsc --noEmit -p .` | exit 0 |
| Rules, 300 simulated rounds for each of ten players | idle always thrown, at 5.5 to 5.7 s; holding right at 4.8 to 5.0 s; two clumsy players at a median 13.8 and 19.6 s; one who leans well but never hops lasts 48% of rounds; one who also hops lasts them all. Rank never falls as the score rises |
| Built game at 1280x720 (also with reduced motion), 390x844, 844x390 and 320x640 | every check but one passes at every size; see sound |
| Sound at the output, in a round paced close to real time | 0.18 peak level, pass |
| Controller (lean, hop, pause) and mouse (lean, hop) | pass |
| Design probe (`taste.mjs`), on a copy of `dist` with the frame loop slowed | 14 of 16, see below |

The checks step the game on a test clock. They cover: playing on the next frame after Play; idle loses inside 15 s and
is Carpet Burn; play again and restart start from nothing; pause holds the round; lean and hop by keyboard and by touch;
a full round played by key presses, ending by itself, with all six big captions, 1, 3, 6, 10 and 11 butlers, and the right
score on screen on every frame; no lettering over a kit piece or past an edge; an empty overlay on the end screen; Play and
Play again inside the view; no console errors other than the one below. Their sound line reads zero in most runs,
because the round is stepped in one go and the audio clock hardly moves; the paced sound check above is there for that reason.
Screenshots of the title, all five steps, the giant moon, thrown and lasted were looked at during the work, at 1280x720
and 390x844, and some of them at 844x390.
The giant moon was looked at again on the final build, at 1280x720 and 390x844.

### Better Interface review

| Domain | Coverage |
| --- | --- |
| Accessibility | Checked: keyboard, touch, mouse and controller paths, reduced motion, no meaning by colour alone. Not performed: screen reader, native 200% zoom |
| Layout | Checked at 320, 390, 844 and 1280 wide |
| Writing | Checked: one word each for lean and hop on the title, help, button and captions |
| Typography | Checked for the overlay; the menus are the kit's |
| Colors | The overlay's colours did not change; the ratios above are computed from the source values |
| UI | Checked for the overlay; button states are the kit's |

Found and fixed in this stage: on a phone on its side the end screen pushed Play again out of view, so it has one line
fewer (`src/game/index.ts`); a single file of butlers hid behind the first one (`src/game/crowd.ts`); a moon hung in front
of the rider on the phone title (`src/game/index.ts`); the flash for a hopped yank washed out the butlers
(`src/game/index.ts`); a hop pressed just after a landing was lost (`src/game/ride.ts`); a high score that ended in a fall
could get a lower rank than a smaller one that lasted (`src/game/rules.ts`).

### Open, and why

- **share** (probe): `index.html` has no description, favicon, og:title or og:image. It is a protected platform
  file and this job may not edit it. The kit sets the page title when it starts.
- **chrome** (probe): the title panel has a border and a shadow. It is the kit's panel, also protected.
- three.js warns once that `PCFSoftShadowMap` was removed. The setting is in the kit.
- Frame rate was not measured on a real graphics card, and no physical phone or controller was used.
  A frame is at most about 204,000 triangles in 241 draw calls at high quality.

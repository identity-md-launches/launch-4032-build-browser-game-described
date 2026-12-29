# Rug Rodeo: design

A rider on a living room rug, a butler trying to pull it out from under them, thirty seconds.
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
| did it right (YOINK, HURDLED) | `#7dffb0` | 14.0:1 |
| went wrong (YANK, BONK, SPLAT) | `#ff7a5c` | 6.8:1 |
| about to fall off (arrows) | `#ff5a3c` | 5.6:1 |

World: plum and honey floor, teal damask, brass, a crimson rug with navy, teal and cream. Candles are only
ever green `#1fd65f` or red `#ff2f3d`, and the rug is the only large red shape on the floor.

## Typography

One face, one weight: Rubik 900, which the kit's page already carries, then `ui-rounded`, Arial Black and
the system face. Two sizes, from the free area: the shout (24 to 76 px) and a label at 0.45 of it (17 to 30 px)
for points, speech and help. Shouts shrink to 90% of the free width and never wrap.

## Components

- **Shout**: one at a time, top centre of the free area.
- **Speech bubble**: the butler's opinion, above his head and clamped to the free area.
- **Points**: float up from the moon that was grabbed.
- **Help**: how to lean and hop, drawn as the keys, the thumb or the controller button in use. Shown for up
  to 7 seconds and gone sooner once the player has done both.
- **Lean arrows**: two arrows on the side to lean to. Yellow while a yank winds up, larger and red-orange
  when nearly off. Side and size say it as well as colour.

Each piece claims a rectangle before it draws. One that would leave the free area or cover another is not drawn.
Priority: shout, arrows, help, speech, points.

## Layout

Everything is placed from `kit.hud.layout()`, read every frame.

| View | Play camera | Menu camera | Help |
| --- | --- | --- | --- |
| wide | 52 degrees, over one shoulder | side on, action right of the panel | bottom centre |
| upright (narrower than 0.85) | 66 degrees, follows the rug more closely | action under the panel, lower on short phones | bottom centre, thumb |
| short | as wide | aimed further round to clear the wider panel | left, clear of the rider |

## Motion, sound and quality

- Reduced motion removes camera shake, the candle flash, the pop on shouts, blinking keys and end confetti
  refills. The rug still bucks: that is the game.
- Low quality skips the glow pass and halves the scraps. Medium halves shadow resolution and drops multisampling.
- Brightness is capped before the glow pass, so one stray highlight cannot wash out a frame.
- The music runs from 132 to 184 beats a minute through a round. Every event has its own sound.

## Rules worth knowing

A round is 30 seconds. Lean past 0.45 runs away by itself; past 0.8 it costs grip; no grip means thrown.
Four seconds with no input also drains grip, so an idle player always loses. The last rank, Rug Whisperer,
needs 4,600 points and the full 30 seconds.

## Validation

Run on this source and this `dist`, 29 December 2026, headless Chromium with software rendering.

| Check | Result |
| --- | --- |
| `npm run build` (source check, then Vite) | exit 0, 17 files clean |
| `npx tsc --noEmit -p .` | exit 0 |
| Rules, 300 simulated rounds for each of nine players | idle always thrown, at 5.2 to 5.3 s; holding right thrown at 3.8 s; one who leans well but never hops finishes 71% of rounds; one who also hops finishes nearly all |
| Built game at 1280x720, 390x844, 844x390 and 320x640 | 66 of 66 checks pass |
| Design probe (`taste.mjs`), on a copy of `dist` with the frame loop slowed | 14 of 16, see below |

The 66 checks cover: play starts at once; idle loses inside 15 s; play again, restart, pause and quit to title;
lean and hop by keyboard, touch and controller; lean by mouse; the overlay never under a kit piece or at an edge;
sound measured at the output; the run ending by itself; no console errors other than the one below. They step the
game on a test clock. Screenshots were looked at for the title, play, thrown and lasted states.

### Better Interface review

| Domain | Coverage |
| --- | --- |
| Accessibility | Checked: keyboard, touch and controller paths, reduced motion, no meaning by colour alone. Not performed: screen reader, native 200% zoom |
| Layout | Checked at 320, 390, 820, 844 and 1280 wide, and a resize during a run |
| Writing | Checked: one action word each for lean and hop, the same on the title, help and button |
| Typography | Checked for the overlay; the menus are the kit's |
| Colors | Checked: ratios above are computed from the source values |
| UI | Checked for the overlay; button states are the kit's |

Found and fixed: the hat hid the butler (`src/game/index.ts`, `src/game/puller.ts`); help covered the rider on a
phone on its side (`src/game/overlay.ts`); arrows and points stayed on the end screen (`src/game/overlay.ts`);
a missed moon filled the camera (`src/game/moons.ts`); a stray highlight washed out single frames
(`src/game/stage.ts`); an idle player could last past 15 seconds (`src/game/ride.ts`).

### Open, and why

- **share** (probe): `index.html` has no description, favicon, og:title or og:image. It is a protected platform
  file and this job may not edit it. The kit sets the page title when it starts.
- **chrome** (probe): the title panel has a border and a shadow. It is the kit's panel, also protected.
- three.js warns once that `PCFSoftShadowMap` was removed. The setting is in the kit.
- Frame rate was not measured on a real graphics card, and no physical phone or controller was used.
  A frame is 80,000 to 142,000 triangles in 80 to 160 draw calls.

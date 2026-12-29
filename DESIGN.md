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
| hopped it (YOINK, HURDLED, PHEW) | `#7dffb0` | 14.0:1 |
| went wrong (YANK, BONK, WHOA, HANG ON, SPLAT) | `#ff7a5c` | 6.8:1 |
| about to fall off (arrows) | `#ff5a3c` | 5.6:1 |

World: plum and honey floor, teal damask, brass, a crimson rug with navy, teal and cream. Candles are only
ever green `#1fd65f` or red `#ff2f3d`, and the rug is the only large red shape on the floor. The friends' tails are teal, pink, blue, violet and orange (`src/game/crowd.ts`,
`TAILS`), so they do not read as candles. The name is gold and cream on navy on the rug, and gold on red on the banner
(`src/game/textures.ts`, `rugSurface` and `bannerTexture`).

Hits and grabs flash one lamp and spread a ring on the floor (`src/game/rings.ts`): green for a yank hopped, red-orange
for a yank or a bonk, gold for a gold moon or a new step of the round, the candle's own colour for a slam. There is one lamp,
and a weaker flash never moves or recolours a stronger one, so two hits together cannot burn the view out.

## Typography

One face, one weight: Rubik 900, which the kit's page already carries, then `ui-rounded`, Arial Black and
the system face. Three sizes, from the free area: the shout (24 to 76 px), the caption of a new step at 1.35 of it (up to 103 px), and a
label at 0.45 of it (17 to 30 px) for points, speech and help. A word for a noise is a label at 1.35. Shouts and captions shrink to 90% of the free width and
never wrap. The lettering on the rug and the banner is drawn into the texture in Arial Black, Impact or the system face,
stretched to its box, so it fits whichever is there.

## Components

- **Shout**: one at a time, top centre of the free area, four words at most. A caption is not cut short by a lighter shout.
  The letters jump up one after another, wobble, and shrink away in 0.12 s.
- **Noise words**: BOING, FLUMP, WHUMP, WHOA and PHEW, lettered where the noise was made, for 0.6 s. One that has no room
  moves below or beside, and is left out only if there is none there either.
- **Speech bubble**: the butler's opinion. Above his head if there is room, then to either side, then lower, and it stays
  where it first fitted.
- **Kit read-outs**: objective (how many butlers), Grip and Next rank meters, Moons, Time and Score counters, and a
  short notice with the title each time a better rank is reached.
- **The name**: woven into both ends of the rug, the near end always in view, and on a banner every 63 metres that is
  hoisted as the rug arrives (`src/game/banner.ts`).
- **Points**: float up from the moon that was grabbed.
- **Moons on the shirt**: up to 12 grabbed moons stick to the rider's back (`src/game/rider.ts`) and fly off when thrown.
- **Dizzy**: five small moons circle a rider who has met the floor (`src/game/dizzy.ts`).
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
| short | as wide | aimed further round to clear the wider panel | right, clear of the rider and the thumb |

The view opens up to 5 degrees wider with speed, rolls a little with the lean, and tilts up for the giant. After a round
that was lasted it stays behind the rider, with everybody who pulled on his back. A fall is watched in the middle of the view,
clear of the meters; when the end screen opens the camera moves the rider beside the panel, or below it on an upright phone.

## Motion, sound and quality

- The rider is jelly: stretched by a hop, squashed by a landing, a yank, a bonk and most of all the floor.
- Reduced motion removes camera shake, roll and widening, every lamp flash, the moving and popping letters, blinking keys and end
  confetti refills. The rug still bucks: that is the game.
- Low quality skips the glow pass and halves the scraps. Medium halves shadow resolution and drops multisampling.
- Brightness is capped before the glow pass, so one stray highlight cannot wash out a frame.
- The music runs from 132 to 200 beats a minute through a round, with the rug galloping on coconut halves. Under it all the
  time are wool over floorboards and the draught of the hall, louder and higher with speed. Every event has its own sound,
  and threads creak when grip is under 0.4. A limiter holds the output under the top (`src/game/sound.ts`).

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

## Every event

| Event | Motion | Sound | Words |
| --- | --- | --- | --- |
| Hop, land | stretch, squash, hat lifts, ring, dust | boing and a yip, thud | BOING, FLUMP |
| Moon, gold moon | scraps, one more on the shirt, lamp | rising chime | points, GOLD MOON |
| Windup | he reddens and hauls, arrows | rising groan | HOP (first 7 s), his bubble |
| Yank taken | rug whips, wave down the cloth, shake | crack and grunts | YANK and up |
| Yank hopped | butlers fall like dominoes | fanfare, tumbles | YOINK and up, his bubble |
| Candle cracks, slams | wobble and topple, wax chips, ring | snap, boom | TIMBER, WHUMP |
| Bonk, hurdle | hat off, squash, looks back; green lamp | bonk | BONK, HURDLED |
| Nearly off, saved, little grip | flails, arrows; threads fly | wail, sigh, creaks | WHOA, PHEW, HANG ON |
| New step | confetti, more butlers, the giant drops in | fanfare a step higher | its caption |
| Better rank | gold scraps | arpeggio | the rank, in the kit's notice |
| Thrown | tumble, splat, dizzy moons, he makes off with the rug | whistle, splat, trombone, laugh | YEEEEET, SPLAT, his bubble |
| Lasted | confetti, everybody on his back | tune | YEEEEHAW, his bubble |

## Validation

Install with `npm install`, rebuild with `npm run build`, and look at the built game with `npx vite preview`.
Run on the final source and this `dist`, 29 December 2026, headless Chromium with software rendering.

| Check | Result |
| --- | --- |
| `npm run build` (source check, then Vite) | exit 0, 21 files clean |
| `npx tsc --noEmit -p .` | no errors |
| Full round by keyboard 1280x720, touch 390x844, 844x390 and 320x640, controller and mouse 1280x720 | all play from the title to the end screen |
| Every word on the overlay, every frame of those rounds | none past an edge, over a kit piece or over another word; overlay empty on the end screen |
| Play again, pause, resume, restart, quit to title, controls screen (keyboard, controller and mouse rounds) | pass |
| The same at low quality (1280x720) and with reduced motion (390x844) | pass |
| Clumsy rounds that slip, save, get yanked and bonked and are thrown (1280x720, and 844x390 by touch) | every caption drawn, none out of place; thrown at 25.1 s and 11.0 s |
| Sound at the output, one round against the real clock | never silent in play, 0.06 to 0.19 RMS each second, peak 0.73 (0.99 before the limiter) |
| No input, 844x390 | thrown at 5.5 s, Carpet Burn, Play again inside the view |
| Requests outside the page's own origin | none |
| Rules, 300 simulated rounds each | idle thrown at 5.5 to 6.1 s; holding right at 4.8 to 5.0 s; a masher at a median 14.5 s; a very steady hand that never hops lasts 94%, median score 4,700; one that also hops lasts all, median 13,550 |
| Cost of a frame | at most 205,431 triangles and 244 draw calls at high quality; 3.4 to 8.4 ms of processor time with drawing left out |
| Design probe (`taste.mjs`), on a copy of `dist` whose frame loop idles after three frames | 14 of 16, see below |

All but the sound check step the game on a test clock, 60 frames to the second. Screenshots of the title, all the steps, both
endings and the end screens were looked at at 1280x720, 390x844 and 844x390.

### Better Interface review

| Domain | Coverage |
| --- | --- |
| Accessibility | Checked: keyboard, touch, mouse and controller paths, reduced motion, no meaning by colour alone. Not performed: screen reader, native 200% zoom |
| Layout | Checked at 320, 390, 844 and 1280 wide |
| Writing | Checked: one word each for lean and hop on the title, help, button and captions; the briefing now names the candles |
| Typography | Checked for the overlay; the menus are the kit's |
| Colors | No new overlay colours; the ratios above are computed from the source values |
| UI | Checked for the overlay; button states are the kit's |

Found and fixed in this stage:

- The butler's speech bubbles were dropped behind the shout in the wide and short views (`src/game/overlay.ts`, `drawSpeech`).
- On a phone on its side the lean help was under the player's thumb (`src/game/overlay.ts`, `drawHelp`).
- On an upright phone the splat happened behind the meters (`src/game/index.ts`, `look`).
- Two hits together moved a bright lamp onto the rider and burned the view out (`src/game/index.ts`, `zap`).
- Hop, land, slam, slip and save had no caption, and his laugh was never played (`src/game/index.ts`, `react` and `update`).
- "195 more" wrapped on the short end screen; it is now "+195" (`src/game/index.ts`, `finish`).
- The title ran out of moons after about 40 seconds (`src/game/index.ts`, `menuMoons`).
- The sound peaked at 0.99 with a modest average (`src/game/sound.ts`, `lid`).

### Open, and why

- **share** (probe): `index.html` has no description, favicon, og:title or og:image, and its title is "Game" until the kit
  sets it. It is a protected platform file, this job may edit only `src/game`, and the publisher uses its own copy.
- **chrome** (probe): the title panel has a border and a shadow. It is the kit's panel, also protected.
- three.js warns once that `PCFSoftShadowMap` was removed. The setting is in the kit.
- 30 frames a second was not measured: this machine has no graphics card. The costs above are what there is to go on.
  No physical phone or controller was used.

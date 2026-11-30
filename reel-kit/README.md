# "This gets views" reel kit

A 15-second vertical reel in the "point at the tiers" format: you on camera, three rounds,
and a 3×3 grid behind you that changes each round.

## Script (≈15 s)

Say the same line three times. Keep the rhythm steady and point **up / chest / down** on each tier.

| Time | You say | You point | Grid on screen |
|---|---|---|---|
| 0:00–0:05 | "This gets views… this gets subscribers… this gets clients." | up → chest → down | `overlay-1`: **what you make** |
| 0:05–0:10 | "This gets views… this gets subscribers… this gets clients." | up → chest → down | `overlay-2`: **how you package it** |
| 0:10–0:15 | "Gets views. Gets subscribers. Gets clients." *(smile, small nod)* | up → chest → down | `overlay-3`: **what you do around it** |

### What's on each grid

| | gets views | gets subscribers | gets clients |
|---|---|---|---|
| **Round 1** | trend reaction Shorts · "I tested it" videos · ranked lists | a recurring series · behind the scenes · one-problem tutorials | client breakdowns · before & after edits · FAQs about your service |
| **Round 2** | curiosity-gap titles · high-contrast thumbnails · a 3-second hook | a set upload day · a signature look · end screens to the next video | talking straight to camera · real results on screen · one clear call to action |
| **Round 3** | posting Shorts daily · collabs · hot takes | replying to comments · community posts · sharing your process | pinned-comment link · a free lead magnet · showing your numbers |

**Caption idea:** "Most creators only make the top row. Save this and post something from each tier this week 👇"
**Pinned comment / CTA:** whatever you want people to do next (book a call, grab your free guide, etc.).

## Shot guide

- **Vertical 9:16**, 1080×1920 or 4K, 30 fps. Phone on a tripod at eye level, about arm's length plus a bit.
- **Framing:** head and chest, with your **eyes about 35–45% down the frame**. That's the gap between the
  top and middle tiers, so the grid won't cover your face. Leave room above your head for your hands.
- Stand in front of a window or something a bit textured (plants, shelves), with soft light on your face. A plain solid outfit makes the tiles stand out.
- Record **one continuous take**, no cuts. Do 3–5 takes and pick the one with the cleanest rhythm.
- Pause for a beat between rounds. Those pauses are where the grid changes.

## Putting it together

Needs `ffmpeg`. From this folder:

```bash
./composite.sh my-take.mp4                         # your voice only
./composite.sh my-take.mp4 beat.mp3                # + a quiet music bed (18% volume)
CUT1=4.8 CUT2=9.7 ./composite.sh my-take.mp4       # match the swaps to your pauses
```

The output is `reel-final.mp4`. `preview-timing.mp4` shows the default timing on a placeholder background.

Use a beat you have the rights to. You can also export without music and add a trending sound inside
Instagram, which tends to help reach.

## Changing the text

Edit `ROUNDS` in `build-overlays.js`, then rebuild (icons are from [Lucide](https://lucide.dev), ISC license):

```bash
npm i lucide-static
node build-overlays.js node_modules/lucide-static/icons overlays
```

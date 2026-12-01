# Astro Cat

A CapCut-style web video editor built for the
[Inside The Body](https://www.youtube.com/@InsideTheBody-fx) YouTube channel —
long-form videos about what food does inside the human body, one food per video.

## What it does

- Multi-track timeline (video, voiceover, music, sound effects, bilingual captions)
- 192 clips across 4 projects (Garlic, Ginger, Strawberry, Broccoli) with real
  thumbnails, scripts and voiceovers
- Drag to reorder, edge-trim, split, duplicate, change speed
- 10 transitions and 10 visual effects, apply per clip or to all
- Per-clip volume (mute / 25% / 50% / full) so clip audio never clashes with
  the voiceover
- Bilingual Arabic + English chapter captions, editable, with `.srt` import
- Aspect ratios (16:9, 3:2, 9:16, 1:1, 4:5, 4:3, 21:9) with auto/manual crop
- 13 original sound effects, synthesized from scratch (no licensing risk)
- Preview that plays the real clip in sync with the voiceover
- Export: edit decision list (EDL) + ffmpeg render plan, real qualities up to
  4K UHD with lanczos upscale, custom video name, imported thumbnail image

## What's in this repo

**Source code only.** Media files are NOT included: voiceovers, background
music, sound effects, thumbnails, preview reels and the video clips
themselves. They are the channel's own files and are far too large for a
source repo.

To use the editor with your own media, drop your audio files into
`client/src/assets/audio/` using the exact filenames the code imports
(see the list below), and point the seed data at your own clips.

Audio filenames the code expects in `client/src/assets/audio/`:

- `garlic-vo.mp3`, `ginger-vo.mp3`, `strawberry-vo.mp3`, `broccoli-vo.mp3`
  (project voiceovers)
- `music-spring.mp3`, `music-musicbox.mp3` (background music)
- `sfx/pop.mp3`, `sfx/whoosh.mp3`, `sfx/riser.mp3`, `sfx/sparkle.mp3`,
  `sfx/shimmer.mp3`, `sfx/ding.mp3`, `sfx/chime.mp3`, `sfx/bubbles.mp3`,
  `sfx/heartbeat.mp3`, `sfx/drop.mp3`, `sfx/boing.mp3`, `sfx/buzz.mp3`,
  `sfx/click.mp3` (sound effects)

The four sample projects (scripts, captions, clip order, sync windows) live
in `server/src/seed-data.ts`.

## Run it

Built for the **Muse space runtime** (fullstack web app: React client +
TypeScript server + SQLite via Drizzle). The `@hatch/space-sdk` dependency in
`package.json` is provided by that runtime.

```bash
bun install
bun run typecheck
bun run build
```

To run it **outside** that runtime you need to replace the SDK-backed server
actions in `server/src/actions.ts` (and the client calls in
`client/src/api.ts`) with your own backend, and serve the client yourself.
Rendering a finished video is done with ffmpeg from the exported EDL +
render plan — the editor prepares the export, it does not render in the
browser.

## Project structure

- `client/src/` — React UI (`App.tsx` is the whole editor)
- `client/src/assets/audio/` — your audio files go here (empty in this repo)
- `server/src/` — server actions, database schema, seed data
- `drizzle/` — SQLite migrations

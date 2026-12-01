// Astro Cat — a CapCut-style editor for the Inside The Body series.
// Layout: the preview stage (with its aspect-ratio/crop/transport
// bar) sets the height of the top row; the tools panel and the
// inspector flank it and end exactly at the stage's bottom edge,
// their content scrolling inside them, and the single timeline sits
// directly under the stage in the same column. On wide screens the
// tools and inspector panels move into that centre column under the
// timeline, and the side columns stay empty. Timeline editing (trim / split / reorder /
// transitions / color / speed), an aspect-ratio bar under the stage
// (16:9, 3:2 original, 9:16, 1:1, 4:5, 4:3, 21:9) with automatic or
// manual crop (zoom + focal point, draggable on the picture), bilingual
// captions (draggable and trimmable on their track, add/delete, .srt
// import by file picker or by dropping the file on the timeline), a
// three-bus mixer, per-clip sound volume (each clip can be turned down
// or muted completely so its baked-in sound never clashes with the
// voiceover), a sound effects library (original synthesized effects,
// dropped on an effects track at the playhead or dragged onto the
// timeline, with a join-next control that glues two sounds back-to-back;
// played in the preview and written into the export), a transitions and
// visual-effects library (ten transitions; per-clip glow / sparkle /
// bubbles / hearts / rays / punch / shake / dreamy / vignette effects,
// all live in the preview and written into the export; sounds, effects,
// transitions and scenes can all be dragged from their panels onto the
// timeline), a preview that plays the actual scene clips (720p-class
// preview encodes of the real reels at their full 1152×768 source
// resolution, with their SFX audio on the clip-sound bus) in sync
// with the real voiceover, a working Delete (toolbar button or the
// Delete/Backspace key removes whatever is selected on the timeline —
// a clip, a caption, a sound cue, or a whole track), the spacebar to
// play/pause, whole-track controls (the voiceover track and the music
// track can each be removed from the edit and added back), export
// settings (delivery quality up to real 4K with a true lanczos
// upscale step in the render plan when the target passes the source,
// the video's name, the folder it is saved to (with a folder-picker
// button), and a thumbnail image imported from the user's device),
// and EDL export. Rendering happens later
// by Astro from the exported EDL, only with the user's OK.

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { SafeAreaTopScrim } from "@hatch/space-sdk/client";
import { api, type ApiResponse } from "./api";

import garlicVo from "./assets/audio/garlic-vo.mp3";
import gingerVo from "./assets/audio/ginger-vo.mp3";
import strawberryVo from "./assets/audio/strawberry-vo.mp3";
import broccoliVo from "./assets/audio/broccoli-vo.mp3";
import musicSpring from "./assets/audio/music-spring.mp3";
import musicMusicbox from "./assets/audio/music-musicbox.mp3";
import sfxPop from "./assets/audio/sfx/pop.mp3";
import sfxWhoosh from "./assets/audio/sfx/whoosh.mp3";
import sfxRiser from "./assets/audio/sfx/riser.mp3";
import sfxSparkle from "./assets/audio/sfx/sparkle.mp3";
import sfxDing from "./assets/audio/sfx/ding.mp3";
import sfxBubbles from "./assets/audio/sfx/bubbles.mp3";
import sfxBoing from "./assets/audio/sfx/boing.mp3";
import sfxChime from "./assets/audio/sfx/chime.mp3";
import sfxHeartbeat from "./assets/audio/sfx/heartbeat.mp3";
import sfxDrop from "./assets/audio/sfx/drop.mp3";
import sfxShimmer from "./assets/audio/sfx/shimmer.mp3";
import sfxBuzz from "./assets/audio/sfx/buzz.mp3";
import sfxClick from "./assets/audio/sfx/click.mp3";

type Bundle = ApiResponse<typeof api, "getProject">;
type LibClip = Bundle["clips"][number];
type LibLine = Bundle["lines"][number];
type ProjectKey = "garlic" | "ginger" | "strawberry" | "broccoli";

interface ColorGrade { brightness: number; saturation: number; warmth: number }
type TransitionType = "none" | "fade" | "dip" | "slide" | "zoom" | "sparkle" | "wipe" | "spin" | "blur" | "flash";
type VfxId = "none" | "glow" | "sparkle" | "bubbles" | "hearts" | "rays" | "punch" | "shake" | "dreamy" | "vignette";
interface TClip {
  uid: string; clipIdx: number; inSec: number; outSec: number; speed: number;
  transition: TransitionType; transitionSec: number; color: ColorGrade | null;
  // This clip's own sound level (0 = fully muted) multiplied with the
  // mixer's clip-sound bus, and the visual effect laid over the clip.
  volume: number;
  vfx: VfxId;
}
interface TCaption { idx: number; startSec: number; endSec: number; ar: string; en: string }
interface SfxCue { uid: string; sfxId: string; atSec: number; volume: number; joinNext?: boolean }
// The frame chosen on the bar under the preview stage: an aspect ratio
// plus how the 3:2 source is cropped into it — automatically (centred)
// or manually (a zoom into the frame around a focal point the user
// drags on the picture or sets with sliders).
interface FrameState { ratio: string; cropMode: "auto" | "manual"; cropZoom: number; cropX: number; cropY: number }
interface EditorState {
  clips: TClip[];
  mixer: { voiceover: number; music: number; sfx: number };
  seriesColor: ColorGrade;
  captionsEnabled: boolean;
  captions: TCaption[] | null;
  musicTrack: "spring" | "musicbox" | "none";
  sfxCues: SfxCue[];
  frame: FrameState;
  // Whole-track switches: false means the track was removed from the
  // edit (it does not play in the preview and is left out of the
  // export). The track can be added back at any time.
  voiceoverOn: boolean;
  musicOn: boolean;
  exportSettings: ExportSettings;
}

const VO_AUDIO: Record<ProjectKey, string> = {
  garlic: garlicVo, ginger: gingerVo, strawberry: strawberryVo, broccoli: broccoliVo,
};
const MUSIC_AUDIO: Record<string, string> = { spring: musicSpring, musicbox: musicMusicbox };
const MUSIC_LABEL: Record<string, string> = {
  spring: "Spring In My Step — the track in the garlic edit",
  musicbox: "Music box — original series track",
  none: "No music",
};
// Sound effects library: original effects synthesized for the series
// (ffmpeg sine/noise synthesis — no samples, nothing to license). The
// files also live in ~/workspace/astro-cat/sfx/ so the render can use
// the exact same sounds the preview plays.
interface SfxDef { id: string; name: string; desc: string; durationSec: number; src: string }
const SFX_LIBRARY: SfxDef[] = [
  { id: "pop", name: "Pop", desc: "Things appearing, lists popping in", durationSec: 0.3, src: sfxPop },
  { id: "whoosh", name: "Whoosh", desc: "Scene changes and fast moves", durationSec: 0.9, src: sfxWhoosh },
  { id: "riser", name: "Riser", desc: "Builds up into a reveal", durationSec: 1.2, src: sfxRiser },
  { id: "sparkle", name: "Sparkle", desc: "Glowing, magic, nutrient moments", durationSec: 1.1, src: sfxSparkle },
  { id: "shimmer", name: "Shimmer", desc: "Glittery wash under sparkle overlays", durationSec: 1.0, src: sfxShimmer },
  { id: "ding", name: "Ding", desc: "A key point landing", durationSec: 1.4, src: sfxDing },
  { id: "chime", name: "Success chime", desc: "Good-news and benefit moments", durationSec: 1.3, src: sfxChime },
  { id: "bubbles", name: "Bubbles", desc: "Stomach, gut and liquid scenes", durationSec: 0.85, src: sfxBubbles },
  { id: "heartbeat", name: "Heartbeat", desc: "Heart and blood-flow scenes", durationSec: 0.85, src: sfxHeartbeat },
  { id: "drop", name: "Water drop", desc: "A single drop, juices and sips", durationSec: 0.4, src: sfxDrop },
  { id: "boing", name: "Boing", desc: "Playful bounce, character gags", durationSec: 0.75, src: sfxBoing },
  { id: "buzz", name: "Buzzer", desc: "Careful / warning beats", durationSec: 0.5, src: sfxBuzz },
  { id: "click", name: "Click", desc: "Tiny tick for callouts and steps", durationSec: 0.09, src: sfxClick },
];
const SFX_BY_ID = new Map(SFX_LIBRARY.map((s) => [s.id, s]));

const SERIES_COLOR: ColorGrade = { brightness: 1.05, saturation: 1.14, warmth: 9 };
const TRANSITIONS: { id: TransitionType; label: string; desc: string }[] = [
  { id: "none", label: "Cut", desc: "Hard cut, no blend" },
  { id: "fade", label: "Fade", desc: "Soft cross-dissolve into the scene" },
  { id: "dip", label: "Dip to black", desc: "Through black between scenes" },
  { id: "slide", label: "Slide", desc: "The scene slides in from the right" },
  { id: "zoom", label: "Zoom", desc: "The scene grows into the frame" },
  { id: "sparkle", label: "Sparkle", desc: "Fade with twinkling stars" },
  { id: "wipe", label: "Wipe", desc: "The scene wipes across, left to right" },
  { id: "spin", label: "Spin", desc: "The scene spins and grows in" },
  { id: "blur", label: "Blur", desc: "Dreamy blur that sharpens into the scene" },
  { id: "flash", label: "Flash", desc: "Bright white flash between scenes" },
];

// Visual effects library: per-clip overlays and looks, all rendered live
// in the preview with CSS and described in the EDL so the ffmpeg render
// reproduces them (glow/sparkle/bubbles/hearts/rays overlays, punch and
// shake motion, dreamy softness, vignette).
const VFX_LIBRARY: { id: VfxId; name: string; desc: string }[] = [
  { id: "none", name: "No effect", desc: "The clip plays clean, as filmed" },
  { id: "glow", name: "Warm glow", desc: "Golden halo — glowing body worlds, nutrient reveals" },
  { id: "sparkle", name: "Sparkle overlay", desc: "Twinkling stars drifting over the scene" },
  { id: "bubbles", name: "Bubbles", desc: "Bubbles rising — stomach, gut and liquid scenes" },
  { id: "hearts", name: "Hearts", desc: "Floating hearts — heart-health and happy moments" },
  { id: "rays", name: "Light rays", desc: "Slow rotating sun rays — openings and big reveals" },
  { id: "punch", name: "Zoom punch", desc: "Quick zoom pop on the clip's first beat" },
  { id: "shake", name: "Playful shake", desc: "Gentle wobble — gags and silly moments" },
  { id: "dreamy", name: "Dreamy soft", desc: "Soft, saturated, slightly blurred glow" },
  { id: "vignette", name: "Vignette", desc: "Darkened edges that focus the centre" },
];
const VFX_BY_ID = new Map(VFX_LIBRARY.map((v) => [v.id, v]));

// Aspect ratios for the bar under the preview stage. The source clips
// are 1152×768 (3:2); every other ratio crops into them. Dimensions are
// the standard delivery sizes for each ratio.
const RATIOS: { id: string; label: string; sub: string; w: number; h: number }[] = [
  { id: "16:9", label: "16:9", sub: "1920×1080", w: 16, h: 9 },
  { id: "original", label: "3:2 Original", sub: "1152×768", w: 3, h: 2 },
  { id: "9:16", label: "9:16", sub: "1080×1920", w: 9, h: 16 },
  { id: "1:1", label: "1:1", sub: "1080×1080", w: 1, h: 1 },
  { id: "4:5", label: "4:5", sub: "1080×1350", w: 4, h: 5 },
  { id: "4:3", label: "4:3", sub: "1440×1080", w: 4, h: 3 },
  { id: "21:9", label: "21:9", sub: "2560×1080", w: 21, h: 9 },
];
const DEFAULT_RATIO = RATIOS[0] as { id: string; label: string; sub: string; w: number; h: number };
const DEFAULT_FRAME: FrameState = { ratio: "16:9", cropMode: "auto", cropZoom: 1, cropX: 50, cropY: 50 };

// Export delivery qualities, up to real 4K. The render scales the
// cropped picture to these dimensions with ffmpeg's lanczos scaler —
// past the 1152×768 source that is a true upscale step written into
// the render plan, not a relabelled file.
type ExportQuality = "720p" | "1080p" | "1440p" | "2160p";
interface ExportSettings {
  quality: ExportQuality; videoName: string; saveDir: string; thumbnailSec: number | null;
  // The thumbnail is an image imported from the user's device, never a
  // frame taken from the video: the original file name plus a JPEG data
  // URL downscaled to at most 1280×720 in the browser.
  thumbnailName: string | null; thumbnailDataUrl: string | null;
}
const QUALITY_H: Record<ExportQuality, number> = { "720p": 720, "1080p": 1080, "1440p": 1440, "2160p": 2160 };
const QUALITY_LABEL: Record<ExportQuality, string> = { "720p": "720p HD", "1080p": "1080p Full HD", "1440p": "1440p QHD", "2160p": "4K UHD" };
const QUALITY_CRF: Record<ExportQuality, number> = { "720p": 20, "1080p": 19, "1440p": 18, "2160p": 17 };
const DEFAULT_SAVE_DIR = "/home/hatch/workspace/your_files/exports";
function targetDims(ratio: { w: number; h: number }, quality: ExportQuality): { w: number; h: number } {
  const h = QUALITY_H[quality];
  return { w: Math.round(((h * ratio.w) / ratio.h) / 2) * 2, h };
}
function croppedSourceDims(ratio: { w: number; h: number }): { w: number; h: number } {
  // Cropping the 1152×768 (3:2) source to the frame ratio leaves:
  if (ratio.w / ratio.h >= 1.5) return { w: 1152, h: Math.round((1152 * ratio.h) / ratio.w) };
  return { w: Math.round((768 * ratio.w) / ratio.h), h: 768 };
}
function fileSlug(name: string): string {
  const s = name.trim().replace(/[^\p{L}\p{N}\-_ ]+/gu, "").replace(/\s+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
  return s || "inside-the-body-video";
}

// Where each 10-second clip lives inside the minute reels on disk, so the
// render plan can extract it. offset = seconds into the file.
const REELS: Record<ProjectKey, { prefix: string; combined: string | null; final: string | null }> = {
  garlic: { prefix: "garry-garlic-scenes", combined: "garry-garlic-scenes-combined.mp4", final: "garry-garlic-scenes-final30s.mp4" },
  ginger: { prefix: "ginny-ginger-scenes", combined: null, final: "ginny-ginger-scenes-final53s.mp4" },
  strawberry: { prefix: "strawby-strawberry-scenes", combined: null, final: "strawby-strawberry-scenes-final38s.mp4" },
  broccoli: { prefix: "broccy-broccoli-scenes", combined: null, final: null },
};
function clipSource(key: ProjectKey, clipIdx: number): { file: string; offsetSec: number } {
  const r = REELS[key];
  if (r.combined && clipIdx <= 6) return { file: r.combined, offsetSec: (clipIdx - 1) * 10 };
  if (r.final && clipIdx > 48) return { file: r.final, offsetSec: (clipIdx - 49) * 10 };
  const minute = Math.floor((clipIdx - 1) / 6) + 1;
  return { file: `${r.prefix}-minute${minute}.mp4`, offsetSec: ((clipIdx - 1) % 6) * 10 };
}

let uidCounter = 0;
function nextUid(): string { uidCounter += 1; return `c${Date.now().toString(36)}-${uidCounter}`; }

function fmt(t: number): string {
  const s = Math.max(0, Math.floor(t));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
function fmtPrecise(t: number): string {
  const s = Math.max(0, t);
  return `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, "0")}`;
}
function clipDur(c: TClip): number { return (c.outSec - c.inSec) / c.speed; }

interface Laid { clip: TClip; start: number; dur: number }
function layout(clips: TClip[]): Laid[] {
  const out: Laid[] = [];
  let t = 0;
  for (const c of clips) { const d = clipDur(c); out.push({ clip: c, start: t, dur: d }); t += d; }
  return out;
}
function cssFilter(g: ColorGrade): string {
  const w = Math.min(0.45, Math.abs(g.warmth) / 100);
  const hue = g.warmth >= 0 ? -8 : 14;
  return `brightness(${g.brightness}) saturate(${g.saturation}) sepia(${w}) hue-rotate(${hue}deg)`;
}
function makeClip(clipIdx: number): TClip {
  return { uid: nextUid(), clipIdx, inSec: 0, outSec: 10, speed: 1, transition: "fade", transitionSec: 0.5, color: null, volume: 1, vfx: "none" };
}
function defaultState(bundle: Bundle): EditorState {
  const existing = bundle.windows.filter((w) => w.kind === "existing" && w.clipIdx != null);
  let clips: TClip[];
  if (existing.length >= 8) {
    clips = existing.map((w) => makeClip(w.clipIdx as number));
  } else {
    clips = bundle.clips.map((c) => makeClip(c.idx));
  }
  return {
    clips,
    mixer: { voiceover: 1, music: 0.22, sfx: 0.3 },
    seriesColor: { ...SERIES_COLOR },
    captionsEnabled: true,
    captions: null,
    musicTrack: "spring",
    sfxCues: [],
    frame: { ...DEFAULT_FRAME },
    voiceoverOn: true,
    musicOn: true,
    exportSettings: { quality: "1080p", videoName: bundle.project.title, saveDir: DEFAULT_SAVE_DIR, thumbnailSec: null, thumbnailName: null, thumbnailDataUrl: null },
  };
}
function isEditorState(v: unknown): v is EditorState {
  if (!v || typeof v !== "object") return false;
  const s = v as EditorState;
  return Array.isArray(s.clips) && !!s.mixer && !!s.seriesColor;
}
function resolveInitialState(bundle: Bundle): EditorState {
  const saved = isEditorState(bundle.savedState) ? (bundle.savedState as EditorState) : null;
  if (!saved) return defaultState(bundle);
  // States saved before the SFX library existed have no cue list yet,
  // and states saved before per-clip volume / visual effects existed
  // have clips without those fields — heal both on load.
  const healed: EditorState = {
    ...saved,
    clips: saved.clips.map((c) => ({
      ...c,
      volume: typeof c.volume === "number" ? Math.min(1, Math.max(0, c.volume)) : 1,
      vfx: c.vfx && VFX_BY_ID.has(c.vfx) ? c.vfx : "none",
    })),
    sfxCues: Array.isArray(saved.sfxCues)
      ? saved.sfxCues.filter((c) => c && typeof c.sfxId === "string" && SFX_BY_ID.has(c.sfxId))
      : [],
    // States saved before the track add/remove controls existed have
    // no track switches yet — both tracks start present.
    voiceoverOn: saved.voiceoverOn !== false,
    musicOn: saved.musicOn !== false,
    // States saved before the export settings existed get defaults.
    exportSettings: saved.exportSettings && QUALITY_H[saved.exportSettings.quality]
      ? {
          quality: saved.exportSettings.quality,
          videoName: typeof saved.exportSettings.videoName === "string" && saved.exportSettings.videoName ? saved.exportSettings.videoName : bundle.project.title,
          saveDir: typeof saved.exportSettings.saveDir === "string" && saved.exportSettings.saveDir ? saved.exportSettings.saveDir : DEFAULT_SAVE_DIR,
          thumbnailSec: typeof saved.exportSettings.thumbnailSec === "number" ? saved.exportSettings.thumbnailSec : null,
          thumbnailName: typeof saved.exportSettings.thumbnailName === "string" ? saved.exportSettings.thumbnailName : null,
          thumbnailDataUrl: typeof saved.exportSettings.thumbnailDataUrl === "string" ? saved.exportSettings.thumbnailDataUrl : null,
        }
      : { quality: "1080p", videoName: bundle.project.title, saveDir: DEFAULT_SAVE_DIR, thumbnailSec: null, thumbnailName: null, thumbnailDataUrl: null },
    // States saved before the frame bar existed have no frame yet.
    frame: saved.frame && RATIOS.some((r) => r.id === saved.frame.ratio)
      ? {
          ratio: saved.frame.ratio,
          cropMode: saved.frame.cropMode === "manual" ? "manual" : "auto",
          cropZoom: Math.min(3, Math.max(1, saved.frame.cropZoom || 1)),
          cropX: Math.min(100, Math.max(0, saved.frame.cropX ?? 50)),
          cropY: Math.min(100, Math.max(0, saved.frame.cropY ?? 50)),
        }
      : { ...DEFAULT_FRAME },
  };
  // A saved state with an empty timeline leaves the preview permanently
  // blank (voiceover plays over nothing). Heal it: keep the user's saved
  // mixer / captions / color / music, but restore the default timeline.
  if (healed.clips.length === 0 && bundle.clips.length > 0) {
    return { ...healed, clips: defaultState(bundle).clips };
  }
  return healed;
}
function effectiveCaptions(bundle: Bundle, state: EditorState): TCaption[] {
  if (state.captions) return state.captions;
  return bundle.captions.map((c) => ({ idx: c.idx, startSec: c.startSec, endSec: c.endSec, ar: c.ar, en: c.en }));
}
function lineAt(lines: LibLine[], t: number): LibLine | null {
  return lines.find((l) => t >= l.startSec && t < l.endSec) ?? null;
}
function toSrt(caps: TCaption[]): string {
  const ts = (t: number) => {
    const h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60), s = Math.floor(t % 60), ms = Math.round((t - Math.floor(t)) * 1000);
    const p = (n: number, l = 2) => String(n).padStart(l, "0");
    return `${p(h)}:${p(m)}:${p(s)},${p(ms, 3)}`;
  };
  return caps.map((c, i) => `${i + 1}\n${ts(c.startSec)} --> ${ts(c.endSec)}\n${c.ar}\n${c.en}`).join("\n\n") + "\n";
}

// Parses an .srt (or simple .vtt) subtitle file into caption rows.
// Lines containing Arabic script go to the Arabic line, the rest to
// the English line — the same bilingual shape as the series SRTs.
// Text is capped at the saved-state limit of 300 characters per line.
function parseSrt(text: string): TCaption[] {
  const blocks = text.replace(/\r\n?/g, "\n").split(/\n\s*\n/);
  const timeRe = /(\d{1,2}):(\d{2}):(\d{2})[.,](\d{1,3})\s*-->\s*(\d{1,2}):(\d{2}):(\d{2})[.,](\d{1,3})/;
  const toSec = (h: string, m: string, s: string, ms: string) =>
    Number(h) * 3600 + Number(m) * 60 + Number(s) + Number(ms.padEnd(3, "0")) / 1000;
  const out: TCaption[] = [];
  for (const block of blocks) {
    const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
    const ti = lines.findIndex((l) => l.includes("-->"));
    if (ti < 0) continue;
    const timeLine = lines[ti];
    if (!timeLine) continue;
    const m = timeLine.match(timeRe);
    if (!m) continue;
    const [, h1 = "0", m1 = "0", s1 = "0", ms1 = "0", h2 = "0", m2 = "0", s2 = "0", ms2 = "0"] = m;
    const start = toSec(h1, m1, s1, ms1);
    const end = toSec(h2, m2, s2, ms2);
    if (end <= start) continue;
    const textLines = lines.slice(ti + 1).filter((l) => !/^WEBVTT/i.test(l));
    const isArabic = (l: string) => /[\u0600-\u06FF]/.test(l);
    const ar = textLines.filter(isArabic).join(" ").slice(0, 300);
    const en = textLines.filter((l) => !isArabic(l)).join(" ").slice(0, 300);
    out.push({ idx: out.length, startSec: Math.round(start * 10) / 10, endSec: Math.round(end * 10) / 10, ar, en });
  }
  return out.sort((a, b) => a.startSec - b.startSec).map((c, i) => ({ ...c, idx: i }));
}

interface EdlClip extends Record<string, unknown> {
  order: number; clipIdx: number; label: string | null;
  sourceFile: string; sourceOffsetSec: number; inSec: number; outSec: number;
  speed: number; timelineStartSec: number; timelineDurSec: number;
  transitionIn: TransitionType; transitionSec: number;
  color: ColorGrade; colorSource: "clip" | "series";
  clipVolume: number; vfx: VfxId;
}
function buildEdl(bundle: Bundle, state: EditorState): Record<string, unknown> {
  const laid = layout(state.clips);
  const libByIdx = new Map(bundle.clips.map((c) => [c.idx, c]));
  const clips: EdlClip[] = laid.map((l, i) => {
    const src = clipSource(bundle.project.key as ProjectKey, l.clip.clipIdx);
    return {
      order: i + 1,
      clipIdx: l.clip.clipIdx,
      label: libByIdx.get(l.clip.clipIdx)?.label ?? null,
      sourceFile: src.file,
      sourceOffsetSec: src.offsetSec,
      inSec: l.clip.inSec,
      outSec: l.clip.outSec,
      speed: l.clip.speed,
      timelineStartSec: Math.round(l.start * 100) / 100,
      timelineDurSec: Math.round(l.dur * 100) / 100,
      transitionIn: l.clip.transition,
      transitionSec: l.clip.transitionSec,
      color: l.clip.color ?? state.seriesColor,
      colorSource: l.clip.color ? "clip" : "series",
      clipVolume: l.clip.volume,
      vfx: l.clip.vfx,
    };
  });
  const videoDur = laid.length ? (laid[laid.length - 1]?.start ?? 0) + (laid[laid.length - 1]?.dur ?? 0) : 0;
  const ratio = RATIOS.find((r) => r.id === state.frame.ratio) ?? DEFAULT_RATIO;
  return {
    tool: "Astro Cat",
    version: 1,
    exportedAt: new Date().toISOString(),
    approvalRequired: true,
    note: "Render only after Noor's explicit approval in chat. Never assemble from an unapproved export.",
    project: bundle.project.key,
    title: bundle.project.title,
    character: bundle.project.character,
    voiceover: state.voiceoverOn
      ? { file: bundle.project.voiceoverFile, durationSec: bundle.project.voiceoverDuration, volume: state.mixer.voiceover }
      : { file: null, durationSec: 0, volume: 0, removed: true },
    music: !state.musicOn || state.musicTrack === "none"
      ? { track: "none", file: null, volume: 0, loop: false, removed: state.musicTrack !== "none" }
      : { track: state.musicTrack, file: state.musicTrack === "spring" ? "inside-the-body-background-music-spring-in-my-step-8min30.mp3" : "inside-the-body-background-music.mp3", volume: state.mixer.music, loop: true },
    clipAudioVolume: state.mixer.sfx,
    soundEffects: [...state.sfxCues]
      .sort((a, b) => a.atSec - b.atSec)
      .map((c) => {
        const def = SFX_BY_ID.get(c.sfxId);
        return {
          sfxId: c.sfxId,
          name: def?.name ?? c.sfxId,
          file: `sfx/${c.sfxId}.mp3`,
          atSec: Math.round(c.atSec * 100) / 100,
          durationSec: def?.durationSec ?? 0,
          volume: c.volume,
          joinNext: !!c.joinNext,
        };
      }),
    targetLoudness: "-16 LUFS",
    fadeInSec: 0.4,
    fadeOutSec: 1.2,
    frame: {
      aspectRatio: ratio.id,
      dimensions: ratio.sub,
      cropMode: state.frame.cropMode,
      cropZoom: state.frame.cropZoom,
      cropFocusPercent: { x: state.frame.cropX, y: state.frame.cropY },
    },
    export: (() => {
      const es = state.exportSettings;
      const td = targetDims(ratio, es.quality);
      const cs = croppedSourceDims(ratio);
      const upscale = td.w > cs.w || td.h > cs.h;
      const slug = fileSlug(es.videoName);
      const dir = es.saveDir.trim().replace(/\/+$/, "") || DEFAULT_SAVE_DIR;
      return {
        quality: es.quality,
        qualityLabel: QUALITY_LABEL[es.quality],
        targetWidth: td.w,
        targetHeight: td.h,
        targetDimensions: `${td.w}×${td.h}`,
        croppedSourceDimensions: `${cs.w}×${cs.h}`,
        upscale,
        scaleFilter: "lanczos",
        crf: QUALITY_CRF[es.quality],
        videoName: es.videoName,
        fileName: `${slug}.mp4`,
        saveDir: dir,
        outputPath: `${dir}/${slug}.mp4`,
        thumbnail: es.thumbnailDataUrl
          ? {
              source: "imported-image",
              sourceFileName: es.thumbnailName ?? "thumbnail",
              fileName: `${slug}-thumbnail.jpg`,
              outputPath: `${dir}/${slug}-thumbnail.jpg`,
              imageDataUrl: es.thumbnailDataUrl,
            }
          : es.thumbnailSec !== null
            ? { source: "video-frame", atSec: es.thumbnailSec, fileName: `${slug}-thumbnail.jpg`, outputPath: `${dir}/${slug}-thumbnail.jpg` }
            : null,
      };
    })(),
    seriesColor: state.seriesColor,
    videoDurationSec: Math.round(videoDur * 100) / 100,
    voiceoverDurationSec: bundle.project.voiceoverDuration,
    captionsEnabled: state.captionsEnabled,
    captionsSrt: state.captionsEnabled ? toSrt(effectiveCaptions(bundle, state)) : "",
    timeline: clips,
  };
}
function buildFfmpegPlan(bundle: Bundle, state: EditorState): string {
  const edl = buildEdl(bundle, state);
  const tl = edl.timeline as EdlClip[];
  const fr = state.frame;
  const frRatio = RATIOS.find((r) => r.id === fr.ratio) ?? DEFAULT_RATIO;
  const lines: string[] = [
    `# Astro Cat render plan — ${bundle.project.title}`,
    `# Project: ${bundle.project.key} · exported ${new Date().toISOString()}`,
    `# STOP: render only after Noor approves this export in chat.`,
    ``,
    `# 0) Frame: deliver ${frRatio.label} (${frRatio.sub}) from the 3:2 (1152×768) source.`,
    fr.cropMode === "auto"
      ? `#    Crop mode auto: centre-crop to ${frRatio.label} (ffmpeg crop to the target ratio); the scale to the export size is step 5.`
      : `#    Crop mode manual: zoom ${fr.cropZoom.toFixed(2)}x into the frame around the ${fr.cropX}% / ${fr.cropY}% focus point`,
    ...(fr.cropMode === "manual"
      ? [`#    (crop=iw/${fr.cropZoom.toFixed(2)}:ih/${fr.cropZoom.toFixed(2)} with its offset at ${fr.cropX}%/${fr.cropY}% of the slack), then crop to ${frRatio.label}; the scale to the export size is step 5.`]
      : []),
    `# 1) Extract each trimmed clip from the minute reels in ~/workspace/your_files`,
  ];
  for (const c of tl) {
    lines.push(
      `ffmpeg -ss ${(c.sourceOffsetSec + c.inSec).toFixed(2)} -t ${((c.outSec - c.inSec) / c.speed).toFixed(2)} -i "${c.sourceFile}" -c:v libx264 -c:a aac part-${String(c.order).padStart(2, "0")}.mp4`,
    );
  }
  lines.push(
    ``,
    `# 2) Join with the EDL transitions (xfade for fade/dip/slide/zoom/wipe/spin/blur/flash/sparkle, hard cut for "cut"),`,
    `#    apply per-clip color (eq brightness/saturation + colorbalance warmth; series grade is the fallback),`,
    `#    apply each clip's visual effect from the EDL (vfx: glow / sparkle / bubbles / hearts / rays overlays,`,
    `#    punch and shake motion, dreamy softness, vignette),`,
    `#    set clip speed with setpts/atempo where speed != 1.`,
    ...(state.voiceoverOn
      ? [`# 3) Mix: voiceover "${bundle.project.voiceoverFile}" at volume ${state.mixer.voiceover} on top,`]
      : [`# 3) Mix: NO voiceover — the voiceover track was removed from this edit; do not add any narration,`]),
    `#    clip audio at ${state.mixer.sfx} times each clip's own EDL clipVolume (0 mutes that clip completely,`,
    `#    so its baked-in sound can never clash with the voiceover), music ${state.musicOn ? `${state.musicTrack} looped at ${state.mixer.music}` : "none — the music track was removed from this edit"}.`,
  );
  const sfxList = (edl.soundEffects as { name: string; file: string; atSec: number; volume: number }[] | undefined) ?? [];
  if (sfxList.length > 0) {
    lines.push(`# 3b) Sound effects from the Astro Cat library (files in ~/workspace/astro-cat/sfx/),`);
    lines.push(`#     delayed to their timeline spots and mixed under the voiceover:`);
    for (const s of sfxList) {
      lines.push(`#     ffmpeg -i "${s.file}" -af "adelay=${Math.round(s.atSec * 1000)}:all=1,volume=${s.volume}" sfx-${s.file.split("/").pop()}`);
    }
  }
  lines.push(
    `# 4) Burn the bilingual chapter captions from the EDL captionsSrt, mux the same SRT as a subtitle track,`,
    `#    loudnorm to -16 LUFS, fade in 0.4s / out 1.2s, verify duration + sync at minute 2 and minute 5 before delivery.`,
  );
  const ex = edl.export as {
    qualityLabel: string; targetWidth: number; targetHeight: number; croppedSourceDimensions: string;
    upscale: boolean; crf: number; outputPath: string;
    thumbnail: { source?: string; atSec?: number; outputPath: string; sourceFileName?: string } | null;
  };
  lines.push(
    `# 5) Export quality ${ex.qualityLabel}: scale the cropped picture to ${ex.targetWidth}x${ex.targetHeight} with flags=lanczos`,
    ex.upscale
      ? `#    — a REAL upscale from the ${ex.croppedSourceDimensions} cropped source: the frames really are scaled up`
      : `#    — a downscale from the ${ex.croppedSourceDimensions} cropped source.`,
    `#    (upscaling makes a bigger file at the delivery size; it does not invent detail the source never had),`,
    `#    encode libx264 crf ${ex.crf}, aac 192k, and save the finished video to:`,
    `#    ${ex.outputPath}`,
  );
  if (ex.thumbnail?.source === "imported-image") {
    lines.push(
      `# 6) Thumbnail: the user imported the image "${ex.thumbnail.sourceFileName ?? "thumbnail"}" from their device —`,
      `#    it travels inside the EDL as export.thumbnail.imageDataUrl (base64 JPEG). Decode it and save it as:`,
      `#    ${ex.thumbnail.outputPath}`,
      `#    Do NOT take the thumbnail from a frame of the video.`,
    );
  } else if (ex.thumbnail) {
    const at = ex.thumbnail.atSec ?? 0;
    lines.push(
      `# 6) Thumbnail: take the marked frame at ${at.toFixed(1)}s from the finished video, at export size:`,
      `#    ffmpeg -ss ${at.toFixed(2)} -i "${ex.outputPath}" -frames:v 1 -q:v 2 "${ex.thumbnail.outputPath}"`,
    );
  }
  return lines.join("\n");
}
function downloadText(name: string, text: string, type: string) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement("a");
  a.href = url; a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

// Animated overlay for the overlay-style visual effects (sparkle,
// bubbles, hearts, rays, vignette). Filter/motion effects (glow, dreamy,
// punch, shake) are folded into the stage layers' style instead. Spot
// layouts are fixed arrays so the preview is stable frame to frame.
const VFX_SPOTS = [7, 19, 32, 46, 59, 72, 85, 94];
function VfxOverlay({ vfx }: { vfx: VfxId }) {
  if (vfx === "vignette") {
    return (
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[4]"
        style={{ background: "radial-gradient(ellipse at center, transparent 52%, rgba(0,0,0,0.5) 100%)" }}
      />
    );
  }
  if (vfx === "rays") {
    return (
      <div
        aria-hidden
        className="vfx-rays pointer-events-none absolute z-[4] opacity-25"
        style={{
          left: "-60%", top: "-85%", width: "220%", height: "220%",
          background: "repeating-conic-gradient(from 0deg, rgba(255,216,130,0.4) 0deg 9deg, transparent 9deg 24deg)",
          mixBlendMode: "screen",
        }}
      />
    );
  }
  if (vfx === "bubbles") {
    return (
      <div aria-hidden className="pointer-events-none absolute inset-0 z-[4] overflow-hidden">
        {VFX_SPOTS.map((left, i) => (
          <span
            key={left}
            className="vfx-bubble"
            style={{
              left: `${left}%`,
              width: 12 + (i % 4) * 7,
              height: 12 + (i % 4) * 7,
              animationDelay: `${(i % 5) * 0.7}s`,
              animationDuration: `${3 + (i % 3) * 0.8}s`,
            }}
          />
        ))}
      </div>
    );
  }
  if (vfx === "hearts") {
    return (
      <div aria-hidden className="pointer-events-none absolute inset-0 z-[4] overflow-hidden">
        {VFX_SPOTS.map((left, i) => (
          <span
            key={left}
            className="vfx-heart"
            style={{
              left: `${left}%`,
              fontSize: 16 + (i % 3) * 7,
              color: i % 2 ? "#ff8fab" : "#e0684f",
              animationDelay: `${(i % 5) * 0.8}s`,
              animationDuration: `${3.4 + (i % 3) * 0.7}s`,
            }}
          >
            ♥
          </span>
        ))}
      </div>
    );
  }
  if (vfx === "sparkle") {
    return (
      <div aria-hidden className="pointer-events-none absolute inset-0 z-[4]">
        {VFX_SPOTS.map((left, i) => (
          <span
            key={left}
            className="sparkle-star absolute"
            style={{
              left: `${left}%`,
              top: `${12 + ((i * 23) % 62)}%`,
              fontSize: 13 + (i % 3) * 6,
              color: i % 2 ? "#ffffff" : "var(--accent)",
              animationDelay: `${(i % 4) * 0.35}s`,
            }}
          >
            ✦
          </span>
        ))}
      </div>
    );
  }
  return null;
}

const PROJECT_TABS: { key: ProjectKey; label: string }[] = [
  { key: "garlic", label: "Garlic · Garry" },
  { key: "ginger", label: "Ginger · Ginny" },
  { key: "strawberry", label: "Strawberry · Strawby" },
  { key: "broccoli", label: "Broccoli · Broccy" },
];
type Panel = "media" | "sync" | "captions" | "sound" | "effects" | "look" | "export";

export function App() {
  const queryClient = useQueryClient();
  const [projectKey, setProjectKey] = useState<ProjectKey>("garlic");
  const [state, setState] = useState<EditorState | null>(null);
  const [selectedUid, setSelectedUid] = useState<string | null>(null);
  const [playhead, setPlayhead] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [zoom, setZoom] = useState(14);
  const [panel, setPanel] = useState<Panel>("media");
  const [dirty, setDirty] = useState(false);
  const [lastSaved, setLastSaved] = useState<string | null>(null);
  const [exportMsg, setExportMsg] = useState<string | null>(null);
  const [thumbMsg, setThumbMsg] = useState<string | null>(null);
  const [dirMsg, setDirMsg] = useState<string | null>(null);
  const thumbFileRef = useRef<HTMLInputElement | null>(null);
  const [dragTarget, setDragTarget] = useState<number | null>(null);
  const stashRef = useRef<Partial<Record<ProjectKey, EditorState>>>({});
  const currentKeyRef = useRef<ProjectKey>("garlic");
  const voRef = useRef<HTMLAudioElement | null>(null);
  const musicRef = useRef<HTMLAudioElement | null>(null);
  const sfxAuditionRef = useRef<HTMLAudioElement | null>(null);
  const sfxLiveRef = useRef<HTMLAudioElement[]>([]);
  const firedSfxRef = useRef<Set<string>>(new Set());
  const lastPlayheadRef = useRef(0);
  const [auditionId, setAuditionId] = useState<string | null>(null);
  const [selectedSfxUid, setSelectedSfxUid] = useState<string | null>(null);
  const [selectedCapIdx, setSelectedCapIdx] = useState<number | null>(null);
  // The voiceover / music track blocks are selectable timeline
  // elements too, so the Delete control can remove a whole track.
  const [selectedTrack, setSelectedTrack] = useState<"voiceover" | "music" | null>(null);
  const [capMsg, setCapMsg] = useState<string | null>(null);
  const [dropT, setDropT] = useState<number | null>(null);
  const videoARef = useRef<HTMLVideoElement | null>(null);
  const videoBRef = useRef<HTMLVideoElement | null>(null);
  const frontSlotRef = useRef<"a" | "b">("a");
  const loadedKeyRef = useRef<{ a: string | null; b: string | null }>({ a: null, b: null });
  const [frontSlot, setFrontSlot] = useState<"a" | "b">("a");
  const [videoTick, setVideoTick] = useState(0);
  const rafRef = useRef<number | null>(null);
  const timelineScrollRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  const bundleQ = useQuery({ queryKey: ["project", projectKey], queryFn: () => api.getProject({ key: projectKey }) });
  const exportsQ = useQuery({ queryKey: ["exports", projectKey], queryFn: () => api.listExports({ key: projectKey }) });
  const bundle = bundleQ.data ?? null;

  const saveMut = useMutation({
    mutationFn: async (args: { key: ProjectKey; s: EditorState }) => await api.saveProject({ key: args.key, state: args.s }),
    onSuccess: (res) => { setLastSaved(res.updatedAt); setDirty(false); },
  });
  const exportMut = useMutation({
    mutationFn: async (args: { key: ProjectKey; edlJson: string; ffmpegCmd: string }) => await api.saveExport(args),
    onSuccess: () => {
      setExportMsg("Export saved. Tell Astro in chat to render it — nothing is assembled until you approve.");
      void queryClient.invalidateQueries({ queryKey: ["exports", projectKey] });
    },
    onError: () => setExportMsg("Could not save the export. Try again."),
  });

  useEffect(() => {
    if (!bundle) return;
    if (currentKeyRef.current !== projectKey) {
      const stashed = stashRef.current[projectKey];
      const initial = stashed ?? resolveInitialState(bundle);
      setState(initial);
      setSelectedUid(null);
      setSelectedSfxUid(null);
      setSelectedCapIdx(null);
      setSelectedTrack(null);
      firedSfxRef.current.clear();
      setPlayhead(0);
      setPlaying(false);
      setDirty(false);
      setLastSaved(bundle.stateUpdatedAt);
      currentKeyRef.current = projectKey;
    } else if (state === null) {
      setState(resolveInitialState(bundle));
      setLastSaved(bundle.stateUpdatedAt);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bundle, projectKey]);

  const switchProject = (key: ProjectKey) => {
    if (key === projectKey) return;
    if (state) stashRef.current[projectKey] = state;
    setProjectKey(key);
  };

  const update = useCallback((fn: (s: EditorState) => EditorState) => {
    setState((prev) => (prev ? fn(prev) : prev));
    setDirty(true);
  }, []);

  useEffect(() => {
    if (!state || !dirty) return;
    // Never persist an empty timeline: clearing the timeline is a
    // scratch action while rebuilding, and saving it would leave the
    // project opening on a blank preview next time.
    if (state.clips.length === 0) return;
    const id = setTimeout(() => { saveMut.mutate({ key: projectKey, s: state }); }, 1500);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state, dirty, projectKey]);

  const laid = useMemo(() => (state ? layout(state.clips) : []), [state]);
  const laidRef = useRef(laid);
  laidRef.current = laid;
  const videoDur = laid.length ? (laid[laid.length - 1]?.start ?? 0) + (laid[laid.length - 1]?.dur ?? 0) : 0;
  const voDur = bundle?.project.voiceoverDuration ?? 0;
  const totalDur = Math.max(videoDur, voDur, 1);
  const libByIdx = useMemo(() => new Map((bundle?.clips ?? []).map((c) => [c.idx, c])), [bundle]);
  const currentLaid = laid.find((l) => playhead >= l.start && playhead < l.start + l.dur) ?? null;
  const currentLine = bundle ? lineAt(bundle.lines, playhead) : null;
  const caps = bundle && state ? effectiveCaptions(bundle, state) : [];
  const currentCap = state?.captionsEnabled ? caps.find((c) => playhead >= c.startSec && playhead < c.endSec) ?? null : null;
  const selected = state?.clips.find((c) => c.uid === selectedUid) ?? null;
  const selectedLaid = laid.find((l) => l.clip.uid === selectedUid) ?? null;

  // ---- Real clip playback in the preview stage ----
  // Each timeline clip maps to (reel file, offset in that reel) via
  // clipSource(); the bundle carries a preview-video URL per reel file.
  // Two stacked <video> layers alternate: the front layer plays the clip
  // under the playhead, the back layer holds the previous clip during a
  // transition blend. The voiceover stays the master clock; each layer is
  // re-seeked whenever it drifts from the playhead's source position.
  const reelUrlByFile = useMemo(
    () => new Map((bundle?.reels ?? []).map((r) => [r.file, r.url])),
    [bundle],
  );
  const localAt = useCallback((l: Laid, t: number): number => {
    const s = clipSource(projectKey, l.clip.clipIdx);
    return s.offsetSec + l.clip.inSec + Math.min(Math.max(t - l.start, 0), l.dur) * l.clip.speed;
  }, [projectKey]);
  const curIdxH = currentLaid ? laid.indexOf(currentLaid) : -1;
  const prevLaidH = curIdxH > 0 ? laid[curIdxH - 1] ?? null : null;
  const transKH = currentLaid && currentLaid.clip.transitionSec > 0
    ? Math.min(1, Math.max(0, (playhead - currentLaid.start) / currentLaid.clip.transitionSec))
    : 1;
  const showBlendH = !!(currentLaid && prevLaidH && currentLaid.clip.transition !== "none" && transKH < 1);
  const curReelUrl = currentLaid
    ? reelUrlByFile.get(clipSource(projectKey, currentLaid.clip.clipIdx).file) ?? null
    : null;
  const prevReelUrl = prevLaidH
    ? reelUrlByFile.get(clipSource(projectKey, prevLaidH.clip.clipIdx).file) ?? null
    : null;
  const frontKey = currentLaid && curReelUrl ? `${curReelUrl}|${currentLaid.clip.uid}` : null;
  const backKey = showBlendH && prevLaidH && prevReelUrl ? `${prevReelUrl}|${prevLaidH.clip.uid}` : null;

  useEffect(() => {
    const slotEl = (s: "a" | "b") => (s === "a" ? videoARef.current : videoBRef.current);
    // Bring the layer that holds (or will hold) the current clip to front.
    if (frontKey && curReelUrl && currentLaid) {
      if (loadedKeyRef.current[frontSlotRef.current] !== frontKey) {
        const other = frontSlotRef.current === "a" ? "b" : "a";
        if (loadedKeyRef.current[other] !== frontKey) {
          const el = slotEl(other);
          if (el) {
            el.src = curReelUrl;
            loadedKeyRef.current[other] = frontKey;
          }
        }
        frontSlotRef.current = other;
        setFrontSlot(other);
      }
    }
    const sfxVol = state?.mixer.sfx ?? 0.3;
    const syncLayer = (
      slot: "a" | "b",
      target: Laid | null,
      url: string | null,
      key: string | null,
      vol: number,
      active: boolean,
    ) => {
      const el = slotEl(slot);
      if (!el) return;
      if (!target || !url || !key) {
        if (!el.paused) el.pause();
        return;
      }
      if (loadedKeyRef.current[slot] !== key) {
        el.src = url;
        loadedKeyRef.current[slot] = key;
      }
      el.playbackRate = target.clip.speed;
      el.volume = Math.min(1, Math.max(0, vol));
      // A clip at volume 0 is muted outright, so its baked-in sound can
      // never leak under the voiceover.
      el.muted = vol <= 0.001;
      const want = localAt(target, playhead);
      if (el.readyState >= 1 && Math.abs(el.currentTime - want) > (playing ? 0.45 : 0.04)) {
        try { el.currentTime = want; } catch { /* metadata not ready yet */ }
      }
      if (playing && active) {
        if (el.paused) {
          void el.play().catch(() => {
            // Autoplay with sound was refused: keep the picture moving
            // muted rather than frozen on a still.
            el.muted = true;
            void el.play().catch(() => undefined);
          });
        }
      } else if (!el.paused) {
        el.pause();
      }
    };
    syncLayer(frontSlotRef.current, currentLaid, curReelUrl, frontKey, sfxVol * (currentLaid?.clip.volume ?? 1), true);
    syncLayer(
      frontSlotRef.current === "a" ? "b" : "a",
      showBlendH ? prevLaidH : null,
      prevReelUrl,
      backKey,
      sfxVol * (1 - transKH) * (prevLaidH?.clip.volume ?? 1),
      showBlendH,
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [frontKey, backKey, showBlendH, transKH, playing, playhead, state?.mixer.sfx, currentLaid?.clip.volume, prevLaidH?.clip.volume, localAt, videoTick]);

  // The stage unmounts its <video> layers when no clip is under the
  // playhead (end of picture, project switch): forget what they held so
  // the next mount loads its source again.
  useEffect(() => {
    if (!currentLaid) loadedKeyRef.current = { a: null, b: null };
  }, [currentLaid]);

  const stopPlayback = useCallback(() => {
    setPlaying(false);
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    voRef.current?.pause();
    musicRef.current?.pause();
    videoARef.current?.pause();
    videoBRef.current?.pause();
    for (const el of sfxLiveRef.current) { el.pause(); }
    sfxLiveRef.current = [];
  }, []);

  const seek = useCallback((t: number) => {
    const clamped = Math.min(Math.max(0, t), totalDur);
    firedSfxRef.current.clear();
    lastPlayheadRef.current = clamped;
    setPlayhead(clamped);
    const vo = voRef.current;
    if (vo && Math.abs(vo.currentTime - clamped) > 0.3) {
      try { vo.currentTime = Math.min(clamped, Math.max(0, voDur - 0.05)); } catch { /* audio not ready */ }
    }
  }, [totalDur, voDur]);

  const play = useCallback(() => {
    if (!state) return;
    const vo = voRef.current;
    const music = musicRef.current;
    if (playhead >= totalDur - 0.05) seek(0);
    if (vo && state.voiceoverOn) {
      try { vo.currentTime = Math.min(playhead, Math.max(0, voDur - 0.05)); } catch { /* audio not ready */ }
      void vo.play().catch(() => undefined);
    }
    if (music && state.musicOn && state.musicTrack !== "none") void music.play().catch(() => undefined);
    setPlaying(true);
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      const voNow = voRef.current;
      setPlayhead((prev) => {
        const fromVo = voNow && !voNow.paused && voNow.currentTime > 0 ? voNow.currentTime : null;
        const next = fromVo !== null && Math.abs(fromVo - prev) < 2 ? fromVo : prev + dt;
        if (next >= totalDur) {
          stopPlayback();
          return totalDur;
        }
        return next;
      });
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  }, [playhead, state, totalDur, voDur, seek, stopPlayback]);

  useEffect(() => () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); }, []);
  useEffect(() => { stopPlayback(); }, [projectKey, stopPlayback]);

  // ---- Keyboard: Space plays/pauses, Delete removes the selection ----
  // The handlers live in the render body (they need the current
  // selection and caption helpers), so they are published through a
  // ref that this one stable listener calls.
  const kbRef = useRef<{ toggle: () => void; del: () => void }>({ toggle: () => undefined, del: () => undefined });
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      // Typing in a field keeps its keys; a range slider is not typing
      // (Space does nothing on it), so the transport still gets it.
      const isRange = !!t && t.tagName === "INPUT" && (t as HTMLInputElement).type === "range";
      const typing = !!t && !isRange && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable);
      if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === " ") {
        e.preventDefault();
        kbRef.current.toggle();
      } else if (e.key === "Delete" || e.key === "Backspace") {
        e.preventDefault();
        kbRef.current.del();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (voRef.current && state) voRef.current.volume = state.mixer.voiceover;
    if (musicRef.current && state) musicRef.current.volume = state.mixer.music;
  }, [state?.mixer.voiceover, state?.mixer.music, state]);

  // Removing a track mid-playback silences it at once.
  useEffect(() => {
    if (!state) return;
    if (!state.voiceoverOn) voRef.current?.pause();
    if (!state.musicOn || state.musicTrack === "none") musicRef.current?.pause();
  }, [state?.voiceoverOn, state?.musicOn, state?.musicTrack, state]);

  // ---- Sound effects library cues in the preview ----
  // While the preview plays, a cue fires once when the playhead crosses
  // its spot; seeking re-arms the cues ahead of the new position. The
  // preview voice for a cue is a short-lived <audio> element at the
  // cue's own volume, independent of the clip-sound bus (which carries
  // the sound baked into the scene clips themselves).
  useEffect(() => {
    const prev = lastPlayheadRef.current;
    lastPlayheadRef.current = playhead;
    if (!playing || !state) return;
    if (playhead < prev - 0.25) firedSfxRef.current.clear();
    for (const cue of state.sfxCues) {
      if (cue.atSec < prev - 0.05 || cue.atSec > playhead) continue;
      const key = `${cue.uid}@${cue.atSec.toFixed(2)}`;
      if (firedSfxRef.current.has(key)) continue;
      firedSfxRef.current.add(key);
      const def = SFX_BY_ID.get(cue.sfxId);
      if (!def) continue;
      const el = new Audio(def.src);
      el.volume = Math.min(1, Math.max(0, cue.volume));
      el.addEventListener("ended", () => {
        sfxLiveRef.current = sfxLiveRef.current.filter((x) => x !== el);
      });
      sfxLiveRef.current.push(el);
      void el.play().catch(() => undefined);
    }
  }, [playhead, playing, state]);

  const auditionSfx = useCallback((id: string) => {
    const def = SFX_BY_ID.get(id);
    if (!def) return;
    const el = sfxAuditionRef.current;
    if (!el) return;
    if (auditionId === id && !el.paused) {
      el.pause();
      el.currentTime = 0;
      setAuditionId(null);
      return;
    }
    el.src = def.src;
    el.currentTime = 0;
    setAuditionId(id);
    void el.play().catch(() => setAuditionId(null));
  }, [auditionId]);

  const addSfxCueAt = useCallback((sfxId: string, atSec: number) => {
    const cue: SfxCue = { uid: nextUid(), sfxId, atSec: Math.round(Math.min(Math.max(0, atSec), 3600) * 10) / 10, volume: 0.8 };
    update((s) => ({ ...s, sfxCues: [...s.sfxCues, cue] }));
    setSelectedSfxUid(cue.uid);
    setSelectedUid(null);
    setSelectedCapIdx(null);
    setSelectedTrack(null);
  }, [update]);

  const addSfxCue = useCallback((sfxId: string) => addSfxCueAt(sfxId, playhead), [addSfxCueAt, playhead]);

  const patchSfxCue = useCallback((uid: string, patch: Partial<SfxCue>) => {
    update((s) => ({ ...s, sfxCues: s.sfxCues.map((c) => (c.uid === uid ? { ...c, ...patch } : c)) }));
  }, [update]);

  // Moves a cue; a cue joined to the next one drags that next cue
  // along by the same amount, so a back-to-back pair stays glued.
  const moveCue = useCallback((uid: string, newAt: number) => {
    update((s) => {
      const cue = s.sfxCues.find((c) => c.uid === uid);
      if (!cue) return s;
      const at = Math.round(Math.min(Math.max(0, newAt), 3600) * 10) / 10;
      const delta = at - cue.atSec;
      if (delta === 0) return s;
      let cues = s.sfxCues.map((c) => (c.uid === uid ? { ...c, atSec: at } : c));
      if (cue.joinNext) {
        const next = [...s.sfxCues]
          .filter((c) => c.uid !== uid && c.atSec > cue.atSec - 0.001)
          .sort((a, b) => a.atSec - b.atSec)[0];
        if (next) {
          cues = cues.map((c) => (c.uid === next.uid ? { ...c, atSec: Math.round(Math.max(0, c.atSec + delta) * 10) / 10 } : c));
        }
      }
      return { ...s, sfxCues: cues };
    });
  }, [update]);

  // "Join next back-to-back": snaps the following cue to start exactly
  // where this cue's sound ends, and glues the pair together.
  const setJoinNext = useCallback((cue: SfxCue, on: boolean) => {
    update((s) => {
      const sorted = [...s.sfxCues].sort((a, b) => a.atSec - b.atSec);
      const i = sorted.findIndex((c) => c.uid === cue.uid);
      const next = on && i >= 0 ? sorted[i + 1] : undefined;
      const endAt = Math.round((cue.atSec + (SFX_BY_ID.get(cue.sfxId)?.durationSec ?? 0)) * 10) / 10;
      return {
        ...s,
        sfxCues: s.sfxCues.map((c) => {
          if (c.uid === cue.uid) return { ...c, joinNext: on };
          if (next && c.uid === next.uid) return { ...c, atSec: endAt };
          return c;
        }),
      };
    });
  }, [update]);

  const patchFrame = useCallback((patch: Partial<FrameState>) => {
    update((s) => ({ ...s, frame: { ...s.frame, ...patch } }));
  }, [update]);

  // Drag payload shared by every panel item (sound, effect, transition,
  // media clip) that can be dropped onto the timeline.
  const startPanelDrag = (e: { dataTransfer: DataTransfer }, payload: Record<string, unknown>) => {
    const s = JSON.stringify(payload);
    e.dataTransfer.setData("application/x-astro-cat", s);
    e.dataTransfer.setData("text/plain", s);
    e.dataTransfer.effectAllowed = "copy";
  };

  useEffect(() => {
    if (!playing) return;
    const sc = timelineScrollRef.current;
    if (!sc) return;
    const x = playhead * zoom;
    if (x < sc.scrollLeft + 40 || x > sc.scrollLeft + sc.clientWidth - 80) {
      sc.scrollLeft = Math.max(0, x - 120);
    }
  }, [playhead, playing, zoom]);

  const startDrag = (e: { clientX: number; preventDefault: () => void }, uid: string, mode: "move" | "trim-l" | "trim-r") => {
    e.preventDefault();
    if (!state) return;
    const orig = state.clips.find((c) => c.uid === uid);
    if (!orig) return;
    const startX = e.clientX;
    let moved = false;
    let target = -1;
    const onMove = (ev: PointerEvent) => {
      const dx = ev.clientX - startX;
      const dSec = dx / zoom;
      if (mode === "move") {
        if (Math.abs(dx) > 6) moved = true;
        if (moved) {
          const rect = contentRef.current?.getBoundingClientRect();
          if (!rect) return;
          const t = (ev.clientX - rect.left) / zoom;
          const others = laidRef.current.filter((l) => l.clip.uid !== uid);
          target = others.filter((l) => l.start + l.dur / 2 < t).length;
          setDragTarget(target);
        }
      } else {
        moved = true;
        update((s) => ({
          ...s,
          clips: s.clips.map((c) => {
            if (c.uid !== uid) return c;
            if (mode === "trim-l") return { ...c, inSec: Math.min(Math.max(0, orig.inSec + dSec * orig.speed), orig.outSec - 0.2) };
            return { ...c, outSec: Math.max(Math.min(10, orig.outSec + dSec * orig.speed), orig.inSec + 0.2) };
          }),
        }));
      }
    };
    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      if (mode === "move") {
        if (moved && target >= 0) {
          update((s) => {
            const arr = [...s.clips];
            const from = arr.findIndex((c) => c.uid === uid);
            if (from < 0) return s;
            const [it] = arr.splice(from, 1);
            if (!it) return s;
            arr.splice(target, 0, it);
            return { ...s, clips: arr };
          });
        } else if (!moved) {
          setSelectedUid(uid);
          setSelectedSfxUid(null);
          setSelectedCapIdx(null);
          setSelectedTrack(null);
        }
        setDragTarget(null);
      }
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  const scrubRuler = (e: { clientX: number; preventDefault: () => void }) => {
    e.preventDefault();
    const rect = contentRef.current?.getBoundingClientRect();
    if (!rect) return;
    seek((e.clientX - rect.left) / zoom);
    const onMove = (ev: PointerEvent) => {
      const r = contentRef.current?.getBoundingClientRect();
      if (r) seek((ev.clientX - r.left) / zoom);
    };
    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  const patchClip = (uid: string, patch: Partial<TClip>) =>
    update((s) => ({ ...s, clips: s.clips.map((c) => (c.uid === uid ? { ...c, ...patch } : c)) }));

  const splitAtPlayhead = () => {
    if (!selectedLaid || !selected) return;
    const local = (playhead - selectedLaid.start) * selected.speed;
    const splitIn = selected.inSec + local;
    if (splitIn <= selected.inSec + 0.15 || splitIn >= selected.outSec - 0.15) return;
    const second: TClip = { ...selected, uid: nextUid(), inSec: splitIn, transition: "none", transitionSec: 0 };
    update((s) => {
      const arr = [...s.clips];
      const i = arr.findIndex((c) => c.uid === selected.uid);
      if (i < 0) return s;
      arr.splice(i, 1, { ...selected, outSec: splitIn }, second);
      return { ...s, clips: arr };
    });
    setSelectedUid(second.uid);
  };

  if (bundleQ.isPending || !bundle || !state) {
    return (
      <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
        <SafeAreaTopScrim backgroundColor="var(--bg)" />
        <main className="px-4 py-16 text-center">
          <p className="font-display text-2xl font-bold">Astro Cat</p>
          <p className="mt-3 text-sm text-[var(--dim)]">
            {bundleQ.isError ? "Could not load the editor library — try reopening in a moment." : "Loading your productions…"}
          </p>
        </main>
      </div>
    );
  }

  const drift = videoDur - voDur;
  const driftNote = Math.abs(drift) < 2
    ? "Picture and voiceover lengths match."
    : drift > 0
      ? `Picture runs ${fmt(Math.abs(drift))} longer than the voiceover — trim the tail or slow a clip down.`
      : `Voiceover runs ${fmt(Math.abs(drift))} longer than the picture — the end would have sound with no scene.`;

  const curIdx = currentLaid ? laid.indexOf(currentLaid) : -1;
  const prevLaid = curIdx > 0 ? laid[curIdx - 1] : null;
  const transK = currentLaid && currentLaid.clip.transitionSec > 0
    ? Math.min(1, Math.max(0, (playhead - currentLaid.start) / currentLaid.clip.transitionSec))
    : 1;
  const showBlend = !!(currentLaid && prevLaid && currentLaid.clip.transition !== "none" && transK < 1);
  const curLib = currentLaid ? libByIdx.get(currentLaid.clip.clipIdx) : null;
  const prevLib = prevLaid ? libByIdx.get(prevLaid.clip.clipIdx) : null;
  const lastLaid = laid[laid.length - 1] ?? null;
  const lastLib = lastLaid ? libByIdx.get(lastLaid.clip.clipIdx) : null;
  const stageFilter = cssFilter(currentLaid?.clip.color ?? state.seriesColor);

  // The current clip's visual effect: filter-style effects extend the
  // stage filter, motion effects add a transform driven by how far the
  // playhead is into the clip, overlay effects render via VfxOverlay.
  const curVfx: VfxId = currentLaid?.clip.vfx ?? "none";
  const localT = currentLaid ? Math.max(0, playhead - currentLaid.start) : 0;
  const vfxFilter = curVfx === "glow"
    ? " drop-shadow(0 0 16px rgba(240,168,50,0.55)) brightness(1.07)"
    : curVfx === "dreamy"
      ? " blur(1.2px) saturate(1.25) brightness(1.05)"
      : "";
  const stageFilterVfx = stageFilter + vfxFilter;
  const vfxTransform = curVfx === "punch"
    ? `scale(${1 + 0.14 * Math.max(0, 1 - localT / 0.45)})`
    : curVfx === "shake"
      ? `translate(${Math.sin(localT * 22) * 3}px, ${Math.cos(localT * 19) * 2}px)`
      : undefined;

  // ---- Frame (aspect ratio + crop) ----
  const frameRatio = RATIOS.find((r) => r.id === state.frame.ratio) ?? DEFAULT_RATIO;
  const cropPos = state.frame.cropMode === "manual" ? `${state.frame.cropX}% ${state.frame.cropY}%` : "50% 50%";
  const cropWrapStyle: CSSProperties | undefined = state.frame.cropMode === "manual" && state.frame.cropZoom > 1
    ? { transform: `scale(${state.frame.cropZoom})` }
    : undefined;

  // In manual crop mode, dragging on the picture itself moves the
  // focal point the crop zooms into.
  const stageCropDrag = (e: { clientX: number; clientY: number; currentTarget: HTMLElement }) => {
    if (state.frame.cropMode !== "manual") return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const startX = e.clientX;
    const startY = e.clientY;
    const orig = state.frame;
    const onMove = (ev: PointerEvent) => {
      patchFrame({
        cropX: Math.round(Math.min(100, Math.max(0, orig.cropX + ((ev.clientX - startX) / rect.width) * 100))),
        cropY: Math.round(Math.min(100, Math.max(0, orig.cropY + ((ev.clientY - startY) / rect.height) * 100))),
      });
    };
    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  // ---- Captions: edit, add, delete, import, drag on the track ----
  const patchCaption = (idx: number, patch: Partial<TCaption>) =>
    update((s) => ({ ...s, captions: effectiveCaptions(bundle, s).map((x) => (x.idx === idx ? { ...x, ...patch } : x)) }));

  const addCaptionAtPlayhead = () => {
    const start = Math.round(playhead * 10) / 10;
    update((s) => {
      const list = [...effectiveCaptions(bundle, s)];
      const cap: TCaption = { idx: list.length, startSec: start, endSec: Math.round((start + 4) * 10) / 10, ar: "", en: "" };
      list.push(cap);
      return { ...s, captions: list.sort((a, b) => a.startSec - b.startSec).map((c, i) => ({ ...c, idx: i })), captionsEnabled: true };
    });
    setSelectedCapIdx(caps.length);
    setPanel("captions");
  };

  const deleteCaption = (idx: number) => {
    update((s) => ({
      ...s,
      captions: effectiveCaptions(bundle, s).filter((x) => x.idx !== idx).map((c, i) => ({ ...c, idx: i })),
    }));
    setSelectedCapIdx(null);
  };

  // ---- One Delete for everything on the timeline ----
  // Whatever is selected — a clip, a caption, a sound cue, or a whole
  // track (voiceover / music) — the toolbar Delete button and the
  // Delete/Backspace key remove exactly that. Removing a track is
  // reversible: its block stays on the timeline with an Add button.
  const selectionLabel = selectedTrack === "voiceover"
    ? "the voiceover track"
    : selectedTrack === "music"
      ? "the music track"
      : selected
        ? `Scene ${selected.clipIdx}`
        : selectedCapIdx !== null
          ? `caption ${selectedCapIdx + 1}`
          : selectedSfxUid
            ? "the selected sound effect"
            : null;
  const deleteSelected = () => {
    if (selectedTrack === "voiceover") {
      update((s) => ({ ...s, voiceoverOn: false }));
      setSelectedTrack(null);
    } else if (selectedTrack === "music") {
      update((s) => ({ ...s, musicOn: false }));
      setSelectedTrack(null);
    } else if (selectedUid) {
      update((s) => ({ ...s, clips: s.clips.filter((c) => c.uid !== selectedUid) }));
      setSelectedUid(null);
    } else if (selectedCapIdx !== null) {
      deleteCaption(selectedCapIdx);
    } else if (selectedSfxUid) {
      update((s) => ({ ...s, sfxCues: s.sfxCues.filter((c) => c.uid !== selectedSfxUid) }));
      setSelectedSfxUid(null);
    }
  };
  const togglePlay = () => (playing ? stopPlayback() : play());
  kbRef.current = { toggle: togglePlay, del: deleteSelected };

  // ---- Export settings + thumbnail ----
  const patchExport = (patch: Partial<ExportSettings>) =>
    update((s) => ({ ...s, exportSettings: { ...s.exportSettings, ...patch } }));
  // The thumbnail is an image the user imports from their device —
  // never a frame taken from the video. The picked image is
  // downscaled in the browser to at most 1280×720 (YouTube's
  // thumbnail size) and stored as a JPEG data URL in the export
  // settings, so it saves with the project and travels inside the
  // EDL for the render to write next to the finished video.
  const importThumbnail = (file: File) => {
    if (!file.type.startsWith("image/")) {
      setThumbMsg("That file is not an image — pick a JPG or PNG thumbnail from the device.");
      return;
    }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      const scale = Math.min(1, 1280 / img.naturalWidth, 720 / img.naturalHeight);
      const w = Math.max(1, Math.round(img.naturalWidth * scale));
      const h = Math.max(1, Math.round(img.naturalHeight * scale));
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const g = canvas.getContext("2d");
      if (!g) { setThumbMsg("Could not read that image in this browser — try another file."); return; }
      g.drawImage(img, 0, 0, w, h);
      const dataUrl = canvas.toDataURL("image/jpeg", 0.92);
      patchExport({ thumbnailName: file.name, thumbnailDataUrl: dataUrl, thumbnailSec: null });
      setThumbMsg(`Thumbnail set from “${file.name}” (${w}×${h}) — saved with the project and carried in the export; Astro saves it next to the rendered video.`);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      setThumbMsg("Could not read that image — try a JPG or PNG file.");
    };
    img.src = url;
  };
  // The 📁 button beside the save-to field: opens the browser's
  // folder picker where the browser offers one. Browsers only share
  // the picked folder's name, never its full path, so the field keeps
  // its current path and swaps in the picked folder as its last part —
  // the user can still correct the full path by typing.
  const chooseSaveDir = async () => {
    const picker = (window as unknown as { showDirectoryPicker?: () => Promise<{ name: string }> }).showDirectoryPicker;
    if (typeof picker !== "function") {
      setDirMsg("This browser cannot open a folder picker here — type or paste the folder path in the field instead.");
      return;
    }
    try {
      const dir = await picker.call(window);
      const cur = state.exportSettings.saveDir.trim().replace(/\/+$/, "");
      const parent = cur.includes("/") ? cur.slice(0, cur.lastIndexOf("/") + 1) : "";
      patchExport({ saveDir: parent + dir.name });
      setDirMsg(`Folder “${dir.name}” chosen — the field now ends with it. Browsers share only the folder name, so check the full path is the one you want.`);
    } catch {
      // The user closed the picker without choosing — nothing changes.
    }
  };

  const importCaptionFile = async (file: File) => {
    try {
      const parsed = parseSrt(await file.text());
      if (parsed.length === 0) {
        setCapMsg(`Could not read any captions from “${file.name}” — it does not look like an .srt subtitle file.`);
        return;
      }
      update((s) => ({ ...s, captions: parsed, captionsEnabled: true }));
      setSelectedCapIdx(0);
      setPanel("captions");
      setCapMsg(`Imported ${parsed.length} captions from “${file.name}” — they replaced the caption track. Drag any block on the track to re-time it to the spoken line.`);
    } catch {
      setCapMsg("Could not read that file — try a plain .srt subtitle file.");
    }
  };

  // Dragging a caption block on its track moves it in time; dragging
  // its edges trims it; a plain tap selects it (and seeks to it).
  const startCaptionDrag = (e: { clientX: number; preventDefault: () => void }, cap: TCaption, mode: "move" | "trim-l" | "trim-r") => {
    e.preventDefault();
    const orig = { ...cap };
    const dur = orig.endSec - orig.startSec;
    const startX = e.clientX;
    let moved = false;
    const onMove = (ev: PointerEvent) => {
      const dSec = (ev.clientX - startX) / zoom;
      if (Math.abs(ev.clientX - startX) > 3) moved = true;
      if (!moved) return;
      if (mode === "move") {
        const ns = Math.min(Math.max(0, orig.startSec + dSec), Math.max(0, totalDur - dur));
        patchCaption(orig.idx, { startSec: Math.round(ns * 10) / 10, endSec: Math.round((ns + dur) * 10) / 10 });
      } else if (mode === "trim-l") {
        patchCaption(orig.idx, { startSec: Math.round(Math.min(Math.max(0, orig.startSec + dSec), orig.endSec - 0.3) * 10) / 10 });
      } else {
        patchCaption(orig.idx, { endSec: Math.round(Math.max(orig.startSec + 0.3, orig.endSec + dSec) * 10) / 10 });
      }
    };
    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      if (!moved) { setSelectedCapIdx(orig.idx); setSelectedUid(null); setSelectedSfxUid(null); setSelectedTrack(null); seek(orig.startSec); }
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  // Dragging a sound-effect cue along its track re-times it (a joined
  // cue pulls its partner along); a plain tap selects and seeks.
  const startCueDrag = (e: { clientX: number; preventDefault: () => void }, cue: SfxCue) => {
    e.preventDefault();
    const startX = e.clientX;
    const origAt = cue.atSec;
    let moved = false;
    const onMove = (ev: PointerEvent) => {
      if (Math.abs(ev.clientX - startX) > 3) moved = true;
      if (moved) moveCue(cue.uid, origAt + (ev.clientX - startX) / zoom);
    };
    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      if (!moved) { setSelectedSfxUid(cue.uid); setSelectedUid(null); setSelectedCapIdx(null); setSelectedTrack(null); seek(cue.atSec); }
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  // ---- Drag & drop from the panels onto the timeline ----
  const timeFromClientX = (clientX: number): number => {
    const rect = contentRef.current?.getBoundingClientRect();
    if (!rect) return playhead;
    return Math.min(Math.max(0, (clientX - rect.left) / zoom), totalDur);
  };
  const onTimelineDragOver = (e: { clientX: number; preventDefault: () => void; dataTransfer: DataTransfer }) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
    setDropT(timeFromClientX(e.clientX));
  };
  const onTimelineDrop = (e: { clientX: number; preventDefault: () => void; dataTransfer: DataTransfer }) => {
    e.preventDefault();
    setDropT(null);
    const file = Array.from(e.dataTransfer.files).find((f) => /\.(srt|vtt)$/i.test(f.name));
    if (file) { void importCaptionFile(file); return; }
    let payload: { kind?: string; id?: string; clipIdx?: number } | null = null;
    try {
      payload = JSON.parse(e.dataTransfer.getData("application/x-astro-cat") || e.dataTransfer.getData("text/plain")) as { kind?: string; id?: string; clipIdx?: number };
    } catch { payload = null; }
    if (!payload || !payload.kind) return;
    const t = timeFromClientX(e.clientX);
    const laidAt = laid.find((l) => t >= l.start && t < l.start + l.dur) ?? laid[laid.length - 1];
    if (payload.kind === "sfx" && payload.id && SFX_BY_ID.has(payload.id)) {
      addSfxCueAt(payload.id, t);
    } else if (payload.kind === "vfx" && payload.id && VFX_BY_ID.has(payload.id as VfxId) && laidAt) {
      patchClip(laidAt.clip.uid, { vfx: payload.id as VfxId });
      setSelectedUid(laidAt.clip.uid);
    } else if (payload.kind === "transition" && payload.id && TRANSITIONS.some((x) => x.id === payload.id) && laidAt) {
      patchClip(laidAt.clip.uid, {
        transition: payload.id as TransitionType,
        transitionSec: laidAt.clip.transitionSec > 0 ? laidAt.clip.transitionSec : 0.5,
      });
      setSelectedUid(laidAt.clip.uid);
    } else if (payload.kind === "clip" && typeof payload.clipIdx === "number") {
      const at = laid.filter((l) => l.start + l.dur / 2 < t).length;
      const nc = makeClip(payload.clipIdx);
      update((s) => { const arr = [...s.clips]; arr.splice(at, 0, nc); return { ...s, clips: arr }; });
      setSelectedUid(nc.uid);
    }
  };

  const thumbEl = (lib: LibClip | null | undefined, style: CSSProperties, key: string) =>
    lib?.thumbUrl ? (
      <img key={key} src={lib.thumbUrl} alt="" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: cropPos, ...style }} draggable={false} />
    ) : (
      <div key={key} className="absolute inset-0 flex items-center justify-center bg-[var(--surface2)]" style={style}>
        <span className="font-display text-lg font-bold text-[var(--dim)]">{lib ? `Scene ${lib.idx}` : ""}</span>
      </div>
    );

  // Visual state of one preview-video layer: the front layer plays the
  // current clip (with the transition into it applied as opacity /
  // transform over the first transitionSec), the back layer shows the
  // previous clip underneath during that blend.
  const slotStyle = (slot: "a" | "b"): CSSProperties => {
    const isFront = frontSlot === slot;
    const t = currentLaid?.clip.transition;
    let opacity = isFront ? 1 : 0;
    let transform: string | undefined;
    let clipPath: string | undefined;
    let filter = stageFilter;
    if (isFront && currentLaid) filter = stageFilterVfx;
    if (showBlend && currentLaid && prevLaid) {
      if (isFront) {
        if (t === "fade" || t === "sparkle") opacity = transK;
        else if (t === "slide") transform = `translateX(${(1 - transK) * 100}%)`;
        else if (t === "zoom") transform = `scale(${0.94 + 0.06 * transK})`;
        else if (t === "dip") opacity = transK < 0.5 ? 0 : transK * 2 - 1;
        else if (t === "wipe") clipPath = `inset(0 ${(1 - transK) * 100}% 0 0)`;
        else if (t === "spin") {
          transform = `rotate(${(1 - transK) * -30}deg) scale(${0.65 + 0.35 * transK})`;
          opacity = Math.min(1, transK * 1.6);
        } else if (t === "blur") {
          opacity = transK;
          filter = `${stageFilterVfx} blur(${((1 - transK) * 12).toFixed(1)}px)`;
        }
      } else {
        opacity = t === "dip" ? (transK < 0.5 ? 1 - transK * 2 : 0) : 1;
      }
    }
    if (isFront && vfxTransform) transform = transform ? `${transform} ${vfxTransform}` : vfxTransform;
    return { filter, opacity, transform, clipPath, objectPosition: cropPos, zIndex: isFront ? 3 : 2 };
  };

  const tickStep = zoom >= 12 ? 10 : 30;
  const ticks: number[] = [];
  for (let t = 0; t <= totalDur; t += tickStep) ticks.push(t);
  const usedCount = (idx: number) => state.clips.filter((c) => c.clipIdx === idx).length;
  const sortedCues = [...state.sfxCues].sort((a, b) => a.atSec - b.atSec);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <SafeAreaTopScrim backgroundColor="var(--bg)" />
      <audio ref={voRef} src={VO_AUDIO[projectKey]} preload="metadata" aria-label="Voiceover audio" />
      <audio ref={musicRef} src={state.musicOn && state.musicTrack !== "none" ? MUSIC_AUDIO[state.musicTrack] : undefined} loop preload="metadata" aria-label="Background music audio" />
      <audio ref={sfxAuditionRef} preload="auto" aria-label="Sound effect audition" onEnded={() => setAuditionId(null)} />

      <header className="px-3 pt-3 sm:px-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-display text-lg font-extrabold tracking-tight">
            Astro <span className="text-[var(--accent)]">Cat</span>
          </span>
          <nav aria-label="Productions" className="flex flex-wrap gap-1.5">
            {PROJECT_TABS.map((p) => (
              <button
                key={p.key}
                onClick={() => switchProject(p.key)}
                aria-pressed={projectKey === p.key}
                className={`rounded-full px-3 py-1.5 text-sm font-medium ${projectKey === p.key ? "bg-[var(--accent)] text-[var(--accent-ink)]" : "bg-[var(--surface2)] text-[var(--text)]"}`}
              >
                {p.label}
              </button>
            ))}
          </nav>
          <span className="ms-auto flex items-center gap-2 text-xs text-[var(--dim)]">
            {saveMut.isPending ? "Saving…" : dirty ? "Unsaved changes" : lastSaved ? `Saved ${new Date(lastSaved).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}` : ""}
            <button
              onClick={() => { if (state.clips.length > 0) saveMut.mutate({ key: projectKey, s: state }); }}
              disabled={state.clips.length === 0}
              title={state.clips.length === 0 ? "Add at least one clip before saving" : undefined}
              className="rounded-lg bg-[var(--surface2)] px-3 py-1.5 text-sm font-medium text-[var(--text)] disabled:opacity-50"
            >
              Save
            </button>
          </span>
        </div>
        <h1 className="mt-2 text-base font-semibold leading-snug sm:text-lg">{bundle.project.title}</h1>
        <p className="text-xs text-[var(--dim)]">
          {bundle.project.clipCount} clips · voiceover {fmt(voDur)} · plan: {bundle.project.planSource}
        </p>
      </header>

      <div className="flex flex-col gap-2 px-3 pb-4 pt-3 sm:px-4 lg:grid lg:grid-cols-[300px_minmax(0,1fr)_320px]">
        {/* ===== Centre column: the stage (with its frame/transport
            bar) on top, the single full-width timeline directly
            under it, then the tools panel and the inspector. The
            stage sets the height of the first row, so the timeline
            sits right against the stage's bottom edge — and on wide
            screens the side panels flank the stage inside absolutely
            positioned boxes that end exactly at that same bottom
            edge, scrolling internally when their content is taller
            than the stage. ===== */}
        <div className="order-1 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-lg lg:col-start-2 lg:row-start-1">
        <section aria-label="Preview">
          <div
            className="relative mx-auto w-full select-none overflow-hidden bg-black"
            style={{ aspectRatio: `${frameRatio.w} / ${frameRatio.h}`, maxHeight: "58vh", maxWidth: `calc(58vh * ${frameRatio.w / frameRatio.h})` }}
            onPointerDown={stageCropDrag}
          >
            {currentLaid ? (
              <div className="absolute inset-0" style={cropWrapStyle}>
              {curReelUrl ? (
                <>
                  {/* Still frame underneath: what shows while the video
                      layer buffers, and the poster for the clip. */}
                  {thumbEl(curLib, { filter: stageFilterVfx, transform: vfxTransform }, "still")}
                  <video
                    ref={videoARef}
                    aria-label="Clip preview video"
                    playsInline
                    preload="auto"
                    onLoadedMetadata={() => setVideoTick((t) => t + 1)}
                    className="absolute inset-0 h-full w-full object-cover"
                    style={slotStyle("a")}
                  />
                  <video
                    ref={videoBRef}
                    aria-hidden
                    playsInline
                    preload="auto"
                    onLoadedMetadata={() => setVideoTick((t) => t + 1)}
                    className="absolute inset-0 h-full w-full object-cover"
                    style={slotStyle("b")}
                  />
                  {showBlend && currentLaid.clip.transition === "sparkle" && (
                    <>
                      <span className="sparkle-star absolute left-[22%] top-[26%] z-[4] text-2xl text-[var(--accent)]" style={{ opacity: 1 - transK }}>✦</span>
                      <span className="sparkle-star absolute left-[64%] top-[18%] z-[4] text-xl text-white" style={{ opacity: 1 - transK }}>✦</span>
                      <span className="sparkle-star absolute left-[48%] top-[52%] z-[4] text-lg text-[var(--accent)]" style={{ opacity: 1 - transK }}>✦</span>
                    </>
                  )}
                </>
              ) : (
                <>
                  {showBlend && prevLaid && currentLaid.clip.transition === "dip"
                    ? transK < 0.5
                      ? thumbEl(prevLib, { filter: stageFilter, opacity: 1 - transK * 2 }, "prev")
                      : thumbEl(curLib, { filter: stageFilter, opacity: transK * 2 - 1 }, "cur")
                    : showBlend && prevLaid
                      ? (
                        <>
                          {thumbEl(prevLib, { filter: stageFilter }, "prev")}
                          {thumbEl(curLib, {
                            filter: stageFilterVfx,
                            opacity: currentLaid.clip.transition === "slide" ? 1 : transK,
                            transform: currentLaid.clip.transition === "slide"
                              ? `translateX(${(1 - transK) * 100}%)`
                              : currentLaid.clip.transition === "zoom"
                                ? `scale(${0.94 + 0.06 * transK})`
                                : undefined,
                          }, "cur")}
                          {currentLaid.clip.transition === "sparkle" && transK < 1 && (
                            <>
                              <span className="sparkle-star absolute left-[22%] top-[26%] text-2xl text-[var(--accent)]" style={{ opacity: 1 - transK }}>✦</span>
                              <span className="sparkle-star absolute left-[64%] top-[18%] text-xl text-white" style={{ opacity: 1 - transK }}>✦</span>
                              <span className="sparkle-star absolute left-[48%] top-[52%] text-lg text-[var(--accent)]" style={{ opacity: 1 - transK }}>✦</span>
                            </>
                          )}
                        </>
                      )
                      : thumbEl(curLib, { filter: stageFilterVfx, transform: vfxTransform }, "cur")}
                </>
              )}
              </div>
            ) : lastLaid ? (
              <>
                {thumbEl(lastLib, { filter: `${stageFilter} brightness(0.45)` }, "last")}
                <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
                  <p className="text-sm font-medium text-white">The picture has ended — the voiceover is still talking here. Add a clip or stretch one.</p>
                </div>
              </>
            ) : (
              <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
                <p className="text-sm text-white/70">Timeline is empty — add clips from the Media panel.</p>
              </div>
            )}

            {currentLaid && curVfx !== "none" && <VfxOverlay vfx={curVfx} />}
            {showBlend && currentLaid?.clip.transition === "flash" && (
              <div aria-hidden className="pointer-events-none absolute inset-0 z-[5] bg-white" style={{ opacity: Math.sin(transK * Math.PI) * 0.85 }} />
            )}

            {currentLaid && (
              <span className="absolute left-2 top-2 z-10 max-w-[38%] truncate rounded-md bg-black/65 px-2 py-1 text-xs font-semibold text-white">
                Scene {currentLaid.clip.clipIdx}{curLib?.label ? ` · ${curLib.label}` : ""}
                {currentLaid.clip.volume <= 0 ? " · muted" : currentLaid.clip.volume < 1 ? ` · sound ${Math.round(currentLaid.clip.volume * 100)}%` : ""}
                {curVfx !== "none" ? ` · ${VFX_BY_ID.get(curVfx)?.name ?? ""}` : ""}
              </span>
            )}
            {currentLine && (
              <span className="absolute right-2 top-2 z-10 max-w-[30%] truncate rounded-md bg-black/65 px-2 py-1 text-xs text-white">
                Line {currentLine.n} · {fmt(currentLine.startSec)}–{fmt(currentLine.endSec)}
              </span>
            )}
            {state.frame.cropMode === "manual" && (
              <span className="absolute left-1/2 top-2 z-10 max-w-[34%] -translate-x-1/2 truncate rounded-md bg-black/65 px-2 py-1 text-[11px] text-white">
                Manual crop · drag the picture to frame it
              </span>
            )}
            {currentCap && (
              <div className="absolute inset-x-0 bottom-0 z-10 bg-black/72 px-3 py-2 text-center">
                <p dir="rtl" lang="ar" className="text-base font-semibold leading-snug text-white sm:text-lg">{currentCap.ar}</p>
                <p className="text-sm leading-snug text-white/85">{currentCap.en}</p>
              </div>
            )}
          </div>

          {/* The frame bar: ONE professional row directly under the
              screen, laid out as three fixed zones on a 3-column
              grid so nothing can stack or overlap — the aspect-ratio
              dropdown on the left, the play/pause transport centred
              in the middle, and the crop control on the right. Only
              the manual-crop fine sliders get a sub-row, and only
              while manual crop is on. */}
          <div className="border-t border-[var(--border)] bg-[var(--surface2)] px-2 py-1.5">
            <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2">
              {/* Left zone: screen size (aspect ratio) */}
              <div className="flex min-w-0 items-center justify-start">
                <select
                  value={state.frame.ratio}
                  onChange={(e) => patchFrame({ ratio: e.target.value })}
                  aria-label="Video aspect ratio"
                  className="w-[7.5rem] max-w-full min-w-0 shrink rounded-lg bg-[var(--surface)] px-2 py-1.5 text-xs font-semibold text-[var(--text)]"
                >
                  {RATIOS.map((r) => (
                    <option key={r.id} value={r.id}>{r.label} · {r.sub}</option>
                  ))}
                </select>
              </div>
              {/* Centre zone: transport — previous, play/pause, next,
                  time readout and Delete */}
              <div className="flex shrink-0 items-center justify-center gap-1">
                <button
                  aria-label="Previous clip"
                  onClick={() => { const prev = [...laid].reverse().find((l) => l.start < playhead - 0.05); seek(prev ? prev.start : 0); }}
                  className="hidden rounded-lg bg-[var(--surface)] px-2 py-2 text-sm sm:block"
                >⏮</button>
                <button
                  aria-label={playing ? "Pause (Space)" : "Play (Space)"}
                  onClick={togglePlay}
                  className="rounded-lg bg-[var(--accent)] px-3.5 py-2 font-display text-base font-bold text-[var(--accent-ink)]"
                >{playing ? "❚❚" : "▶"}</button>
                <button
                  aria-label="Next clip"
                  onClick={() => { const next = laid.find((l) => l.start > playhead + 0.05); if (next) seek(next.start); }}
                  className="hidden rounded-lg bg-[var(--surface)] px-2 py-2 text-sm sm:block"
                >⏭</button>
                <span className="tnum font-display text-xs font-semibold">{fmtPrecise(playhead)}<span className="hidden text-[var(--dim)] sm:inline"> / {fmt(totalDur)}</span></span>
                <button
                  onClick={deleteSelected}
                  disabled={!selectionLabel}
                  aria-label={selectionLabel ? `Delete ${selectionLabel}` : "Delete selected timeline element"}
                  title={selectionLabel ? `Delete ${selectionLabel} (Delete key)` : "Select a clip, caption, sound or track on the timeline to delete it"}
                  className="rounded-lg bg-[var(--surface)] px-2 py-2 text-sm font-semibold text-[var(--coral)] disabled:opacity-40"
                >
                  🗑<span className="hidden md:inline"> Delete</span>
                </button>
              </div>
              {/* Right zone: crop mode, then the line being spoken */}
              <div className="flex min-w-0 items-center justify-end gap-2 text-xs">
                <div className="flex shrink-0 overflow-hidden rounded-lg border border-[var(--border)]" role="group" aria-label="Crop mode">
                  <button
                    onClick={() => patchFrame({ cropMode: "auto" })}
                    aria-pressed={state.frame.cropMode === "auto"}
                    aria-label="Auto crop"
                    className={`px-2 py-1.5 font-semibold ${state.frame.cropMode === "auto" ? "bg-[var(--accent)] text-[var(--accent-ink)]" : "bg-[var(--surface)]"}`}
                  >
                    Auto
                  </button>
                  <button
                    onClick={() => patchFrame({ cropMode: "manual", cropZoom: state.frame.cropZoom > 1 ? state.frame.cropZoom : 1.4 })}
                    aria-pressed={state.frame.cropMode === "manual"}
                    aria-label="Manual crop"
                    className={`px-2 py-1.5 font-semibold ${state.frame.cropMode === "manual" ? "bg-[var(--accent)] text-[var(--accent-ink)]" : "bg-[var(--surface)]"}`}
                  >
                    Manual
                  </button>
                </div>
                {currentLine && (
                  <span className="hidden min-w-0 max-w-[240px] truncate text-xs text-[var(--dim)] xl:block" title={currentLine.text}>
                    Speaking now: “{currentLine.summary}”
                  </span>
                )}
              </div>
            </div>
            {state.frame.cropMode === "manual" && (
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1.5 text-xs">
                <label className="flex items-center gap-1.5 font-medium">
                  Zoom
                  <input type="range" min={100} max={250} step={5} value={Math.round(state.frame.cropZoom * 100)}
                    onChange={(e) => patchFrame({ cropZoom: Number(e.target.value) / 100 })}
                    aria-label="Crop zoom percent" className="w-16 accent-[#f0a832]" />
                  <span className="tnum text-[var(--dim)]">{Math.round(state.frame.cropZoom * 100)}%</span>
                </label>
                <label className="flex items-center gap-1.5 font-medium">
                  ↔
                  <input type="range" min={0} max={100} step={1} value={state.frame.cropX}
                    onChange={(e) => patchFrame({ cropX: Number(e.target.value) })}
                    aria-label="Crop horizontal focus percent" className="w-12 accent-[#f0a832]" />
                  <span className="tnum text-[var(--dim)]">{state.frame.cropX}%</span>
                </label>
                <label className="flex items-center gap-1.5 font-medium">
                  ↕
                  <input type="range" min={0} max={100} step={1} value={state.frame.cropY}
                    onChange={(e) => patchFrame({ cropY: Number(e.target.value) })}
                    aria-label="Crop vertical focus percent" className="w-12 accent-[#f0a832]" />
                  <span className="tnum text-[var(--dim)]">{state.frame.cropY}%</span>
                </label>
              </div>
            )}
          </div>

        </section>
        </div>

        {/* ===== Timeline: one single timeline spanning the full width
            of the screen, in its own row directly under the stage row —
            it stretches across all three columns, so the side panels
            above it end exactly at its top edge. ===== */}
        <div className="order-2 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-lg lg:col-span-3 lg:row-start-2">
        <section aria-label="Timeline">
          <div className="flex flex-wrap items-center gap-3 px-2 pb-1.5 pt-2">
            <span className="font-display text-sm font-bold">Timeline</span>
            <label className="flex items-center gap-2 text-xs text-[var(--dim)]">
              Zoom
              <input
                type="range" min={5} max={42} step={1} value={zoom}
                aria-label="Timeline zoom"
                onChange={(e) => setZoom(Number(e.target.value))}
                className="w-28 accent-[#f0a832]"
              />
            </label>
            <span className="text-xs text-[var(--dim)]">{driftNote}</span>
          </div>
          <div ref={timelineScrollRef} className="overflow-x-auto">
            <div
              ref={contentRef}
              className="relative"
              style={{ width: Math.max(totalDur * zoom + 24, 320) }}
              onDragOver={onTimelineDragOver}
              onDragLeave={() => setDropT(null)}
              onDrop={onTimelineDrop}
            >
              {/* ruler */}
              <div
                className="relative h-6 cursor-pointer border-b border-[var(--border)]"
                onPointerDown={scrubRuler}
                role="slider"
                aria-label="Playhead position"
                aria-valuemin={0}
                aria-valuemax={Math.round(totalDur)}
                aria-valuenow={Math.round(playhead)}
              >
                {ticks.map((t) => (
                  <span key={t} className="tnum absolute top-0.5 text-[10px] text-[var(--dim)]" style={{ left: t * zoom + 2 }}>
                    {fmt(t)}
                  </span>
                ))}
              </div>
              {/* script lines strip */}
              <div className="relative h-6 border-b border-[var(--border)]" aria-label="Script lines">
                {bundle.lines.map((l, i) => (
                  <button
                    key={l.n}
                    onClick={() => seek(l.startSec)}
                    title={`Line ${l.n}: ${l.summary}`}
                    className={`absolute inset-y-0 overflow-hidden border-r border-[var(--border)] px-1 text-left text-[10px] leading-6 ${i % 2 ? "bg-[var(--surface2)]" : ""} ${currentLine?.n === l.n ? "bg-[var(--accent)] font-bold text-[var(--accent-ink)]" : "text-[var(--dim)]"}`}
                    style={{ left: l.startSec * zoom, width: Math.max((l.endSec - l.startSec) * zoom, 8) }}
                  >
                    L{l.n}
                  </button>
                ))}
              </div>
              {/* video track */}
              <div className="relative h-[68px] border-b border-[var(--border)]">
                {laid.map((l) => {
                  const lib = libByIdx.get(l.clip.clipIdx);
                  const isSel = l.clip.uid === selectedUid;
                  return (
                    <div
                      key={l.clip.uid}
                      role="button"
                      aria-label={`Timeline clip scene ${l.clip.clipIdx}${lib?.label ? `, ${lib.label}` : ""}, starts ${fmt(l.start)}, duration ${l.dur.toFixed(1)} seconds`}
                      aria-pressed={isSel}
                      onPointerDown={(e) => startDrag(e, l.clip.uid, "move")}
                      className={`clip-block absolute inset-y-1 cursor-grab overflow-hidden rounded-md border ${isSel ? "border-[var(--accent)] ring-2 ring-[var(--accent)]" : "border-black/50"}`}
                      style={{ left: l.start * zoom, width: Math.max(l.dur * zoom, 14), touchAction: "none" }}
                    >
                      {lib?.thumbUrl && <img src={lib.thumbUrl} alt="" className="absolute inset-0 h-full w-full object-cover" draggable={false} />}
                      <span className="absolute inset-x-0 bottom-0 truncate bg-black/62 px-1 py-0.5 text-[10px] font-medium text-white">
                        #{l.clip.clipIdx}{lib?.label ? ` ${lib.label}` : ""} · {l.dur.toFixed(1)}s
                      </span>
                      {l.clip.transition !== "none" && l.dur * zoom > 64 && (
                        <span className="absolute left-0.5 top-0.5 rounded bg-black/62 px-1 text-[9px] text-white">
                          {TRANSITIONS.find((t) => t.id === l.clip.transition)?.label} {l.clip.transitionSec.toFixed(1)}s
                        </span>
                      )}
                      {l.clip.volume <= 0 && (
                        <span className="absolute right-3 top-0.5 rounded bg-black/62 px-1 text-[9px] font-semibold text-white">🔇 muted</span>
                      )}
                      {l.clip.volume > 0 && l.clip.volume < 1 && (
                        <span className="tnum absolute right-3 top-0.5 rounded bg-black/62 px-1 text-[9px] text-white">🔉 {Math.round(l.clip.volume * 100)}%</span>
                      )}
                      {l.clip.vfx !== "none" && l.dur * zoom > 64 && (
                        <span className="absolute bottom-4 left-0.5 rounded bg-black/62 px-1 text-[9px] text-white">
                          ✦ {VFX_BY_ID.get(l.clip.vfx)?.name ?? l.clip.vfx}
                        </span>
                      )}
                      <span
                        aria-hidden
                        onPointerDown={(e) => { e.stopPropagation(); startDrag(e, l.clip.uid, "trim-l"); }}
                        className="absolute inset-y-0 left-0 w-2.5 cursor-ew-resize bg-white/25"
                      />
                      <span
                        aria-hidden
                        onPointerDown={(e) => { e.stopPropagation(); startDrag(e, l.clip.uid, "trim-r"); }}
                        className="absolute inset-y-0 right-0 w-2.5 cursor-ew-resize bg-white/25"
                      />
                    </div>
                  );
                })}
                {dragTarget !== null && (
                  <span
                    className="absolute inset-y-0 w-0.5 bg-[var(--accent)]"
                    style={{ left: (laid.filter((l) => l.clip.uid !== selectedUid)[dragTarget]?.start ?? videoDur) * zoom }}
                  />
                )}
              </div>
              {/* voiceover track — tap to select it, Delete removes it
                  from the edit, and the empty block adds it back. */}
              <div className="relative h-9 border-b border-[var(--border)]">
                {state.voiceoverOn ? (
                  <div
                    role="button"
                    aria-pressed={selectedTrack === "voiceover"}
                    aria-label="Voiceover track — tap to select, Delete removes it"
                    onClick={() => { setSelectedTrack("voiceover"); setSelectedUid(null); setSelectedSfxUid(null); setSelectedCapIdx(null); }}
                    className={`absolute inset-y-1 cursor-pointer overflow-hidden rounded-md border border-[var(--sky)] bg-[var(--sky)]/20 ${selectedTrack === "voiceover" ? "ring-2 ring-[var(--accent)]" : ""}`}
                    style={{ left: 0, width: voDur * zoom }}
                  >
                    <span className="flex items-center gap-1 px-1.5 py-1 text-[10px] font-medium">
                      <span className="max-w-[520px] truncate">Voiceover · {bundle.project.voiceoverFile} · {fmt(voDur)} · {Math.round(state.mixer.voiceover * 100)}%</span>
                      <button
                        onClick={(e) => { e.stopPropagation(); update((s) => ({ ...s, voiceoverOn: false })); setSelectedTrack(null); }}
                        aria-label="Remove voiceover track"
                        title="Remove the voiceover track from this edit"
                        className="shrink-0 rounded bg-black/35 px-1.5 py-0.5 text-[10px] font-bold text-white"
                      >
                        ✕ Remove
                      </button>
                    </span>
                  </div>
                ) : (
                  <div
                    className="absolute inset-y-1 flex items-center gap-2 overflow-hidden rounded-md border border-dashed border-[var(--border)] px-1.5"
                    style={{ left: 0, width: Math.max(voDur * zoom, 190) }}
                  >
                    <span className="truncate text-[10px] text-[var(--dim)]">Voiceover track removed</span>
                    <button
                      onClick={() => update((s) => ({ ...s, voiceoverOn: true }))}
                      aria-label="Add voiceover track back"
                      className="shrink-0 rounded bg-[var(--accent)] px-2 py-0.5 text-[10px] font-bold text-[var(--accent-ink)]"
                    >
                      ＋ Add voiceover
                    </button>
                  </div>
                )}
              </div>
              {/* music (sound) track — same select / remove / add-back */}
              <div className="relative h-9 border-b border-[var(--border)]">
                {state.musicOn ? (
                  <div
                    role="button"
                    aria-pressed={selectedTrack === "music"}
                    aria-label="Music track — tap to select, Delete removes it"
                    onClick={() => { setSelectedTrack("music"); setSelectedUid(null); setSelectedSfxUid(null); setSelectedCapIdx(null); }}
                    className={`absolute inset-y-1 cursor-pointer overflow-hidden rounded-md border border-[var(--leaf)] bg-[var(--leaf)]/20 ${selectedTrack === "music" ? "ring-2 ring-[var(--accent)]" : ""}`}
                    style={{ left: 0, width: totalDur * zoom }}
                  >
                    <span className="flex items-center gap-1 px-1.5 py-1 text-[10px] font-medium">
                      <span className="max-w-[520px] truncate">Music · {MUSIC_LABEL[state.musicTrack]} · loops · {Math.round(state.mixer.music * 100)}%</span>
                      <button
                        onClick={(e) => { e.stopPropagation(); update((s) => ({ ...s, musicOn: false })); setSelectedTrack(null); }}
                        aria-label="Remove music track"
                        title="Remove the music track from this edit"
                        className="shrink-0 rounded bg-black/35 px-1.5 py-0.5 text-[10px] font-bold text-white"
                      >
                        ✕ Remove
                      </button>
                    </span>
                  </div>
                ) : (
                  <div
                    className="absolute inset-y-1 flex items-center gap-2 overflow-hidden rounded-md border border-dashed border-[var(--border)] px-1.5"
                    style={{ left: 0, width: Math.max(totalDur * zoom, 190) }}
                  >
                    <span className="truncate text-[10px] text-[var(--dim)]">Music track removed</span>
                    <button
                      onClick={() => update((s) => ({ ...s, musicOn: true }))}
                      aria-label="Add music track back"
                      className="shrink-0 rounded bg-[var(--accent)] px-2 py-0.5 text-[10px] font-bold text-[var(--accent-ink)]"
                    >
                      ＋ Add music
                    </button>
                  </div>
                )}
              </div>
              {/* sound effects track */}
              <div className="relative h-9 border-b border-[var(--border)]" aria-label="Sound effects">
                {sortedCues.map((cue) => {
                  const def = SFX_BY_ID.get(cue.sfxId);
                  if (!def) return null;
                  const isSel = cue.uid === selectedSfxUid;
                  return (
                    <div
                      key={cue.uid}
                      role="button"
                      onPointerDown={(e) => startCueDrag(e, cue)}
                      aria-pressed={isSel}
                      aria-label={`Sound effect ${def.name} at ${fmt(cue.atSec)} — drag to move`}
                      title={`${def.name} · ${fmtPrecise(cue.atSec)} · ${Math.round(cue.volume * 100)}%${cue.joinNext ? " · joined to the next sound" : ""}`}
                      className={`absolute inset-y-1 cursor-grab overflow-hidden rounded-md border px-1 text-left text-[10px] font-medium leading-4 ${isSel ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]" : "border-[var(--coral)] bg-[var(--coral)]/25"}`}
                      style={{ left: cue.atSec * zoom, width: Math.max(def.durationSec * zoom, 16), touchAction: "none" }}
                    >
                      ♪ {def.name}{cue.joinNext ? " ⛓" : ""}
                    </div>
                  );
                })}
                {sortedCues.length === 0 && (
                  <span className="block px-1.5 py-2 text-[10px] text-[var(--dim)]">Sound effects · add from the Sound panel, or drag one here — drag a cue to move it</span>
                )}
              </div>
              {/* captions track: drag a block to re-time it, drag its
                  edges to trim, tap to select it for editing. */}
              <div className="relative h-9" aria-label="Captions">
                {caps.map((c) => {
                  const isSel = selectedCapIdx === c.idx;
                  const isActive = currentCap?.idx === c.idx;
                  return (
                    <div
                      key={c.idx}
                      role="button"
                      onPointerDown={(e) => startCaptionDrag(e, c, "move")}
                      aria-pressed={isSel}
                      aria-label={`Caption ${c.idx + 1}: ${c.en || c.ar}, ${fmt(c.startSec)} to ${fmt(c.endSec)} — drag to move, drag edges to trim`}
                      title={`${c.en} — ${c.ar}`}
                      className={`absolute inset-y-1 cursor-grab overflow-hidden rounded-md border px-1 text-left text-[10px] leading-4 ${isSel ? "border-[var(--accent)] bg-[var(--accent)]/40 ring-1 ring-[var(--accent)]" : isActive ? "border-[var(--accent)] bg-[var(--accent)]/25" : "border-[var(--border)] bg-[var(--surface2)]"}`}
                      style={{ left: c.startSec * zoom, width: Math.max((c.endSec - c.startSec) * zoom, 10), touchAction: "none" }}
                    >
                      <span className="pointer-events-none block truncate">{c.en || c.ar}</span>
                      <span
                        aria-hidden
                        onPointerDown={(e) => { e.stopPropagation(); startCaptionDrag(e, c, "trim-l"); }}
                        className="absolute inset-y-0 left-0 w-2 cursor-ew-resize bg-white/25"
                      />
                      <span
                        aria-hidden
                        onPointerDown={(e) => { e.stopPropagation(); startCaptionDrag(e, c, "trim-r"); }}
                        className="absolute inset-y-0 right-0 w-2 cursor-ew-resize bg-white/25"
                      />
                    </div>
                  );
                })}
                {caps.length === 0 && (
                  <span className="block px-1.5 py-2 text-[10px] text-[var(--dim)]">Captions · none yet — add one in the Captions panel or drop an .srt file on the timeline</span>
                )}
              </div>
              {/* playhead */}
              <span className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-[var(--accent)]" style={{ left: playhead * zoom }}>
                <span className="absolute -left-[5px] top-0 h-3 w-3 rounded-full bg-[var(--accent)]" />
              </span>
              {/* drop indicator while dragging a panel item over the timeline */}
              {dropT !== null && (
                <span className="pointer-events-none absolute inset-y-0 z-20 w-0.5 bg-white" style={{ left: dropT * zoom }}>
                  <span className="tnum absolute left-1 top-0 whitespace-nowrap rounded bg-black/80 px-1 py-0.5 text-[10px] font-semibold text-white">Drop · {fmtPrecise(dropT)}</span>
                </span>
              )}
            </div>
          </div>
          <p className="px-2 pb-2 pt-1.5 text-xs text-[var(--dim)]">
            Drag a clip to reorder it, drag its edges to trim. Drag sounds, effects, transitions and scenes from their panels straight onto the timeline — and drop an .srt file here to load captions. Press Space to play or pause, and Delete (or the 🗑 button) removes whatever is selected — a clip, a caption, a sound, or a whole track. The amber strip on top is the script: each block is one spoken line, timed by word count — keep the picture on the line being spoken.
          </p>
        </section>
        </div>

        {/* ===== Tool panels. On wide screens this aside sits in the
            left column of the stage's row as a positioning shell:
            the panel itself is absolutely placed to fill the row, so
            its bottom edge lands exactly on the stage's bottom edge
            (right above the timeline) and its content scrolls inside
            instead of stretching the row. Below lg it flows normally
            under the timeline. ===== */}
        <aside aria-label="Tools" className="order-3 lg:relative lg:col-start-1 lg:row-start-1">
          <div className="h-full rounded-xl border border-[var(--border)] bg-[var(--surface)] lg:absolute lg:inset-0 lg:overflow-y-auto">
            <div className="flex flex-wrap gap-1 border-b border-[var(--border)] p-2" role="tablist" aria-label="Editor tools">
              {(["media", "sync", "captions", "sound", "effects", "look", "export"] as Panel[]).map((p) => (
                <button
                  key={p}
                  role="tab"
                  aria-selected={panel === p}
                  onClick={() => setPanel(p)}
                  className={`rounded-lg px-2.5 py-1.5 text-sm font-medium capitalize ${panel === p ? "bg-[var(--accent)] text-[var(--accent-ink)]" : "bg-[var(--surface2)]"}`}
                >
                  {p}
                </button>
              ))}
            </div>
            <div className="max-h-[540px] overflow-y-auto p-3">
              {panel === "media" && (
                <div>
                  <div className="mb-2 flex flex-wrap gap-1.5">
                    {bundle.windows.length > 0 && (
                      <button
                        onClick={() => update((s) => ({ ...s, clips: defaultState(bundle).clips }))}
                        className="rounded-lg bg-[var(--surface2)] px-2.5 py-1.5 text-xs font-medium"
                      >
                        Apply corrected plan order
                      </button>
                    )}
                    <button
                      onClick={() => update((s) => ({ ...s, clips: bundle.clips.map((c) => makeClip(c.idx)) }))}
                      className="rounded-lg bg-[var(--surface2)] px-2.5 py-1.5 text-xs font-medium"
                    >
                      All clips in scene order
                    </button>
                    <button
                      onClick={() => update((s) => ({ ...s, clips: [] }))}
                      className="rounded-lg bg-[var(--surface2)] px-2.5 py-1.5 text-xs font-medium text-[var(--coral)]"
                    >
                      Clear timeline
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {bundle.clips.map((c) => (
                      <figure
                        key={c.idx}
                        draggable
                        onDragStart={(e) => startPanelDrag(e, { kind: "clip", clipIdx: c.idx })}
                        title="Drag onto the timeline, or use Add"
                        className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface2)]"
                      >
                        {c.thumbUrl
                          ? <img src={c.thumbUrl} alt={`Scene ${c.idx}${c.label ? `: ${c.label}` : ""}`} className="aspect-[3/2] w-full object-cover" loading="lazy" />
                          : <span className="flex aspect-[3/2] items-center justify-center font-display text-sm font-bold text-[var(--dim)]">Scene {c.idx}</span>}
                        <figcaption className="px-1.5 py-1">
                          <span className="block truncate text-[11px] font-medium" title={c.label ?? ""}>#{c.idx}{c.label ? ` · ${c.label}` : ""}</span>
                          <button
                            onClick={() => { const nc = makeClip(c.idx); update((s) => ({ ...s, clips: [...s.clips, nc] })); setSelectedUid(nc.uid); }}
                            aria-label={`Add scene ${c.idx} to timeline`}
                            className="mt-1 w-full rounded bg-[var(--accent)] px-1 py-1 text-[11px] font-bold text-[var(--accent-ink)]"
                          >
                            Add{usedCount(c.idx) > 0 ? ` · on timeline ×${usedCount(c.idx)}` : ""}
                          </button>
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              )}

              {panel === "sync" && (
                <div className="space-y-3">
                  <p className="text-xs leading-relaxed text-[var(--dim)]">
                    The corrected scene plan, window by window: which scene belongs under each 10 seconds of the voiceover.
                    Windows marked NEW need a second-angle clip that does not exist yet — leave a gap or reuse the same scene there.
                  </p>
                  {bundle.windows.length === 0 && (
                    <p className="rounded-lg bg-[var(--surface2)] p-2 text-xs">
                      No corrected window plan for this video yet. Use the line timings below — they come from the script word-timing method.
                    </p>
                  )}
                  {bundle.windows.length > 0 && (
                    <ol className="space-y-1">
                      {bundle.windows.map((w) => {
                        const active = playhead >= w.startSec && playhead < w.endSec;
                        return (
                          <li key={w.n}>
                            <button
                              onClick={() => seek(w.startSec)}
                              className={`w-full rounded-lg px-2 py-1.5 text-left text-xs ${active ? "bg-[var(--accent)] text-[var(--accent-ink)]" : "bg-[var(--surface2)]"}`}
                            >
                              <span className="tnum font-semibold">{fmt(w.startSec)}–{fmt(w.endSec)}</span>
                              <span className="mx-1.5 rounded bg-black/25 px-1 py-0.5 text-[10px]">{w.lineRef}</span>
                              {w.kind === "existing"
                                ? <span>Clip {w.clipIdx} · {w.desc}</span>
                                : <span><span className="me-1 rounded bg-[var(--coral)] px-1 py-0.5 text-[10px] font-bold text-white">NEW</span>{w.desc}</span>}
                            </button>
                          </li>
                        );
                      })}
                    </ol>
                  )}
                  <h3 className="font-display text-sm font-bold">Script lines</h3>
                  <ol className="space-y-1">
                    {bundle.lines.map((l) => (
                      <li key={l.n}>
                        <button
                          onClick={() => seek(l.startSec)}
                          className={`w-full rounded-lg px-2 py-1.5 text-left text-xs ${currentLine?.n === l.n ? "bg-[var(--accent)] text-[var(--accent-ink)]" : "bg-[var(--surface2)]"}`}
                        >
                          <span className="tnum font-semibold">L{l.n} · {fmt(l.startSec)}–{fmt(l.endSec)}</span>
                          <span className="block truncate" title={l.text}>{l.summary}</span>
                        </button>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {panel === "captions" && (
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm font-medium">
                    <input
                      type="checkbox"
                      checked={state.captionsEnabled}
                      onChange={(e) => update((s) => ({ ...s, captionsEnabled: e.target.checked }))}
                      className="h-5 w-5 accent-[#f0a832]"
                    />
                    Burn bilingual captions into the render
                  </label>
                  <p className="text-xs text-[var(--dim)]">Chapter callouts from your SRT file. Re-time them to the spoken line before exporting — the render burns exactly these times. On the captions track you can drag a block to move it and drag its edges to trim it; tap a block to select it here.</p>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      onClick={addCaptionAtPlayhead}
                      className="rounded-lg bg-[var(--accent)] px-2.5 py-1.5 text-xs font-bold text-[var(--accent-ink)]"
                    >
                      ＋ Add caption at playhead ({fmtPrecise(playhead)})
                    </button>
                    <label className="cursor-pointer rounded-lg bg-[var(--surface2)] px-2.5 py-1.5 text-xs font-semibold">
                      ⤒ Import subtitle file (.srt)
                      <input
                        type="file"
                        accept=".srt,.vtt,text/plain"
                        className="hidden"
                        aria-label="Import subtitle file"
                        onChange={(e) => { const f = e.target.files?.[0]; if (f) void importCaptionFile(f); e.target.value = ""; }}
                      />
                    </label>
                  </div>
                  <p className="text-xs text-[var(--dim)]">You can also drop an .srt file straight onto the timeline. Importing replaces the captions below.</p>
                  {capMsg && <p className="rounded-lg bg-[var(--surface2)] p-2 text-xs">{capMsg}</p>}
                  {caps.map((c) => (
                    <fieldset
                      key={c.idx}
                      onClick={() => setSelectedCapIdx(c.idx)}
                      className={`rounded-lg border p-2 ${selectedCapIdx === c.idx ? "border-[var(--accent)] ring-1 ring-[var(--accent)]" : "border-[var(--border)]"}`}
                    >
                      <legend className="px-1 text-[11px] font-semibold text-[var(--dim)]">Caption {c.idx + 1}</legend>
                      <div className="mb-1.5 flex items-center gap-2 text-xs">
                        <label>Start <input type="number" min={0} step={0.5} value={c.startSec} aria-label={`Caption ${c.idx + 1} start seconds`}
                          onChange={(e) => { const v = Number(e.target.value); update((s) => ({ ...s, captions: effectiveCaptions(bundle, s).map((x) => (x.idx === c.idx ? { ...x, startSec: v } : x)) })); }}
                          className="tnum w-20 rounded bg-[var(--surface2)] px-1.5 py-1" /></label>
                        <label>End <input type="number" min={0} step={0.5} value={c.endSec} aria-label={`Caption ${c.idx + 1} end seconds`}
                          onChange={(e) => { const v = Number(e.target.value); update((s) => ({ ...s, captions: effectiveCaptions(bundle, s).map((x) => (x.idx === c.idx ? { ...x, endSec: v } : x)) })); }}
                          className="tnum w-20 rounded bg-[var(--surface2)] px-1.5 py-1" /></label>
                        <button
                          onClick={() => deleteCaption(c.idx)}
                          aria-label={`Delete caption ${c.idx + 1}`}
                          className="ms-auto rounded bg-[var(--surface2)] px-2 py-1 text-[11px] font-semibold text-[var(--coral)]"
                        >
                          Delete
                        </button>
                      </div>
                      <input dir="rtl" lang="ar" value={c.ar} aria-label={`Caption ${c.idx + 1} Arabic text`}
                        onChange={(e) => { const v = e.target.value; update((s) => ({ ...s, captions: effectiveCaptions(bundle, s).map((x) => (x.idx === c.idx ? { ...x, ar: v } : x)) })); }}
                        className="mb-1.5 w-full rounded bg-[var(--surface2)] px-2 py-1.5 text-sm" />
                      <input value={c.en} aria-label={`Caption ${c.idx + 1} English text`}
                        onChange={(e) => { const v = e.target.value; update((s) => ({ ...s, captions: effectiveCaptions(bundle, s).map((x) => (x.idx === c.idx ? { ...x, en: v } : x)) })); }}
                        className="w-full rounded bg-[var(--surface2)] px-2 py-1.5 text-sm" />
                    </fieldset>
                  ))}
                  <div className="flex gap-1.5">
                    <button
                      onClick={() => update((s) => ({ ...s, captions: null }))}
                      className="rounded-lg bg-[var(--surface2)] px-2.5 py-1.5 text-xs font-medium"
                    >
                      Reset to the SRT file
                    </button>
                    <button
                      onClick={() => downloadText(`${projectKey}-captions-ar-en.srt`, toSrt(caps), "text/plain")}
                      className="rounded-lg bg-[var(--surface2)] px-2.5 py-1.5 text-xs font-medium"
                    >
                      Download .srt
                    </button>
                  </div>
                </div>
              )}

              {panel === "sound" && (
                <div className="space-y-4">
                  <div>
                    <h3 className="font-display text-sm font-bold">Tracks in this edit</h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-[var(--dim)]">
                      Remove a whole track and it stops playing in the preview and is left out of the export — add it back any time. You can also tap a track on the timeline and press Delete.
                    </p>
                    <div className="mt-2 space-y-1.5">
                      <div className="flex items-center gap-2 rounded-lg bg-[var(--surface2)] px-2.5 py-2">
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-xs font-semibold">Voiceover track</span>
                          <span className="block truncate text-[11px] text-[var(--dim)]">{state.voiceoverOn ? bundle.project.voiceoverFile : "Removed from this edit"}</span>
                        </span>
                        {state.voiceoverOn ? (
                          <button
                            onClick={() => update((s) => ({ ...s, voiceoverOn: false }))}
                            aria-label="Remove voiceover track"
                            className="shrink-0 rounded-lg bg-[var(--surface)] px-2.5 py-1.5 text-[11px] font-semibold text-[var(--coral)]"
                          >
                            ✕ Remove
                          </button>
                        ) : (
                          <button
                            onClick={() => update((s) => ({ ...s, voiceoverOn: true }))}
                            aria-label="Add voiceover track back"
                            className="shrink-0 rounded-lg bg-[var(--accent)] px-2.5 py-1.5 text-[11px] font-bold text-[var(--accent-ink)]"
                          >
                            ＋ Add back
                          </button>
                        )}
                      </div>
                      <div className="flex items-center gap-2 rounded-lg bg-[var(--surface2)] px-2.5 py-2">
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-xs font-semibold">Music (sound) track</span>
                          <span className="block truncate text-[11px] text-[var(--dim)]">{state.musicOn ? MUSIC_LABEL[state.musicTrack] : "Removed from this edit"}</span>
                        </span>
                        {state.musicOn ? (
                          <button
                            onClick={() => update((s) => ({ ...s, musicOn: false }))}
                            aria-label="Remove music track"
                            className="shrink-0 rounded-lg bg-[var(--surface)] px-2.5 py-1.5 text-[11px] font-semibold text-[var(--coral)]"
                          >
                            ✕ Remove
                          </button>
                        ) : (
                          <button
                            onClick={() => update((s) => ({ ...s, musicOn: true }))}
                            aria-label="Add music track back"
                            className="shrink-0 rounded-lg bg-[var(--accent)] px-2.5 py-1.5 text-[11px] font-bold text-[var(--accent-ink)]"
                          >
                            ＋ Add back
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                  {([
                    ["voiceover", "Voiceover", "The main track — everything else sits under it."],
                    ["music", "Music", "Looped low underneath."],
                    ["sfx", "Clip sound", "The sound baked into the clips, all together. Each clip also has its own volume in the inspector — 0% mutes that clip completely."],
                  ] as const).map(([key, label, hint]) => (
                    <div key={key}>
                      <label className="flex items-center justify-between text-sm font-medium" htmlFor={`mix-${key}`}>
                        {label} <span className="tnum text-[var(--dim)]">{Math.round(state.mixer[key] * 100)}%</span>
                      </label>
                      <input
                        id={`mix-${key}`} type="range" min={0} max={100} step={1}
                        value={Math.round(state.mixer[key] * 100)}
                        onChange={(e) => { const v = Number(e.target.value) / 100; update((s) => ({ ...s, mixer: { ...s.mixer, [key]: v } })); }}
                        className="w-full accent-[#f0a832]"
                      />
                      <p className="text-xs text-[var(--dim)]">{hint}</p>
                    </div>
                  ))}
                  <div>
                    <span className="text-sm font-medium">Music track</span>
                    <div className="mt-1.5 space-y-1.5">
                      {(Object.keys(MUSIC_LABEL) as ("spring" | "musicbox" | "none")[]).map((t) => (
                        <button
                          key={t}
                          onClick={() => update((s) => ({ ...s, musicTrack: t, musicOn: t === "none" ? s.musicOn : true }))}
                          aria-pressed={state.musicTrack === t}
                          className={`block w-full rounded-lg px-2.5 py-2 text-left text-xs ${state.musicTrack === t ? "bg-[var(--accent)] font-semibold text-[var(--accent-ink)]" : "bg-[var(--surface2)]"}`}
                        >
                          {MUSIC_LABEL[t]}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold">Sound effects library</h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-[var(--dim)]">
                      Original effects made for this series — no samples, nothing to license. Tap ▶ to hear one,
                      then “Add at playhead” drops it on the effects track at {fmtPrecise(playhead)} — or drag it
                      straight onto the timeline where you want it. Cues play in the preview and are written
                      into the export for the render.
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {SFX_LIBRARY.map((def) => (
                        <li
                          key={def.id}
                          draggable
                          onDragStart={(e) => startPanelDrag(e, { kind: "sfx", id: def.id })}
                          title="Drag onto the timeline"
                          className="flex items-center gap-2 rounded-lg bg-[var(--surface2)] px-2 py-1.5"
                        >
                          <button
                            onClick={() => auditionSfx(def.id)}
                            aria-label={auditionId === def.id ? `Stop ${def.name}` : `Play ${def.name}`}
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-sm font-bold text-[var(--accent-ink)]"
                          >
                            {auditionId === def.id ? "❚❚" : "▶"}
                          </button>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-xs font-semibold">{def.name} <span className="tnum font-normal text-[var(--dim)]">· {def.durationSec.toFixed(1)}s</span></span>
                            <span className="block truncate text-[11px] text-[var(--dim)]">{def.desc}</span>
                          </span>
                          <button
                            onClick={() => addSfxCue(def.id)}
                            aria-label={`Add ${def.name} at playhead`}
                            className="shrink-0 rounded-lg bg-[var(--surface)] px-2 py-1.5 text-[11px] font-semibold"
                          >
                            ＋ Add
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold">Effects on this video <span className="tnum text-[var(--dim)]">({sortedCues.length})</span></h3>
                    {sortedCues.length === 0 ? (
                      <p className="mt-1 text-xs text-[var(--dim)]">None yet — park the playhead where a moment needs a sound and add one from the library.</p>
                    ) : (
                      <ul className="mt-2 space-y-1.5">
                        {sortedCues.map((cue) => {
                          const def = SFX_BY_ID.get(cue.sfxId);
                          if (!def) return null;
                          const isSel = cue.uid === selectedSfxUid;
                          return (
                            <li key={cue.uid} className={`rounded-lg border px-2 py-1.5 ${isSel ? "border-[var(--accent)] bg-[var(--surface2)]" : "border-[var(--border)] bg-[var(--surface2)]"}`}>
                              <div className="flex items-center gap-1.5">
                                <button
                                  onClick={() => { setSelectedSfxUid(cue.uid); seek(cue.atSec); }}
                                  aria-label={`Go to ${def.name} at ${fmt(cue.atSec)}`}
                                  className="tnum shrink-0 rounded bg-[var(--surface)] px-1.5 py-1 text-[11px] font-semibold"
                                >
                                  {fmtPrecise(cue.atSec)}
                                </button>
                                <span className="min-w-0 flex-1 truncate text-xs font-semibold">{def.name}</span>
                                <button
                                  onClick={() => auditionSfx(def.id)}
                                  aria-label={`Play ${def.name}`}
                                  className="shrink-0 rounded bg-[var(--surface)] px-2 py-1 text-[11px]"
                                >▶</button>
                                <button
                                  onClick={() => { update((s) => ({ ...s, sfxCues: s.sfxCues.filter((c) => c.uid !== cue.uid) })); if (isSel) setSelectedSfxUid(null); }}
                                  aria-label={`Remove ${def.name} at ${fmt(cue.atSec)}`}
                                  className="shrink-0 rounded bg-[var(--surface)] px-2 py-1 text-[11px] font-semibold text-[var(--coral)]"
                                >✕</button>
                              </div>
                              {isSel && (
                                <div className="mt-2 space-y-2">
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-[11px] text-[var(--dim)]">Move</span>
                                    {[-5, -1, -0.1, 0.1, 1, 5].map((d) => (
                                      <button
                                        key={d}
                                        onClick={() => moveCue(cue.uid, cue.atSec + d)}
                                        aria-label={`Move ${def.name} ${d > 0 ? "later" : "earlier"} by ${Math.abs(d)} seconds`}
                                        className="tnum flex-1 rounded bg-[var(--surface)] px-1 py-1 text-[11px] font-medium"
                                      >
                                        {d > 0 ? `+${d}` : d}
                                      </button>
                                    ))}
                                  </div>
                                  {(() => {
                                    const ni = sortedCues.findIndex((c) => c.uid === cue.uid);
                                    const nextCue = ni >= 0 ? sortedCues[ni + 1] : undefined;
                                    const nextDef = nextCue ? SFX_BY_ID.get(nextCue.sfxId) : undefined;
                                    return nextCue && nextDef ? (
                                      <div className="flex flex-wrap items-center gap-1.5">
                                        <button
                                          onClick={() => setJoinNext(cue, !cue.joinNext)}
                                          aria-pressed={!!cue.joinNext}
                                          aria-label={cue.joinNext ? `Unjoin ${def.name} from the next sound` : `Join ${def.name} back-to-back with the next sound`}
                                          className={`rounded px-2 py-1 text-[11px] font-semibold ${cue.joinNext ? "bg-[var(--accent)] text-[var(--accent-ink)]" : "bg-[var(--surface)]"}`}
                                        >
                                          {cue.joinNext ? "Joined back-to-back" : "Join next sound back-to-back"}
                                        </button>
                                        <span className="text-[11px] text-[var(--dim)]">
                                          next: {nextDef.name} at {fmtPrecise(nextCue.atSec)}{cue.joinNext ? " — it follows when this one moves" : ""}
                                        </span>
                                      </div>
                                    ) : (
                                      <p className="text-[11px] text-[var(--dim)]">This is the last sound on the track — nothing after it to join.</p>
                                    );
                                  })()}
                                  <label className="flex items-center gap-2 text-[11px] font-medium" htmlFor={`cue-vol-${cue.uid}`}>
                                    Volume
                                    <input
                                      id={`cue-vol-${cue.uid}`} type="range" min={0} max={100} step={1}
                                      value={Math.round(cue.volume * 100)}
                                      onChange={(e) => patchSfxCue(cue.uid, { volume: Number(e.target.value) / 100 })}
                                      className="flex-1 accent-[#f0a832]"
                                    />
                                    <span className="tnum text-[var(--dim)]">{Math.round(cue.volume * 100)}%</span>
                                  </label>
                                </div>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                  <p className="rounded-lg bg-[var(--surface2)] p-2 text-xs">The render normalizes the final mix to −16 LUFS with the voiceover on top, per the series montage spec.</p>
                </div>
              )}

              {panel === "effects" && (
                <div className="space-y-4">
                  <div>
                    <h3 className="font-display text-sm font-bold">Visual effects</h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-[var(--dim)]">
                      One effect per clip, played live in the preview and written into the export for the render.
                      Drag an effect straight onto a clip on the timeline, or apply it from here.
                      {selected
                        ? <> Applying to <strong className="text-[var(--text)]">Scene {selected.clipIdx}</strong> — or use “All” to put it on every clip.</>
                        : <> Tap a clip on the timeline first, or use “All” to put an effect on every clip.</>}
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {VFX_LIBRARY.map((def) => {
                        const active = selected?.vfx === def.id;
                        return (
                          <li
                            key={def.id}
                            draggable
                            onDragStart={(e) => startPanelDrag(e, { kind: "vfx", id: def.id })}
                            title="Drag onto a clip on the timeline"
                            className={`rounded-lg border px-2 py-1.5 ${active ? "border-[var(--accent)] bg-[var(--surface2)]" : "border-[var(--border)] bg-[var(--surface2)]"}`}
                          >
                            <div className="flex items-center gap-1.5">
                              <span className="min-w-0 flex-1">
                                <span className="block truncate text-xs font-semibold">{def.name}{active ? " · on this clip" : ""}</span>
                                <span className="block truncate text-[11px] text-[var(--dim)]">{def.desc}</span>
                              </span>
                              <button
                                onClick={() => selected && patchClip(selected.uid, { vfx: def.id })}
                                disabled={!selected}
                                aria-label={`Apply ${def.name} to selected clip`}
                                className="shrink-0 rounded-lg bg-[var(--surface)] px-2 py-1.5 text-[11px] font-semibold disabled:opacity-40"
                              >
                                Apply
                              </button>
                              <button
                                onClick={() => update((s) => ({ ...s, clips: s.clips.map((c) => ({ ...c, vfx: def.id })) }))}
                                disabled={state.clips.length === 0}
                                aria-label={`Apply ${def.name} to all clips`}
                                className="shrink-0 rounded-lg bg-[var(--surface)] px-2 py-1.5 text-[11px] font-semibold disabled:opacity-40"
                              >
                                All
                              </button>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold">Transitions library</h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-[var(--dim)]">
                      A transition runs into a clip from the one before it.
                      {selected
                        ? <> Picking one sets the transition into <strong className="text-[var(--text)]">Scene {selected.clipIdx}</strong>; its length is in the inspector.</>
                        : <> Tap a clip on the timeline to set the transition into it.</>}
                      {" "}You can also drag a transition straight onto the clip it should run into.
                    </p>
                    <div className="mt-2 grid grid-cols-2 gap-1.5">
                      {TRANSITIONS.map((t) => {
                        const active = selected?.transition === t.id;
                        return (
                          <button
                            key={t.id}
                            draggable
                            onDragStart={(e) => startPanelDrag(e, { kind: "transition", id: t.id })}
                            onClick={() => selected && patchClip(selected.uid, { transition: t.id, transitionSec: selected.transitionSec > 0 ? selected.transitionSec : 0.5 })}
                            disabled={!selected}
                            aria-pressed={active}
                            aria-label={`Set transition into selected clip to ${t.label}`}
                            className={`rounded-lg border px-2 py-1.5 text-left disabled:opacity-40 ${active ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]" : "border-[var(--border)] bg-[var(--surface2)]"}`}
                          >
                            <span className="block text-xs font-semibold">{t.label}</span>
                            <span className={`block text-[10px] leading-tight ${active ? "text-[var(--accent-ink)]/80" : "text-[var(--dim)]"}`}>{t.desc}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {panel === "look" && (
                <div className="space-y-4">
                  <p className="text-xs text-[var(--dim)]">One warm, glowing grade across the whole video, so clips from different batches read as one shoot. A clip can override this in the inspector.</p>
                  {([
                    ["brightness", "Brightness", 50, 160],
                    ["saturation", "Saturation", 0, 200],
                    ["warmth", "Warmth", -50, 50],
                  ] as const).map(([key, label, min, max]) => (
                    <div key={key}>
                      <label className="flex items-center justify-between text-sm font-medium" htmlFor={`grade-${key}`}>
                        {label} <span className="tnum text-[var(--dim)]">{key === "warmth" ? state.seriesColor.warmth : Math.round(state.seriesColor[key] * 100)}</span>
                      </label>
                      <input
                        id={`grade-${key}`} type="range" min={min} max={max} step={1}
                        value={key === "warmth" ? state.seriesColor.warmth : Math.round(state.seriesColor[key] * 100)}
                        onChange={(e) => { const raw = Number(e.target.value); update((s) => ({ ...s, seriesColor: { ...s.seriesColor, [key]: key === "warmth" ? raw : raw / 100 } })); }}
                        className="w-full accent-[#f0a832]"
                      />
                    </div>
                  ))}
                  <div className="flex flex-wrap gap-1.5">
                    <button onClick={() => update((s) => ({ ...s, seriesColor: { ...SERIES_COLOR } }))} className="rounded-lg bg-[var(--surface2)] px-2.5 py-1.5 text-xs font-medium">Series warm preset</button>
                    <button onClick={() => update((s) => ({ ...s, seriesColor: { brightness: 1, saturation: 1, warmth: 0 } }))} className="rounded-lg bg-[var(--surface2)] px-2.5 py-1.5 text-xs font-medium">Neutral</button>
                    <button onClick={() => update((s) => ({ ...s, seriesColor: { brightness: 1.08, saturation: 1.32, warmth: 14 } }))} className="rounded-lg bg-[var(--surface2)] px-2.5 py-1.5 text-xs font-medium">Vivid</button>
                  </div>
                </div>
              )}

              {panel === "export" && (
                <div className="space-y-3">
                  <dl className="space-y-1 text-sm">
                    <div className="flex justify-between"><dt className="text-[var(--dim)]">Clips on timeline</dt><dd className="tnum font-semibold">{state.clips.length}</dd></div>
                    <div className="flex justify-between"><dt className="text-[var(--dim)]">Sound effects placed</dt><dd className="tnum font-semibold">{state.sfxCues.length}</dd></div>
                    <div className="flex justify-between"><dt className="text-[var(--dim)]">Clips with a visual effect</dt><dd className="tnum font-semibold">{state.clips.filter((c) => c.vfx !== "none").length}</dd></div>
                    <div className="flex justify-between"><dt className="text-[var(--dim)]">Clips muted</dt><dd className="tnum font-semibold">{state.clips.filter((c) => c.volume <= 0).length}</dd></div>
                    <div className="flex justify-between"><dt className="text-[var(--dim)]">Picture length</dt><dd className="tnum font-semibold">{fmt(videoDur)}</dd></div>
                    <div className="flex justify-between"><dt className="text-[var(--dim)]">Voiceover length</dt><dd className="tnum font-semibold">{fmt(voDur)}</dd></div>
                    <div className="flex justify-between"><dt className="text-[var(--dim)]">Frame</dt><dd className="tnum font-semibold">{frameRatio.label} · {frameRatio.sub} · crop {state.frame.cropMode}{state.frame.cropMode === "manual" ? ` ${Math.round(state.frame.cropZoom * 100)}%` : ""}</dd></div>
                    <div className="flex justify-between"><dt className="text-[var(--dim)]">Captions on track</dt><dd className="tnum font-semibold">{caps.length}</dd></div>
                    <div className="flex justify-between"><dt className="text-[var(--dim)]">Voiceover track</dt><dd className="font-semibold">{state.voiceoverOn ? "In the edit" : "Removed"}</dd></div>
                    <div className="flex justify-between"><dt className="text-[var(--dim)]">Music track</dt><dd className="font-semibold">{state.musicOn && state.musicTrack !== "none" ? "In the edit" : "Removed"}</dd></div>
                    <div className="flex justify-between"><dt className="text-[var(--dim)]">Export quality</dt><dd className="tnum font-semibold">{QUALITY_LABEL[state.exportSettings.quality]}</dd></div>
                  </dl>
                  <p className="rounded-lg bg-[var(--surface2)] p-2 text-xs">{driftNote}</p>
                  <div className="space-y-2.5 rounded-lg border border-[var(--border)] p-2.5">
                    <h3 className="font-display text-sm font-bold">Export settings</h3>
                    <label className="block text-xs font-medium">
                      Quality
                      <select
                        value={state.exportSettings.quality}
                        onChange={(e) => patchExport({ quality: e.target.value as ExportQuality })}
                        aria-label="Export quality"
                        className="mt-1 w-full rounded-lg bg-[var(--surface2)] px-2 py-2 text-sm"
                      >
                        {(Object.keys(QUALITY_H) as ExportQuality[]).map((q) => {
                          const d = targetDims(frameRatio, q);
                          return <option key={q} value={q}>{QUALITY_LABEL[q]} · {d.w}×{d.h}</option>;
                        })}
                      </select>
                    </label>
                    <p className="text-[11px] leading-relaxed text-[var(--dim)]">
                      {(() => {
                        const td = targetDims(frameRatio, state.exportSettings.quality);
                        const cs = croppedSourceDims(frameRatio);
                        return td.w > cs.w || td.h > cs.h
                          ? `Under the ${frameRatio.label} frame the source is ${cs.w}×${cs.h}, so the render really upscales it to ${td.w}×${td.h} (lanczos scale in the plan) — a true ${QUALITY_LABEL[state.exportSettings.quality]} file, with no detail invented.`
                          : `The render scales the ${cs.w}×${cs.h} cropped source to ${td.w}×${td.h}.`;
                      })()}
                    </p>
                    <label className="block text-xs font-medium">
                      Video name
                      <input
                        value={state.exportSettings.videoName}
                        maxLength={120}
                        onChange={(e) => patchExport({ videoName: e.target.value })}
                        aria-label="Video name"
                        className="mt-1 w-full rounded bg-[var(--surface2)] px-2 py-1.5 text-sm"
                      />
                      <span className="mt-0.5 block text-[11px] font-normal text-[var(--dim)]">Saved as {fileSlug(state.exportSettings.videoName)}.mp4</span>
                    </label>
                    <div>
                      <span className="block text-xs font-medium">Save to — folder on this computer</span>
                      <div className="mt-1 flex items-center gap-1.5">
                        <input
                          value={state.exportSettings.saveDir}
                          maxLength={300}
                          onChange={(e) => patchExport({ saveDir: e.target.value })}
                          aria-label="Save location folder"
                          className="min-w-0 flex-1 rounded bg-[var(--surface2)] px-2 py-1.5 text-sm"
                        />
                        <button
                          type="button"
                          onClick={() => { void chooseSaveDir(); }}
                          aria-label="Choose the save folder"
                          title="Choose the save folder"
                          className="shrink-0 rounded-lg bg-[var(--surface2)] px-2.5 py-1.5 text-sm"
                        >
                          📁
                        </button>
                      </div>
                      {dirMsg && <p className="mt-1 text-[11px] leading-relaxed text-[var(--dim)]">{dirMsg}</p>}
                    </div>
                    <div>
                      <input
                        ref={thumbFileRef}
                        type="file"
                        accept="image/*"
                        aria-label="Import a thumbnail image from this device"
                        className="hidden"
                        onChange={(e) => { const f = e.target.files?.[0]; if (f) importThumbnail(f); e.target.value = ""; }}
                      />
                      {state.exportSettings.thumbnailDataUrl ? (
                        <div className="space-y-1.5">
                          <img
                            src={state.exportSettings.thumbnailDataUrl}
                            alt="Imported video thumbnail"
                            className="w-full rounded-lg border border-[var(--border)] object-cover"
                          />
                          <p className="truncate text-[11px] text-[var(--dim)]" title={state.exportSettings.thumbnailName ?? ""}>
                            🖼️ {state.exportSettings.thumbnailName ?? "Imported image"}
                          </p>
                          <div className="flex gap-1.5">
                            <button
                              onClick={() => thumbFileRef.current?.click()}
                              aria-label="Replace the thumbnail with another image from this device"
                              className="flex-1 rounded-lg bg-[var(--surface2)] px-2.5 py-2 text-xs font-semibold"
                            >
                              Replace image
                            </button>
                            <button
                              onClick={() => { patchExport({ thumbnailName: null, thumbnailDataUrl: null }); setThumbMsg("Thumbnail image removed."); }}
                              aria-label="Remove the imported thumbnail image"
                              className="flex-1 rounded-lg bg-[var(--surface2)] px-2.5 py-2 text-xs font-semibold"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          onClick={() => thumbFileRef.current?.click()}
                          aria-label="Import a thumbnail image from this device"
                          className="w-full rounded-lg bg-[var(--surface2)] px-3 py-2 text-xs font-semibold"
                        >
                          🖼️ Thumbnail: import an image from this device
                        </button>
                      )}
                      <p className="mt-1 text-[11px] leading-relaxed text-[var(--dim)]">
                        The thumbnail is your own image picked from this device — never a frame taken from the video. It saves with the project and travels inside the export, and Astro writes it next to the rendered video.
                      </p>
                      {thumbMsg && <p className="mt-1 rounded-lg bg-[var(--surface2)] p-2 text-[11px]">{thumbMsg}</p>}
                    </div>
                  </div>
                  <button
                    onClick={() => exportMut.mutate({ key: projectKey, edlJson: JSON.stringify(buildEdl(bundle, state), null, 1), ffmpegCmd: buildFfmpegPlan(bundle, state) })}
                    disabled={exportMut.isPending || state.clips.length === 0}
                    className="w-full rounded-lg bg-[var(--accent)] px-3 py-2.5 font-display text-sm font-bold text-[var(--accent-ink)] disabled:opacity-50"
                  >
                    {exportMut.isPending ? "Saving export…" : "Save export for Astro"}
                  </button>
                  <div className="flex gap-1.5">
                    <button
                      onClick={() => downloadText(`astro-cat-${projectKey}-edl.json`, JSON.stringify(buildEdl(bundle, state), null, 1), "application/json")}
                      className="flex-1 rounded-lg bg-[var(--surface2)] px-2.5 py-2 text-xs font-medium"
                    >
                      Download EDL (.json)
                    </button>
                    <button
                      onClick={() => { void navigator.clipboard?.writeText(buildFfmpegPlan(bundle, state)).then(() => setExportMsg("Render plan copied."), () => setExportMsg("Copy failed — use Download EDL instead.")); }}
                      className="flex-1 rounded-lg bg-[var(--surface2)] px-2.5 py-2 text-xs font-medium"
                    >
                      Copy render plan
                    </button>
                  </div>
                  {exportMsg && <p className="text-xs text-[var(--dim)]">{exportMsg}</p>}
                  <div>
                    <h3 className="mb-1 font-display text-sm font-bold">Previous exports</h3>
                    {exportsQ.data && exportsQ.data.exports.length > 0 ? (
                      <ul className="space-y-1">
                        {exportsQ.data.exports.map((x) => (
                          <li key={x.id} className="rounded-lg bg-[var(--surface2)] px-2 py-1.5 text-xs">
                            Export #{x.id} · {new Date(x.createdAt).toLocaleString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-xs text-[var(--dim)]">No exports yet for this video.</p>
                    )}
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--dim)]">
                    Astro Cat never renders on its own. An export is an edit list plus an ffmpeg plan — Astro renders the video only after you approve that export in chat.
                  </p>
                </div>
              )}
            </div>
          </div>
        </aside>

        {/* ===== Inspector: same shell treatment as the tools panel —
            on wide screens it fills the right column of the stage's
            row and ends exactly at the stage's bottom edge, scrolling
            internally; below lg it flows under the tools panel. ===== */}
        <aside aria-label="Clip inspector" className="order-4 lg:relative lg:col-start-3 lg:row-start-1">
          <div className="h-full rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 lg:absolute lg:inset-0 lg:overflow-y-auto">
            {selected && selectedLaid ? (
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  {libByIdx.get(selected.clipIdx)?.thumbUrl && (
                    <img src={libByIdx.get(selected.clipIdx)?.thumbUrl ?? ""} alt="" className="h-12 w-[72px] rounded-md object-cover" />
                  )}
                  <div className="min-w-0">
                    <h2 className="font-display text-sm font-bold">Scene {selected.clipIdx}</h2>
                    <p className="truncate text-xs text-[var(--dim)]" title={libByIdx.get(selected.clipIdx)?.label ?? ""}>
                      {libByIdx.get(selected.clipIdx)?.label ?? "—"}
                    </p>
                    <p className="tnum text-xs text-[var(--dim)]">
                      On timeline {fmt(selectedLaid.start)}–{fmt(selectedLaid.start + selectedLaid.dur)}
                      {(() => { const l = lineAt(bundle.lines, selectedLaid.start); return l ? ` · spoken line ${l.n}` : ""; })()}
                    </p>
                  </div>
                </div>

                <div>
                  <label className="flex justify-between text-xs font-medium" htmlFor="insp-in">
                    Trim in <span className="tnum text-[var(--dim)]">{selected.inSec.toFixed(1)}s</span>
                  </label>
                  <input id="insp-in" type="range" min={0} max={9.9} step={0.1} value={selected.inSec}
                    onChange={(e) => patchClip(selected.uid, { inSec: Math.min(Number(e.target.value), selected.outSec - 0.2) })}
                    className="w-full accent-[#f0a832]" />
                  <label className="flex justify-between text-xs font-medium" htmlFor="insp-out">
                    Trim out <span className="tnum text-[var(--dim)]">{selected.outSec.toFixed(1)}s</span>
                  </label>
                  <input id="insp-out" type="range" min={0.1} max={10} step={0.1} value={selected.outSec}
                    onChange={(e) => patchClip(selected.uid, { outSec: Math.max(Number(e.target.value), selected.inSec + 0.2) })}
                    className="w-full accent-[#f0a832]" />
                </div>

                <div>
                  <span className="text-xs font-medium">Speed</span>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {[0.5, 0.75, 1, 1.25, 1.5, 2].map((v) => (
                      <button key={v} onClick={() => patchClip(selected.uid, { speed: v })} aria-pressed={selected.speed === v}
                        className={`tnum rounded-lg px-2 py-1.5 text-xs font-medium ${selected.speed === v ? "bg-[var(--accent)] text-[var(--accent-ink)]" : "bg-[var(--surface2)]"}`}>
                        {v}×
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="flex justify-between text-xs font-medium" htmlFor="insp-volume">
                    Clip sound volume <span className="tnum text-[var(--dim)]">{selected.volume <= 0 ? "muted" : `${Math.round(selected.volume * 100)}%`}</span>
                  </label>
                  <input id="insp-volume" type="range" min={0} max={100} step={1} value={Math.round(selected.volume * 100)}
                    onChange={(e) => patchClip(selected.uid, { volume: Number(e.target.value) / 100 })}
                    className="w-full accent-[#f0a832]" aria-label="Clip sound volume percent" />
                  <div className="mt-1 flex flex-wrap gap-1">
                    {([["Mute", 0], ["25%", 0.25], ["50%", 0.5], ["Full", 1]] as const).map(([label, v]) => (
                      <button key={label} onClick={() => patchClip(selected.uid, { volume: v })} aria-pressed={selected.volume === v}
                        className={`tnum rounded-lg px-2 py-1.5 text-xs font-medium ${selected.volume === v ? "bg-[var(--accent)] text-[var(--accent-ink)]" : "bg-[var(--surface2)]"}`}>
                        {label}
                      </button>
                    ))}
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-[var(--dim)]">
                    Only this clip's own sound — turn it down, or mute it completely, so it never clashes with the voiceover. The Sound panel's “Clip sound” slider sets the level for all clips together.
                  </p>
                </div>

                <div className="flex items-end gap-2">
                  <label className="flex-1 text-xs font-medium">
                    Transition at clip start
                    <select
                      value={selected.transition}
                      onChange={(e) => patchClip(selected.uid, { transition: e.target.value as TransitionType })}
                      className="mt-1 w-full rounded-lg bg-[var(--surface2)] px-2 py-2 text-sm"
                      aria-label="Transition type"
                    >
                      {TRANSITIONS.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
                    </select>
                  </label>
                  <label className="w-24 text-xs font-medium">
                    Length <span className="tnum text-[var(--dim)]">{selected.transitionSec.toFixed(1)}s</span>
                    <input type="range" min={0} max={2} step={0.1} value={selected.transitionSec}
                      onChange={(e) => patchClip(selected.uid, { transitionSec: Number(e.target.value) })}
                      className="w-full accent-[#f0a832]" aria-label="Transition length seconds" />
                  </label>
                </div>

                <div>
                  <label className="block text-xs font-medium">
                    Visual effect
                    <select
                      value={selected.vfx}
                      onChange={(e) => patchClip(selected.uid, { vfx: e.target.value as VfxId })}
                      className="mt-1 w-full rounded-lg bg-[var(--surface2)] px-2 py-2 text-sm"
                      aria-label="Visual effect"
                    >
                      {VFX_LIBRARY.map((v) => <option key={v.id} value={v.id}>{v.name}</option>)}
                    </select>
                  </label>
                  <p className="mt-1 text-[11px] text-[var(--dim)]">More effects and one-tap apply-to-all live in the Effects panel.</p>
                </div>

                <div>
                  <label className="flex items-center gap-2 text-xs font-medium">
                    <input type="checkbox" checked={selected.color === null}
                      onChange={(e) => patchClip(selected.uid, { color: e.target.checked ? null : { ...(state.seriesColor) } })}
                      className="h-4 w-4 accent-[#f0a832]" />
                    Use the series look for this clip
                  </label>
                  {selected.color && (
                    <div className="mt-2 space-y-2">
                      {(["brightness", "saturation", "warmth"] as const).map((k) => {
                        const col = selected.color;
                        if (!col) return null;
                        return (
                          <label key={k} className="flex items-center gap-2 text-xs capitalize">
                            <span className="w-20">{k}</span>
                            <input type="range" min={k === "warmth" ? -50 : k === "brightness" ? 50 : 0} max={k === "warmth" ? 50 : k === "brightness" ? 160 : 200} step={1}
                              value={k === "warmth" ? col.warmth : Math.round(col[k] * 100)}
                              onChange={(e) => { const raw = Number(e.target.value); patchClip(selected.uid, { color: { ...col, [k]: k === "warmth" ? raw : raw / 100 } }); }}
                              className="flex-1 accent-[#f0a832]" aria-label={`Clip ${k}`} />
                            <span className="tnum w-8 text-right text-[var(--dim)]">{k === "warmth" ? col.warmth : Math.round(col[k] * 100)}</span>
                          </label>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-3">
                  <button onClick={splitAtPlayhead} className="rounded-lg bg-[var(--surface2)] px-2.5 py-2 text-xs font-medium">✂ Split at playhead</button>
                  <button
                    onClick={() => { const copy: TClip = { ...selected, uid: nextUid() }; update((s) => { const arr = [...s.clips]; const i = arr.findIndex((c) => c.uid === selected.uid); if (i >= 0) arr.splice(i + 1, 0, copy); return { ...s, clips: arr }; }); setSelectedUid(copy.uid); }}
                    className="rounded-lg bg-[var(--surface2)] px-2.5 py-2 text-xs font-medium"
                  >
                    Duplicate
                  </button>
                  <button
                    onClick={() => update((s) => { const arr = [...s.clips]; const i = arr.findIndex((c) => c.uid === selected.uid); if (i > 0) { const [it] = arr.splice(i, 1); if (it) arr.splice(i - 1, 0, it); } return { ...s, clips: arr }; })}
                    aria-label="Move clip left" className="rounded-lg bg-[var(--surface2)] px-2.5 py-2 text-xs font-medium"
                  >◀ Move</button>
                  <button
                    onClick={() => update((s) => { const arr = [...s.clips]; const i = arr.findIndex((c) => c.uid === selected.uid); if (i >= 0 && i < arr.length - 1) { const [it] = arr.splice(i, 1); if (it) arr.splice(i + 1, 0, it); } return { ...s, clips: arr }; })}
                    aria-label="Move clip right" className="rounded-lg bg-[var(--surface2)] px-2.5 py-2 text-xs font-medium"
                  >Move ▶</button>
                  <button
                    onClick={() => { update((s) => ({ ...s, clips: s.clips.filter((c) => c.uid !== selected.uid) })); setSelectedUid(null); }}
                    className="rounded-lg bg-[var(--surface2)] px-2.5 py-2 text-xs font-medium text-[var(--coral)]"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-sm text-[var(--dim)]">
                Tap a clip on the timeline to trim it, change its speed, turn its sound down or mute it, pick the transition into it, add a visual effect, or give it its own color grade.
              </p>
            )}
          </div>
        </aside>
      </div>

      <footer className="px-4 pb-5 text-center text-xs text-[var(--dim)]">
        Astro Cat is the edit bench for Inside The Body — you edit, Astro renders, and only after your OK.
      </footer>
    </div>
  );
}

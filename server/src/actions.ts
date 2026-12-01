// Actions for Astro Cat, a CapCut-style editor for the Inside The Body
// YouTube series. The library is the user's real production material
// (seeded once from their scripts, corrected scene plans and SRT files).
// Editing state is saved per project; Export stores an edit decision list
// (EDL) plus an ffmpeg render plan that Astro renders later, only after
// the user's explicit approval — the editor never assembles video itself.

import { defineAction, z, type ActionsModule, type Ctx } from "@hatch/space-sdk";
import { asc, desc, eq } from "drizzle-orm";
import type { BatchItem } from "drizzle-orm/batch";
import { Privileged } from "@space/privileged";
import * as schema from "./schema";
import { SEED_PROJECTS } from "./seed-data";

const projectKey = z.enum(["garlic", "ginger", "strawberry", "broccoli"]);

const colorState = z.object({
  brightness: z.number().min(0.5).max(1.6),
  saturation: z.number().min(0).max(2),
  warmth: z.number().min(-50).max(50),
});

const clipState = z.object({
  uid: z.string().min(1).max(80),
  clipIdx: z.number().int().min(1).max(200),
  inSec: z.number().min(0).max(10),
  outSec: z.number().min(0.1).max(10),
  speed: z.number().min(0.25).max(4),
  transition: z.enum(["none", "fade", "dip", "slide", "zoom", "sparkle", "wipe", "spin", "blur", "flash"]),
  transitionSec: z.number().min(0).max(2),
  color: colorState.nullable(),
  // Per-clip sound volume (0 = fully muted) and visual effect. Optional
  // so states saved before these existed still load and save cleanly.
  volume: z.number().min(0).max(1).optional(),
  vfx: z
    .enum(["none", "glow", "sparkle", "bubbles", "hearts", "rays", "punch", "shake", "dreamy", "vignette"])
    .optional(),
});

const captionState = z.object({
  idx: z.number().int().min(0).max(500),
  startSec: z.number().min(0).max(3600),
  endSec: z.number().min(0).max(3600),
  ar: z.string().max(300),
  en: z.string().max(300),
});

const sfxCueState = z.object({
  uid: z.string().min(1).max(80),
  sfxId: z.string().min(1).max(40),
  atSec: z.number().min(0).max(3600),
  volume: z.number().min(0).max(1),
  // "Join with next cue" glue: the next cue sits back-to-back after
  // this one and follows it when it moves. Optional for old states.
  joinNext: z.boolean().optional(),
});

const editorState = z.object({
  clips: z.array(clipState).max(300),
  mixer: z.object({
    voiceover: z.number().min(0).max(1),
    music: z.number().min(0).max(1),
    sfx: z.number().min(0).max(1),
  }),
  seriesColor: colorState,
  captionsEnabled: z.boolean(),
  captions: z.array(captionState).max(500).nullable(),
  musicTrack: z.enum(["spring", "musicbox", "none"]),
  // Whole-track switches: the voiceover track and the music (sound)
  // track can each be removed from the edit and added back. Optional
  // so states saved before these existed still load and save cleanly.
  voiceoverOn: z.boolean().optional(),
  musicOn: z.boolean().optional(),
  // Export settings: delivery quality (up to 4K, with a real upscale
  // step in the render plan when the target passes the source), the
  // output video's name, the folder it is saved to on the computer,
  // and the marked thumbnail frame. Optional for old states.
  exportSettings: z
    .object({
      quality: z.enum(["720p", "1080p", "1440p", "2160p"]),
      videoName: z.string().max(120),
      saveDir: z.string().max(300),
      thumbnailSec: z.number().min(0).max(3600).nullable(),
      // The video's thumbnail is an image the user imports from their
      // device (never a frame taken from the video): its file name and
      // a downscaled JPEG data URL of it. Optional so states saved
      // before the import existed still load and save cleanly.
      thumbnailName: z.string().max(300).nullable().optional(),
      thumbnailDataUrl: z.string().max(8_000_000).nullable().optional(),
    })
    .optional(),
  // Sound-effect library cues placed on the timeline. Optional so states
  // saved before the library existed still load and save cleanly.
  sfxCues: z.array(sfxCueState).max(300).optional(),
  // Preview frame: the aspect ratio chosen on the bar under the stage
  // plus its crop (auto = centred, manual = zoom + focal point).
  // Optional so states saved before the frame bar existed still load.
  frame: z
    .object({
      ratio: z.string().min(1).max(12),
      cropMode: z.enum(["auto", "manual"]),
      cropZoom: z.number().min(1).max(3),
      cropX: z.number().min(0).max(100),
      cropY: z.number().min(0).max(100),
    })
    .optional(),
});

const projectSummary = z.object({
  key: z.string(),
  title: z.string(),
  character: z.string(),
  clipCount: z.number(),
  voiceoverFile: z.string(),
  voiceoverDuration: z.number(),
  planSource: z.string(),
  hasSavedState: z.boolean(),
  stateUpdatedAt: z.string().nullable(),
  exportCount: z.number(),
});

const bundleResponse = z.object({
  project: z.object({
    key: z.string(),
    title: z.string(),
    character: z.string(),
    clipCount: z.number(),
    voiceoverFile: z.string(),
    voiceoverDuration: z.number(),
    planSource: z.string(),
  }),
  clips: z.array(
    z.object({
      idx: z.number(),
      label: z.string().nullable(),
      durationSec: z.number(),
      thumbUrl: z.string().nullable(),
    }),
  ),
  lines: z.array(
    z.object({
      n: z.number(), startSec: z.number(), endSec: z.number(),
      words: z.number(), summary: z.string(), text: z.string(),
    }),
  ),
  windows: z.array(
    z.object({
      n: z.number(), startSec: z.number(), endSec: z.number(), lineRef: z.string(),
      kind: z.enum(["existing", "new"]), clipIdx: z.number().nullable(), desc: z.string(),
    }),
  ),
  captions: z.array(
    z.object({
      idx: z.number(), startSec: z.number(), endSec: z.number(), ar: z.string(), en: z.string(),
    }),
  ),
  reels: z.array(
    z.object({
      file: z.string(),
      url: z.string().nullable(),
    }),
  ),
  savedState: z.unknown().nullable(),
  stateUpdatedAt: z.string().nullable(),
});

// The source reel file(s) each project's clips live in, mirroring the
// client's clipSource() map. seedPreviews stores the downscaled preview
// encode of each of these as a blob so the preview stage can play the
// real clips.
const REEL_FILES: Record<string, string[]> = {
  garlic: [
    "garry-garlic-scenes-combined.mp4",
    ...[2, 3, 4, 5, 6, 7, 8].map((m) => `garry-garlic-scenes-minute${m}.mp4`),
    "garry-garlic-scenes-final30s.mp4",
  ],
  ginger: [
    ...[1, 2, 3, 4, 5, 6, 7, 8].map((m) => `ginny-ginger-scenes-minute${m}.mp4`),
    "ginny-ginger-scenes-final53s.mp4",
  ],
  strawberry: [
    ...[1, 2, 3, 4, 5, 6, 7, 8].map((m) => `strawby-strawberry-scenes-minute${m}.mp4`),
    "strawby-strawberry-scenes-final38s.mp4",
  ],
  broccoli: [1, 2, 3, 4, 5, 6].map((m) => `broccy-broccoli-scenes-minute${m}.mp4`),
};

type Bundle = z.infer<typeof bundleResponse>;

async function loadProjectBundle(ctx: Ctx, key: string): Promise<Bundle | null> {
  const db = ctx.db<typeof schema>();
  const [project] = await db.select().from(schema.projects).where(eq(schema.projects.key, key));
  if (!project) return null;
  const [clipRows, lineRows, windowRows, captionRows, stateRows, reelRows] = await Promise.all([
    db.select().from(schema.clips).where(eq(schema.clips.projectKey, key)).orderBy(asc(schema.clips.idx)),
    db.select().from(schema.scriptLines).where(eq(schema.scriptLines.projectKey, key)).orderBy(asc(schema.scriptLines.n)),
    db.select().from(schema.windows).where(eq(schema.windows.projectKey, key)).orderBy(asc(schema.windows.n)),
    db.select().from(schema.captions).where(eq(schema.captions.projectKey, key)).orderBy(asc(schema.captions.idx)),
    db.select().from(schema.projectState).where(eq(schema.projectState.projectKey, key)),
    db.select().from(schema.reels).where(eq(schema.reels.projectKey, key)),
  ]);
  const clips = await Promise.all(
    clipRows.map(async (c) => ({
      idx: c.idx,
      label: c.label,
      durationSec: c.durationSec,
      thumbUrl: c.thumbKey ? await ctx.blobs.getUrl(c.thumbKey) : null,
    })),
  );
  const stateRow = stateRows[0];
  return {
    project: {
      key: project.key,
      title: project.title,
      character: project.character,
      clipCount: project.clipCount,
      voiceoverFile: project.voiceoverFile,
      voiceoverDuration: project.voiceoverDuration,
      planSource: project.planSource,
    },
    clips,
    lines: lineRows.map((l) => ({
      n: l.n, startSec: l.startSec, endSec: l.endSec, words: l.words, summary: l.summary, text: l.text,
    })),
    windows: windowRows.map((w) => ({
      n: w.n, startSec: w.startSec, endSec: w.endSec, lineRef: w.lineRef,
      kind: w.kind, clipIdx: w.clipIdx, desc: w.desc,
    })),
    captions: captionRows.map((c) => ({
      idx: c.idx, startSec: c.startSec, endSec: c.endSec, ar: c.ar, en: c.en,
    })),
    reels: await Promise.all(
      (REEL_FILES[key] ?? []).map(async (file) => {
        const row = reelRows.find((r) => r.fileName === file);
        return { file, url: row ? await ctx.blobs.getUrl(row.blobKey) : null };
      }),
    ),
    savedState: stateRow ? (JSON.parse(stateRow.stateJson) as unknown) : null,
    stateUpdatedAt: stateRow ? stateRow.updatedAt.toISOString() : null,
  };
}

export const Actions = {
  seedLibrary: defineAction({
    description:
      "Seeds the editor library once with the user's four real Inside The Body productions (clips, script line timings, corrected scene-plan windows, bilingual captions) and stores their per-clip thumbnails as blobs.",
    request: z.object({}),
    response: z.object({
      seeded: z.boolean(),
      projects: z.number(),
      clips: z.number(),
      thumbnails: z.number(),
    }),
    privileged: [Privileged.readThumbs],
    async handler(ctx) {
      const db = ctx.db<typeof schema>();
      const existing = await db.select().from(schema.projects);
      if (existing.length > 0) {
        const clipRows = await db.select().from(schema.clips);
        const withThumbs = clipRows.filter((c) => c.thumbKey).length;
        return { seeded: false, projects: existing.length, clips: clipRows.length, thumbnails: withThumbs };
      }

      const statements: BatchItem<"sqlite">[] = [];
      for (const p of SEED_PROJECTS) {
        statements.push(
          db.insert(schema.projects).values({
            key: p.key,
            title: p.title,
            character: p.character,
            clipCount: p.clipCount,
            voiceoverFile: p.voiceoverFile,
            voiceoverDuration: p.voiceoverDuration,
            planSource: p.planSource,
          }),
        );
        for (let i = 1; i <= p.clipCount; i++) {
          statements.push(
            db.insert(schema.clips).values({
              projectKey: p.key,
              idx: i,
              label: p.clipLabels[i] ?? null,
              durationSec: 10,
            }),
          );
        }
        for (const l of p.lines) {
          statements.push(
            db.insert(schema.scriptLines).values({
              projectKey: p.key, n: l.n, startSec: l.start, endSec: l.end,
              words: l.words, summary: l.summary, text: l.text,
            }),
          );
        }
        for (const w of p.windows) {
          statements.push(
            db.insert(schema.windows).values({
              projectKey: p.key, n: w.n, startSec: w.start, endSec: w.end,
              lineRef: w.lineRef, kind: w.kind, clipIdx: w.clipIdx, desc: w.desc,
            }),
          );
        }
        p.captions.forEach((c, i) => {
          statements.push(
            db.insert(schema.captions).values({
              projectKey: p.key, idx: i, startSec: c.start, endSec: c.end, ar: c.ar, en: c.en,
            }),
          );
        });
      }
      const [first, ...rest] = statements;
      if (first) await db.batch([first, ...rest]);

      // Thumbnails: read the generated frame grabs from disk (privileged)
      // and store them as owned blobs.
      let thumbnails = 0;
      for (const p of SEED_PROJECTS) {
        try {
          const { files } = await ctx.executePrivileged(Privileged.readThumbs, { project: p.key });
          const rows = await db.select().from(schema.clips).where(eq(schema.clips.projectKey, p.key));
          for (const f of files) {
            const m = f.name.match(/^clip(\d+)\.jpg$/i);
            if (!m) continue;
            const idx = Number(m[1]);
            const row = rows.find((r) => r.idx === idx);
            if (!row) continue;
            const key = `thumbs/${p.key}/clip${String(idx).padStart(2, "0")}.jpg`;
            const bytes = Uint8Array.from(Buffer.from(f.dataBase64, "base64"));
            await ctx.blobs.put(key, bytes, { contentType: "image/jpeg" });
            await db.update(schema.clips).set({ thumbKey: key }).where(eq(schema.clips.id, row.id));
            thumbnails++;
          }
        } catch {
          // Thumbnails are decorative; clips render labeled tiles without them.
        }
      }

      const clipRows = await db.select().from(schema.clips);
      ctx.invalidateQueries();
      return { seeded: true, projects: SEED_PROJECTS.length, clips: clipRows.length, thumbnails };
    },
  }),

  seedPreviews: defineAction({
    description:
      "Stores the preview encodes of the user's real scene reels as blobs, one row per reel file, so the preview stage plays the actual clips. Prefers the 720p-class encodes (full source width) and upgrades rows that still point at the older 640px encodes; falls back to the 640px encode when no 720p file exists. Idempotent: reels already stored at the best available quality are skipped.",
    request: z.object({}),
    response: z.object({
      stored: z.number(),
      upgraded: z.number(),
      alreadyPresent: z.number(),
      missing: z.number(),
    }),
    privileged: [Privileged.readPreviewReels, Privileged.readPreviewReel720],
    async handler(ctx) {
      const db = ctx.db<typeof schema>();
      let stored = 0;
      let upgraded = 0;
      let alreadyPresent = 0;
      let missing = 0;
      for (const p of SEED_PROJECTS) {
        const wanted = REEL_FILES[p.key] ?? [];
        if (wanted.length === 0) continue;
        const existing = await db.select().from(schema.reels).where(eq(schema.reels.projectKey, p.key));
        // The 640px encodes for this project, read lazily and only if
        // some reel has no 720p encode and no stored row yet.
        let fallbackFiles: { name: string; dataBase64: string }[] | null = null;
        for (const f of wanted) {
          const row = existing.find((r) => r.fileName === f);
          const key720 = `previews720/${p.key}/${f}`;
          if (row && row.blobKey === key720) {
            alreadyPresent++;
            continue;
          }
          // Try the 720p-class encode first (one file per call — each
          // is several MB).
          let dataBase64: string | null = null;
          let key = key720;
          try {
            ({ dataBase64 } = await ctx.executePrivileged(Privileged.readPreviewReel720, { project: p.key, file: f }));
          } catch {
            dataBase64 = null;
          }
          if (!dataBase64) {
            if (row) {
              // A 640px encode is already stored and no 720p file
              // exists yet — keep what plays today.
              alreadyPresent++;
              continue;
            }
            if (fallbackFiles === null) {
              try {
                ({ files: fallbackFiles } = await ctx.executePrivileged(Privileged.readPreviewReels, { project: p.key }));
              } catch {
                fallbackFiles = [];
              }
            }
            const found = fallbackFiles.find((x) => x.name === f);
            if (!found) {
              missing++;
              continue;
            }
            dataBase64 = found.dataBase64;
            key = `previews/${p.key}/${f}`;
          }
          const bytes = Uint8Array.from(Buffer.from(dataBase64, "base64"));
          await ctx.blobs.put(key, bytes, { contentType: "video/mp4" });
          if (row) {
            await db.update(schema.reels).set({ blobKey: key }).where(eq(schema.reels.id, row.id));
            if (key === key720) upgraded++;
            else stored++;
          } else {
            await db.insert(schema.reels).values({ projectKey: p.key, fileName: f, blobKey: key });
            stored++;
          }
        }
      }
      if (stored > 0 || upgraded > 0) ctx.invalidateQueries();
      return { stored, upgraded, alreadyPresent, missing };
    },
  }),

  listProjects: defineAction({
    description: "Lists the four productions with clip counts, voiceover info, saved-edit and export status.",
    request: z.object({}),
    response: z.object({ projects: z.array(projectSummary) }),
    async handler(ctx) {
      const db = ctx.db<typeof schema>();
      const rows = await db.select().from(schema.projects).orderBy(asc(schema.projects.createdAt));
      const states = await db.select().from(schema.projectState);
      const exportRows = await db.select().from(schema.exportsTable);
      return {
        projects: rows.map((p) => {
          const st = states.find((s) => s.projectKey === p.key);
          return {
            key: p.key,
            title: p.title,
            character: p.character,
            clipCount: p.clipCount,
            voiceoverFile: p.voiceoverFile,
            voiceoverDuration: p.voiceoverDuration,
            planSource: p.planSource,
            hasSavedState: !!st,
            stateUpdatedAt: st ? st.updatedAt.toISOString() : null,
            exportCount: exportRows.filter((e) => e.projectKey === p.key).length,
          };
        }),
      };
    },
  }),

  getProject: defineAction({
    description: "Loads one production's full editor bundle: clips with thumbnails, script line timings, scene-plan windows, captions, and the saved edit state.",
    request: z.object({ key: projectKey }),
    response: bundleResponse,
    async handler(ctx, args): Promise<Bundle> {
      const bundle = await loadProjectBundle(ctx, args.key);
      if (!bundle) throw new Error(`Unknown project: ${args.key}`);
      return bundle;
    },
  }),

  saveProject: defineAction({
    description: "Saves the user's edit state (timeline, trims, transitions, color, mixer, captions) for one production.",
    request: z.object({ key: projectKey, state: editorState }),
    response: z.object({ ok: z.literal(true), updatedAt: z.string() }),
    async handler(ctx, args): Promise<{ ok: true; updatedAt: string }> {
      const db = ctx.db<typeof schema>();
      const now = new Date();
      const stateJson = JSON.stringify(args.state);
      const existing = await db
        .select()
        .from(schema.projectState)
        .where(eq(schema.projectState.projectKey, args.key));
      if (existing.length > 0) {
        await db
          .update(schema.projectState)
          .set({ stateJson, updatedAt: now })
          .where(eq(schema.projectState.projectKey, args.key));
      } else {
        await db.insert(schema.projectState).values({
          projectKey: args.key, stateJson, updatedAt: now,
        });
      }
      ctx.invalidateQueries();
      return { ok: true as const, updatedAt: now.toISOString() };
    },
  }),

  saveExport: defineAction({
    description: "Stores an exported edit decision list (EDL) and its ffmpeg render plan for one production, for Astro to render later after the user's approval.",
    request: z.object({
      key: projectKey,
      edlJson: z.string().min(2).max(2_000_000),
      ffmpegCmd: z.string().min(1).max(200_000),
    }),
    response: z.object({ id: z.number(), createdAt: z.string() }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const result = await db
        .insert(schema.exportsTable)
        .values({ projectKey: args.key, edlJson: args.edlJson, ffmpegCmd: args.ffmpegCmd })
        .returning({ id: schema.exportsTable.id, createdAt: schema.exportsTable.createdAt });
      const row = result[0];
      if (!row) throw new Error("saveExport: insert returned no rows");
      ctx.invalidateQueries();
      return { id: row.id, createdAt: row.createdAt.toISOString() };
    },
  }),

  listExports: defineAction({
    description: "Lists stored EDL exports, newest first, optionally for one production.",
    request: z.object({ key: projectKey.optional() }),
    response: z.object({
      exports: z.array(
        z.object({
          id: z.number(),
          projectKey: z.string(),
          createdAt: z.string(),
          edlJson: z.string(),
          ffmpegCmd: z.string(),
        }),
      ),
    }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const rows = args.key
        ? await db.select().from(schema.exportsTable).where(eq(schema.exportsTable.projectKey, args.key)).orderBy(desc(schema.exportsTable.id))
        : await db.select().from(schema.exportsTable).orderBy(desc(schema.exportsTable.id));
      return {
        exports: rows.map((r) => ({
          id: r.id,
          projectKey: r.projectKey,
          createdAt: r.createdAt.toISOString(),
          edlJson: r.edlJson,
          ffmpegCmd: r.ffmpegCmd,
        })),
      };
    },
  }),
} satisfies ActionsModule;

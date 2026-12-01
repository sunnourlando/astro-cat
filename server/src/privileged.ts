// Host-side handlers for Astro Cat. The editor reads three kinds of
// files the production pipeline generated on disk, so the seed actions
// can store them as owned blobs:
//  - per-clip thumbnail JPEGs in ~/workspace/astro-cat/thumbs/<project>/clipNN.jpg
//  - downscaled preview reels in ~/workspace/astro-cat/previews/<project>/<reel>.mp4
//    (640px-wide encodes of the user's real minute reels, SFX audio kept),
//    so the preview stage can play the actual clips, not just stills.
//  - 720p-class preview reels in ~/workspace/astro-cat/previews720/<project>/<reel>.mp4
//    (full source width, 1152x768 — the reels' native resolution, above
//    720p), read one file at a time because each is several MB. These
//    replace the 640px encodes in the preview stage, which the user
//    found too pixelated to judge detail.

import { definePrivilegedContracts, definePrivilegedHandlers, z } from "@hatch/space-sdk";
import { readdir, readFile } from "node:fs/promises";
import { basename, join } from "node:path";

export const Privileged = definePrivilegedContracts({
  readThumbs: {
    request: z.object({ project: z.string().min(1).max(40) }),
    response: z.object({
      files: z.array(
        z.object({ name: z.string(), dataBase64: z.string() }),
      ),
    }),
  },
  readPreviewReels: {
    request: z.object({ project: z.string().min(1).max(40) }),
    response: z.object({
      files: z.array(
        z.object({ name: z.string(), dataBase64: z.string() }),
      ),
    }),
  },
  readPreviewReel720: {
    request: z.object({
      project: z.string().min(1).max(40),
      file: z.string().min(1).max(120),
    }),
    response: z.object({ dataBase64: z.string().nullable() }),
  },
});

const THUMB_ROOT = "/home/hatch/workspace/astro-cat/thumbs";
const PREVIEW_ROOT = "/home/hatch/workspace/astro-cat/previews";
const PREVIEW720_ROOT = "/home/hatch/workspace/astro-cat/previews720";
const PROJECT_DIRS: Record<string, string> = {
  garlic: "garlic",
  ginger: "ginger",
  strawberry: "strawberry",
  broccoli: "broccoli",
};

export const PrivilegedHandlers = definePrivilegedHandlers(Privileged, {
  readThumbs: async (args) => {
    const dir = PROJECT_DIRS[args.project];
    if (!dir) return { files: [] };
    const path = join(THUMB_ROOT, dir);
    let names: string[] = [];
    try {
      names = (await readdir(path)).filter((n) => /^clip\d+\.jpg$/i.test(n)).sort();
    } catch {
      return { files: [] };
    }
    const files: { name: string; dataBase64: string }[] = [];
    for (const name of names) {
      try {
        const bytes = await readFile(join(path, name));
        files.push({ name, dataBase64: bytes.toString("base64") });
      } catch {
        // Skip an unreadable file; the clip renders its labeled tile.
      }
    }
    return { files };
  },
  readPreviewReels: async (args) => {
    const dir = PROJECT_DIRS[args.project];
    if (!dir) return { files: [] };
    const path = join(PREVIEW_ROOT, dir);
    let names: string[] = [];
    try {
      names = (await readdir(path)).filter((n) => /^[\w.-]+\.mp4$/i.test(n)).sort();
    } catch {
      return { files: [] };
    }
    const files: { name: string; dataBase64: string }[] = [];
    for (const name of names) {
      try {
        const bytes = await readFile(join(path, name));
        files.push({ name, dataBase64: bytes.toString("base64") });
      } catch {
        // Skip an unreadable reel; its clips fall back to stills.
      }
    }
    return { files };
  },
  readPreviewReel720: async (args) => {
    const dir = PROJECT_DIRS[args.project];
    if (!dir) return { dataBase64: null };
    // Only a bare reel file name is ever read — no path traversal.
    const name = basename(args.file);
    if (!/^[\w.-]+\.mp4$/i.test(name)) return { dataBase64: null };
    try {
      const bytes = await readFile(join(PREVIEW720_ROOT, dir, name));
      return { dataBase64: bytes.toString("base64") };
    } catch {
      return { dataBase64: null };
    }
  },
});

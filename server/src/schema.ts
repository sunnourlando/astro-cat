// Astro Cat schema: the user's real video productions (Inside The Body
// series), their scene clips, script lines with word-timing, corrected
// scene-plan windows, bilingual captions, the user's saved edit state per
// project, and exported edit decision lists.

import { integer, real, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const projects = sqliteTable("projects", {
  key: text("key").primaryKey(),
  title: text("title").notNull(),
  character: text("character").notNull(),
  clipCount: integer("clip_count").notNull(),
  voiceoverFile: text("voiceover_file").notNull(),
  voiceoverDuration: real("voiceover_duration").notNull(),
  planSource: text("plan_source").notNull(),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const clips = sqliteTable("clips", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  projectKey: text("project_key").notNull(),
  idx: integer("idx").notNull(),
  label: text("label"),
  durationSec: real("duration_sec").notNull().default(10),
  thumbKey: text("thumb_key"),
});

export const scriptLines = sqliteTable("script_lines", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  projectKey: text("project_key").notNull(),
  n: integer("n").notNull(),
  startSec: real("start_sec").notNull(),
  endSec: real("end_sec").notNull(),
  words: integer("words").notNull(),
  summary: text("summary").notNull(),
  text: text("text").notNull(),
});

export const windows = sqliteTable("windows", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  projectKey: text("project_key").notNull(),
  n: integer("n").notNull(),
  startSec: real("start_sec").notNull(),
  endSec: real("end_sec").notNull(),
  lineRef: text("line_ref").notNull(),
  kind: text("kind", { enum: ["existing", "new"] }).notNull(),
  clipIdx: integer("clip_idx"),
  desc: text("desc").notNull(),
});

export const captions = sqliteTable("captions", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  projectKey: text("project_key").notNull(),
  idx: integer("idx").notNull(),
  startSec: real("start_sec").notNull(),
  endSec: real("end_sec").notNull(),
  ar: text("ar").notNull(),
  en: text("en").notNull(),
});

// Downscaled preview reels: one row per source reel file of a project,
// holding the blob key of its 640px preview encode. The client maps each
// timeline clip to (reel file, offset) and plays the real clip in the
// preview stage from these blobs.
export const reels = sqliteTable("reels", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  projectKey: text("project_key").notNull(),
  fileName: text("file_name").notNull(),
  blobKey: text("blob_key").notNull(),
});

export const projectState = sqliteTable("project_state", {
  projectKey: text("project_key").primaryKey(),
  stateJson: text("state_json").notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const exportsTable = sqliteTable("exports", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  projectKey: text("project_key").notNull(),
  edlJson: text("edl_json").notNull(),
  ffmpegCmd: text("ffmpeg_cmd").notNull(),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

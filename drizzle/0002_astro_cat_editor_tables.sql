DROP TABLE entries;
--> statement-breakpoint
CREATE TABLE projects (
  key TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  character TEXT NOT NULL,
  clip_count INTEGER NOT NULL,
  voiceover_file TEXT NOT NULL,
  voiceover_duration REAL NOT NULL,
  plan_source TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE clips (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  project_key TEXT NOT NULL,
  idx INTEGER NOT NULL,
  label TEXT,
  duration_sec REAL NOT NULL DEFAULT 10,
  thumb_key TEXT
);
--> statement-breakpoint
CREATE TABLE script_lines (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  project_key TEXT NOT NULL,
  n INTEGER NOT NULL,
  start_sec REAL NOT NULL,
  end_sec REAL NOT NULL,
  words INTEGER NOT NULL,
  summary TEXT NOT NULL,
  text TEXT NOT NULL
);
--> statement-breakpoint
CREATE TABLE windows (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  project_key TEXT NOT NULL,
  n INTEGER NOT NULL,
  start_sec REAL NOT NULL,
  end_sec REAL NOT NULL,
  line_ref TEXT NOT NULL,
  kind TEXT NOT NULL,
  clip_idx INTEGER,
  desc TEXT NOT NULL
);
--> statement-breakpoint
CREATE TABLE captions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  project_key TEXT NOT NULL,
  idx INTEGER NOT NULL,
  start_sec REAL NOT NULL,
  end_sec REAL NOT NULL,
  ar TEXT NOT NULL,
  en TEXT NOT NULL
);
--> statement-breakpoint
CREATE TABLE project_state (
  project_key TEXT PRIMARY KEY,
  state_json TEXT NOT NULL,
  updated_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE exports (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  project_key TEXT NOT NULL,
  edl_json TEXT NOT NULL,
  ffmpeg_cmd TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
